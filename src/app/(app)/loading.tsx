/** Squelette affiché immédiatement pendant le chargement d'une page. */
export default function Loading() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Chargement">
      <div className="mb-6 space-y-2">
        <div className="h-8 w-64 rounded-xl bg-slate-200/80" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-slate-200/60" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card card-pad">
            <div className="h-4 w-28 rounded bg-slate-200/70" />
            <div className="mt-3 h-8 w-32 rounded-lg bg-slate-200/80" />
          </div>
        ))}
      </div>
      <div className="card mt-6 h-72" />
      <div className="card mt-6 h-48" />
    </div>
  );
}
