import { useState, useRef } from 'react';
import { Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { importConsumablesCSV, type ConsumableImportResult } from '@/lib/csvImport';
import { useConsumables } from '@/context/ConsumablesContext';
import { supabase } from '@/lib/supabase';
import { rowToConsumableItem, rowToConsumableTab } from '@/lib/mappers';

export function ConsumableCsvImporter() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [clearBefore, setClearBefore] = useState(true);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ConsumableImportResult | null>(null);
  const { setAllItems } = useConsumables();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    setProgress(0);
    setResult(null);
    try {
      const res = await importConsumablesCSV(file, clearBefore, (pct) => setProgress(pct));
      setResult(res);
      const { data } = await supabase.from('consumables').select('*').order('created_at', { ascending: true });
      if (data) {
        const items = data.map((row) => ({
          ...rowToConsumableItem(row),
          tab: rowToConsumableTab(row),
          id: row.id,
        }));
        setAllItems(items);
      }
    } catch (err) {
      setResult({ success: 0, errors: [err instanceof Error ? err.message : 'Erreur inconnue'] });
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-navy-900 cursor-pointer">
          <input
            type="checkbox"
            checked={clearBefore}
            onChange={(e) => setClearBefore(e.target.checked)}
            disabled={importing}
            className="w-4 h-4 rounded border-slate-300 text-action-600 focus:ring-action-500"
          />
          Vider les consommables avant import
        </label>
        <div className="flex-1" />
        <input
          ref={fileRef}
          type="file"
          accept=".csv,text/csv"
          onChange={handleFile}
          disabled={importing}
          className="hidden"
          id="csv-consommables-input"
        />
        <button
          onClick={() => fileRef.current?.click()}
          disabled={importing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-navy-800 hover:bg-navy-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          Importer CSV Consommables
        </button>
      </div>

      {importing && (
        <div className="mt-3">
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-action-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-slate-500 mt-1">Importation en cours... {progress}%</p>
        </div>
      )}

      {result && !importing && (
        <div className="mt-3 space-y-2">
          {result.success > 0 && (
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {result.success} consommables importés avec succès
            </div>
          )}
          {result.skipped > 0 && (
            <div className="flex items-center gap-2 text-xs font-medium text-amber-600">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {result.skipped} lignes ignorées (réf manquante ou prix invalide)
            </div>
          )}
          {result.errors.length > 0 && (
            <div className="space-y-1">
              {result.errors.slice(0, 5).map((err, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-red-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  {err}
                </div>
              ))}
              {result.errors.length > 5 && (
                <p className="text-xs text-slate-400">+{result.errors.length - 5} autres erreurs...</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
