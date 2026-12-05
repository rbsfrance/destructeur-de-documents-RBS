import { supabase } from '@/lib/supabase';
import type { ProductRow, ConsumableRow } from '@/lib/mappers';

// ---- CSV file reading with windows-1252 encoding ----

function readFileAsText(file: File, encoding: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file, encoding);
  });
}

async function readFileWithEncoding(file: File): Promise<string> {
  // Read as windows-1252 first (phpMyAdmin export encoding for French)
  try {
    const text = await readFileAsText(file, 'windows-1252');
    // If no replacement chars, encoding is correct
    if (!text.includes('\uFFFD')) return text;
    // Some replacement chars — try UTF-8 as fallback (file might actually be UTF-8)
    const utf8Text = await readFileAsText(file, 'utf-8');
    const utf8Replacements = (utf8Text.match(/\uFFFD/g) || []).length;
    const win1252Replacements = (text.match(/\uFFFD/g) || []).length;
    return utf8Replacements < win1252Replacements ? utf8Text : text;
  } catch {
    // FileReader might not support windows-1252 in some environments
    try {
      return await readFileAsText(file, 'utf-8');
    } catch {
      return file.text();
    }
  }
}

function fixReplacementChars(str: string): string {
  if (!str) return str;
  return str.replace(/\uFFFD/g, '');
}

// ---- RFC-4180 state-machine CSV parser ----

function detectDelimiter(text: string): string {
  // Find the first non-quoted line to count delimiters
  let inQuotes = false;
  let lineStart = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') { i++; }
      else { inQuotes = !inQuotes; }
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      lineStart = i;
      break;
    }
  }
  // Handle \r\n
  if (text[lineStart] === '\r' && text[lineStart + 1] === '\n') lineStart++;
  const firstLine = text.slice(0, lineStart === 0 ? text.length : lineStart);
  const semis = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return semis >= commas ? ';' : ',';
}

function parseCSV(text: string): Record<string, string>[] {
  const delim = detectDelimiter(text);
  const rows: string[][] = [];

  let current: string[] = [];
  let field = '';
  let inQuotes = false;
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        // Check for escaped quote
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
        } else {
          // End of quoted field
          inQuotes = false;
          i++;
        }
      } else {
        field += ch;
        i++;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
        i++;
      } else if (ch === delim) {
        current.push(field);
        field = '';
        i++;
      } else if (ch === '\r') {
        // Handle \r\n or standalone \r
        current.push(field);
        field = '';
        rows.push(current);
        current = [];
        if (text[i + 1] === '\n') i += 2;
        else i++;
      } else if (ch === '\n') {
        current.push(field);
        field = '';
        rows.push(current);
        current = [];
        i++;
      } else {
        field += ch;
        i++;
      }
    }
  }

  // Flush last field/row if there's remaining data
  if (field !== '' || current.length > 0) {
    current.push(field);
    rows.push(current);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  const result: Record<string, string>[] = [];

  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    // Skip completely empty rows
    if (cells.length === 0 || (cells.length === 1 && cells[0].trim() === '')) continue;
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = (cells[idx] ?? '').trim();
    });
    result.push(row);
  }

  return result;
}

function decodeUrlEncoded(str: string): string {
  if (!str) return str;
  try {
    return decodeURIComponent(str.replace(/\+/g, ' '));
  } catch {
    return str;
  }
}

function clean(str: string | undefined): string {
  if (!str) return '';
  const s = str.trim();
  if (s === '#NOM?' || s === '#N/A' || s === '#VALEUR!' || s === '') return '';
  return s;
}

