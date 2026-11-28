import { CalendarDays } from 'lucide-react';
import { WEEKLY_SCHEDULE, type BusinessStatus } from '../utils/businessHours';
import { StatusIndicator } from './StatusIndicator';

interface HoursSectionProps {
  status: BusinessStatus;
}

export function HoursSection({ status }: HoursSectionProps) {
  return (
    <section
      id="horarios"
      aria-labelledby="horarios-heading"
      className="border-t border-white/[0.06] bg-[#0C0A0A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Title, Context & Live Status */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#D4A359]">
                Atendimento · Horário de Brasília
              </p>
              <h2
                id="horarios-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#F6F1EA] sm:text-4xl"
              >
                Nosso horário de funcionamento
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#AEA49A]">
                Aberto de quinta-feira a domingo, das 18h às 00h. O indicador abaixo acompanha automaticamente o horário oficial de Brasília.
              </p>
            </div>

            <StatusIndicator status={status} variant="card" />

            <div className="flex items-center gap-2.5 text-sm text-[#AEA49A]">
              <CalendarDays className="h-4 w-4 shrink-0 text-[#D4A359]" aria-hidden="true" />
              <span>
                Hoje em Brasília:{' '}
                <strong className="font-medium capitalize text-[#F6F1EA]">
                  {status.dayName}
                </strong>
              </span>
            </div>
          </div>

          {/* Right Column: Official Schedule List */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#120F0F]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5 text-xs font-medium tracking-wider text-[#AEA49A] sm:px-6">
                <span>Dia da semana</span>
                <span>Funcionamento</span>
              </div>

              <ul className="divide-y divide-white/[0.06]">
                {WEEKLY_SCHEDULE.map((item) => {
                  const isToday = item.dayIndex === status.currentDayIndex;

                  return (
                    <li
                      key={item.dayIndex}
                      className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 sm:px-6 ${
                        isToday
                          ? 'bg-[#D4A359]/[0.11]'
                          : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`text-sm sm:text-base ${
                            isToday
                              ? 'font-semibold text-[#F6F1EA]'
                              : item.isOpenDay
                                ? 'font-medium text-[#F6F1EA]/90'
                                : 'font-normal text-[#AEA49A]'
                          }`}
                        >
                          {item.label}
                        </span>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#E8C78B]">
                            · Hoje
                          </span>
                        )}
                      </div>

                      <span
                        className={`shrink-0 text-sm tabular-nums sm:text-base ${
                          item.isOpenDay
                            ? isToday
                              ? 'font-semibold text-[#E8C78B]'
                              : 'font-medium text-[#F6F1EA]'
                            : 'text-[#AEA49A]/75'
                        }`}
                      >
                        {item.hoursLabel}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
