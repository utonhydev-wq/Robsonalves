import { Clock } from 'lucide-react';
import type { BusinessStatus } from '../utils/businessHours';

interface StatusIndicatorProps {
  status: BusinessStatus;
  variant?: 'hero' | 'card';
}

export function StatusIndicator({ status, variant = 'hero' }: StatusIndicatorProps) {
  const { isOpen, headline, subtext, formattedTime } = status;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`relative overflow-hidden rounded-2xl border transition-colors duration-200 ${
        isOpen
          ? 'border-emerald-500/30 bg-[#0D1612]/90'
          : 'border-[#C9354D]/35 bg-[#170D0F]/90'
      } ${variant === 'hero' ? 'w-full max-w-xl px-5 py-4 sm:px-6 sm:py-5' : 'w-full p-5 sm:p-6'}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5 sm:items-center">
          {/* Live status dot — explicitly required pulsing green when open, solid red when closed */}
          <span className="relative mt-1 flex h-3 w-3 shrink-0 items-center justify-center sm:mt-0">
            {isOpen && (
              <span
                className="animate-live-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400"
                aria-hidden="true"
              />
            )}
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                isOpen
                  ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]'
                  : 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.7)]'
              }`}
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0 text-left">
            <p
              className={`text-sm font-bold tracking-[0.14em] ${
                isOpen ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {headline}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-[#F6F1EA]/90 sm:text-[15px]">
              {subtext}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 border-t border-white/10 pt-2.5 text-xs text-[#AEA49A] tabular-nums sm:shrink-0 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" aria-hidden="true" />
          <span className="whitespace-nowrap">Brasília · {formattedTime}</span>
        </div>
      </div>
    </div>
  );
}
