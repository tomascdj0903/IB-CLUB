import { TreasuryChart, LegendDot } from '@/components/charts';
import { cashSeries, plannedSeries, projectionSeries, seriesAt } from '@/lib/reports';
import { eur, today as todayIso } from '@/lib/format';
import type { Account, BudgetLine, LedgerRow } from '@/lib/types';

type AccInfo = Pick<Account, 'number' | 'label' | 'class'>;

/**
 * Courbe de trésorerie « vivante » :
 * - Réel : solde d'ouverture + écritures validées sur banque (512) et caisse (530), jusqu'à aujourd'hui ;
 * - Projection : repart du solde réel du jour et ajoute les lignes de budget à venir ;
 * - Budget initial : le plan de l'année, en filigrane, pour comparer.
 * Le composant est recalculé à chaque changement en base (temps réel).
 */
export function TreasuryPanel({ title, rows, budget, acc, start, end, opening }: {
  title: string; rows: LedgerRow[]; budget: BudgetLine[]; acc: Map<string, AccInfo>;
  start: string; end: string; opening: number;
}) {
  const t = todayIso();
  const actual = cashSeries(rows, start, opening);
  const realToday = seriesAt(actual, t);
  const projection = t >= start && t <= end ? projectionSeries(budget, acc, t, realToday) : [];
  const planned = plannedSeries(budget, acc, start, opening);
  const projectedEnd = projection.length ? projection[projection.length - 1].balance : realToday;
  const undated = budget.filter((b) => !b.planned_date && Number(b.amount) > 0).length;
  const updated = new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <section className="card card-pad">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h2>{title}</h2>
        <div className="flex flex-wrap gap-4">
          <LegendDot color="#e0721c" label="Réel" />
          <LegendDot color="#ffa557" label="Projection" dashed />
          <LegendDot color="#e7dfd7" label="Budget initial" dashed />
        </div>
      </div>
      <p className="mb-3 text-xs text-ink-faint">
        Aujourd'hui <span className="font-medium text-ink">{eur(realToday)}</span> · fin d'exercice prévue <span className="font-medium text-ink">{eur(projectedEnd)}</span> · mis à jour à {updated}
      </p>
      <TreasuryChart actual={actual} planned={planned} projection={projection} start={start} end={end} today={t} />
      {undated > 0 && (
        <p className="mt-2 text-xs text-ink-faint">{undated} ligne(s) de budget sans date ne sont pas dans la courbe : ajoute une date prévue dans Budget pour les y voir.</p>
      )}
    </section>
  );
}