function parseFrenchNumber(val: string): number {
  if (!val) return 0;
  const cleaned = String(val).trim().replace(/\s/g, '').replace(',', '.');
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

// ---- Products CSV ----

const ID_MARQUE_MAP: Record<number, string> = {
  1: 'HSM', 2: 'Fellowes', 3: 'GBC', 4: 'Dahle', 5: 'IDEAL',
  6: 'Royal Sovereign', 7: 'Rexel', 8: 'Intimus', 9: 'Martin Yale', 10: 'Leitz',
};

const ID_TYPE_MAP: Record<number, string> = {
  0: 'destructeurs', 1: 'destructeurs', 2: 'destructeurs', 3: 'destructeurs', 4: 'destructeurs',
  5: 'matelasseur', 6: 'presse-a-balles', 7: 'demagnetiseur',
};

const TYPE_COUPE_MAP: Record<number, string> = {
  1: 'Coupe droite / fibres', 2: 'Coupe croisée / particules',
};

const SECU_P_MAP: Record<number, string> = {
  1: 'P-1', 2: 'P-2', 3: 'P-3', 4: 'P-4', 5: 'P-5', 6: 'P-6', 7: 'P-7',
};

const BRAND_NAMES = ['HSM', 'Fellowes', 'GBC', 'Dahle', 'IDEAL', 'Royal Sovereign', 'Rexel', 'Intimus', 'Martin Yale', 'Leitz'];

function detectBrandFromName(name: string): string | null {
  const lower = name.toLowerCase();
  for (const brand of BRAND_NAMES) {
    if (lower.includes(brand.toLowerCase())) return brand;
  }
  return null;
}

export interface ProductImportResult {
  success: number;
  errors: string[];
  skipped: number;
}

export async function importProductsCSV(
  file: File,
  clearBefore: boolean,
  onProgress?: (pct: number) => void
): Promise<ProductImportResult> {
  const text = await readFileWithEncoding(file);
  const rows = parseCSV(text);
  const errors: string[] = [];
  let skipped = 0;

  if (rows.length === 0) {
    return { success: 0, errors: ['Fichier CSV vide ou invalide.'], skipped: 0 };
  }

  if (clearBefore) {
    const { error: delErr } = await supabase.from('products').delete().neq('id', '___impossible___');
    if (delErr) errors.push(`Vidage catalogue: ${delErr.message}`);
  }

  const records: ProductRow[] = [];
  let validIdx = 0;

  for (let idx = 0; idx < rows.length; idx++) {
    const row = rows[idx];
    try {
      const refProduit = clean(row['RefProduit']);
      const prixProduit = parseFrenchNumber(row['prixProduit'] || '');

      // Skip rows with no RefProduit or invalid/missing price
      if (!refProduit || prixProduit <= 0 || isNaN(prixProduit)) {
        skipped++;
        continue;
      }

      const idMarque = parseInt(row['idmarque'] || '0', 10);
      const idType = parseInt(row['idType'] || '0', 10);
      const typeCoupe = parseInt(row['TypeCoupe'] || '0', 10);
      const dinRaw = parseInt(row['SecuP'] || row['Din'] || '0', 10);

      const name = decodeUrlEncoded(clean(row['titreProduit']) || clean(row['designationProduit']) || `Produit ${validIdx + 1}`);

      const brand = ID_MARQUE_MAP[idMarque] || detectBrandFromName(name) || 'Inconnu';
      const category = ID_TYPE_MAP[idType] || 'destructeurs';
      const cutType = TYPE_COUPE_MAP[typeCoupe] || (category === 'demagnetiseur' ? 'Démagnétisation' : category === 'presse-a-balles' ? 'Compactage' : category === 'matelasseur' ? 'Perforation' : '');
      const dinLevel = SECU_P_MAP[dinRaw] || 'P-1';

      const priceHT = prixProduit;
      const prixBarre = parseFrenchNumber(row['prixbarreProduit'] || '0');
      const originalPriceHT = prixBarre > 0 ? prixBarre : null;

      const photos = [row['photoProduit1'], row['photoProduit2'], row['photoProduit3'], row['photoProduit4']]
        .map((p) => {
          const c = clean(p);
          if (!c) return '';
          if (c.startsWith('produits/')) return '/products/' + c.slice('produits/'.length);
          if (c.startsWith('/')) return c;
          if (c.startsWith('http')) return c;
          return '/products/' + c;
        })
        .filter((p) => p !== '');
      const image = photos[0] || '';
      const images = photos.length > 0 ? photos : [];

      const fiche = decodeUrlEncoded(clean(row['ficheProduit']));
      const pointFort = decodeUrlEncoded(clean(row['PointFort']));
      const caractech = decodeUrlEncoded(clean(row['CaractechProduit']));
      const descParts = [fiche, pointFort, caractech].filter((s) => s !== '');
      const description = descParts.join(' ').slice(0, 500);
      const detailedDescription = descParts.join(' ');

      const features: string[] = [];
      if (pointFort) features.push(pointFort);
      const designationClean = decodeUrlEncoded(clean(row['designationProduit']));
      if (designationClean) features.push(designationClean);

      const destructibleMaterials: string[] = [];
      if (parseInt(row['papier'] || '0', 10) === 1) destructibleMaterials.push('Papier');
      if (parseInt(row['trombones'] || '0', 10) === 1) destructibleMaterials.push('Trombones');
      if (parseInt(row['CB'] || '0', 10) === 1) destructibleMaterials.push('Cartes bancaires');
      if (parseInt(row['CDDVD'] || '0', 10) === 1) destructibleMaterials.push('CD / DVD');

      const options: string[] = [];
      if (parseInt(row['HuileurAuto'] || '0', 10) === 1) options.push('Huileur automatique');
      if (parseInt(row['ChargeurAuto'] || '0', 10) === 1) options.push('Marche/Arrêt automatique');
      if (parseInt(row['Mobilite'] || '0', 10) === 1) options.push('Roulettes');

      const warranty = clean(row['garantie']) || '2 ans';

      records.push({
        id: crypto.randomUUID(),
        sku: refProduit,
        name,
        brand,
        category,
        price_ht: priceHT,
        original_price_ht: originalPriceHT,
        din_level: dinLevel,
        cut_type: cutType,
        particle_size: '',
        sheet_capacity: parseInt(row['CapacPassage'] || '0', 10) || 0,
        bin_volume: parseInt(row['CapacBac'] || '0', 10) || 0,
        noise_level: parseInt(row['Decibel'] || '0', 10) || 0,
        dimensions: '',
        weight: parseFrenchNumber(row['poidsProduit'] || '0'),
        options,
        destructible_materials: destructibleMaterials,
        description,
        detailed_description: detailedDescription,
        features,
        image,
        images,
        badge: null,
        promotion: originalPriceHT != null && originalPriceHT > priceHT,
        in_stock: true,
        stock_count: 0,
        stock_status: 'En stock',
        optional_features: [],
        warranty,
      } as ProductRow);
      validIdx++;
    } catch {
      errors.push(`Ligne ${idx + 2}: erreur de parsing`);
      skipped++;
    }
  }

  let inserted = 0;
  const BATCH_SIZE = 100;
  for (let i = 0; i < records.length; i += BATCH_SIZE) {
    const batch = records.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('products').insert(batch as unknown as Record<string, unknown>[]);
    if (error) {
      errors.push(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${error.message}`);
    } else {
      inserted += batch.length;
    }
    if (onProgress) onProgress(Math.min(100, Math.round(((i + BATCH_SIZE) / records.length) * 100)));
  }

  if (onProgress) onProgress(100);
  return { success: inserted, errors, skipped };
}

// ---- Consumables CSV ----

const REF_TYPE_MAP: Record<number, string> = {
  1: 'Sac', 2: 'Container', 3: 'Lubrifiant', 4: 'Filtres & Fils',
};

export interface ConsumableImportResult {
  success: number;
  errors: string[];
  skipped: number;
}

export async function importConsumablesCSV(
  file: File,
  clearBefore: boolean,
  onProgress?: (pct: number) => void
): Promise<ConsumableImportResult> {
  const text = await readFileWithEncoding(file);
  const rows = parseCSV(text);
  const errors: string[] = [];
  let skipped = 0;

  if (rows.length === 0) {
    return { success: 0, errors: ['Fichier CSV vide ou invalide.'], skipped: 0 };
  }

  if (clearBefore) {
    const { error: delErr } = await supabase.from('consumables').delete().neq('ref', '___impossible___');
    if (delErr) errors.push(`Vidage consommables: ${delErr.message}`);
  } else {
    await cleanExistingConsumableReplacementChars();
  }

  const records: Omit<ConsumableRow, 'id'>[] = [];

  for (let idx = 0; idx < rows.length; idx++) {
    const row = rows[idx];
    try {
      const refType = parseInt(row['refType'] || '0', 10);
      const type = REF_TYPE_MAP[refType] || 'Sac';

      const ref = clean(row['refFour']);
      const prixFour = parseFrenchNumber(row['prixFour'] || '');

      // Skip rows with no ref or invalid price
      if (!ref || prixFour <= 0 || isNaN(prixFour)) {
        skipped++;
        continue;
      }

      const name = decodeUrlEncoded(clean(row['designationFour']) || type);
      const litrage = clean(row['litrage']);
      const materiaux = decodeUrlEncoded(clean(row['Materiaux']));

      let specDetail = '';
      if (type === 'Sac') {
        specDetail = litrage ? `${litrage} litres` : '';
        if (materiaux) specDetail = specDetail ? `${specDetail} ${materiaux}` : materiaux;
      } else if (type === 'Lubrifiant') {
        specDetail = litrage ? `${litrage} mL` : '';
      } else if (type === 'Filtres & Fils') {
        specDetail = decodeUrlEncoded(clean(row['designationFour']) || clean(row['designationFacture']) || '');
      } else {
        specDetail = litrage ? `${litrage} litres` : '';
      }

      const compatibleWith = decodeUrlEncoded(clean(row['designationFacture']) || clean(row['designationFour']) || '');
      const compatibleArray = compatibleWith.split(',').map((s) => s.trim()).filter(Boolean);

      const cdt = clean(row['cdt']) || '1 unité';

      let photoUrl = clean(row['photoFour']);
      if (photoUrl) {
        if (!photoUrl.startsWith('/') && !photoUrl.startsWith('http')) {
          photoUrl = '/consumables/' + photoUrl;
        }
      }

      records.push({
        type,
        ref,
        name,
        spec_detail: specDetail,
        photo_url: photoUrl,
        compatible_with: compatibleArray,
        cdt,
        price_ht: prixFour,
      } as Omit<ConsumableRow, 'id'>);
    } catch {
      errors.push(`Ligne ${idx + 2}: erreur de parsing`);
      skipped++;
    }
  }

  let inserted = 0;
  const BATCH_SIZE = 100;
  for (let i = 0; i < records.length; i += BATCH_SIZE) {
    const batch = records.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from('consumables').insert(batch as unknown as Record<string, unknown>[]);
    if (error) {
      errors.push(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${error.message}`);
    } else {
      inserted += batch.length;
    }
    if (onProgress) onProgress(Math.min(100, Math.round(((i + BATCH_SIZE) / records.length) * 100)));
  }

  if (onProgress) onProgress(100);
  return { success: inserted, errors, skipped };
}

// ---- Cleanup existing replacement characters in database ----

async function cleanExistingConsumableReplacementChars(): Promise<void> {
  const { data } = await supabase.from('consumables').select('*');
  if (!data) return;

  for (const row of data) {
    const updates: Record<string, unknown> = {};
    const name = row.name as string | null;
    const specDetail = row.spec_detail as string | null;
    const cdt = row.cdt as string | null;
    const photoUrl = row.photo_url as string | null;
    const compatibleWith = row.compatible_with as string[] | null;

    if (name && name.includes('\uFFFD')) updates.name = fixReplacementChars(name);
    if (specDetail && specDetail.includes('\uFFFD')) updates.spec_detail = fixReplacementChars(specDetail);
    if (cdt && cdt.includes('\uFFFD')) updates.cdt = fixReplacementChars(cdt);
    if (photoUrl && photoUrl.includes('\uFFFD')) updates.photo_url = fixReplacementChars(photoUrl);
    if (compatibleWith && compatibleWith.some((c) => c.includes('\uFFFD'))) {
      updates.compatible_with = compatibleWith.map((c) => fixReplacementChars(c));
    }

    if (Object.keys(updates).length > 0) {
      await supabase.from('consumables').update(updates).eq('id', row.id);
    }
  }
}
