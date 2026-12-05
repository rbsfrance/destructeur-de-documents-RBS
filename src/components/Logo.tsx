import { ShieldCheck } from 'lucide-react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-navy-950' : 'text-white';
  const subColor = variant === 'dark' ? 'text-slate-500' : 'text-navy-300';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Icon mark */}
      <div className="relative shrink-0">
        <div className="w-10 h-10 bg-action-600 rounded-xl flex items-center justify-center shadow-md">
          <ShieldCheck className="w-5 h-5 text-white" strokeWidth={2.5} />
        </div>
        {/* Shred lines overlay */}
        <svg
          className="absolute -bottom-1 -right-1 w-5 h-5"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <rect x="3" y="6" width="2" height="10" rx="1" fill="#0F172A" />
          <rect x="7" y="4" width="2" height="12" rx="1" fill="#0F172A" />
          <rect x="11" y="7" width="2" height="9" rx="1" fill="#0F172A" />
          <rect x="15" y="5" width="2" height="11" rx="1" fill="#0F172A" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className={`text-lg sm:text-xl font-extrabold tracking-tight ${textColor}`}>
          Destructeur
          <span className="text-action-600">-de-documents</span>
          <span className={variant === 'dark' ? 'text-navy-400' : 'text-navy-500'}>.fr</span>
        </span>
        <span className={`text-[10px] sm:text-xs font-medium mt-0.5 ${subColor}`}>
          Tout pour la sécurité de vos données
        </span>
      </div>
    </div>
  );
}
