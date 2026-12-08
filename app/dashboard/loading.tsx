/**
 * Shown the moment a dashboard link is clicked, while the next page's data loads, so a
 * click always gets an instant response. Plain blocks that suit both the pages inside the
 * frame and the full-screen ones.
 */
export default function DashboardLoading() {
  return (
    <div className="dash-theme min-h-[70svh] bg-bg" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div aria-hidden className="mx-auto max-w-[1040px] animate-pulse space-y-8 px-4 py-6 sm:px-6 md:px-10 md:py-10 motion-reduce:animate-none">
        <div className="space-y-3">
          <div className="h-3 w-24 rounded-full bg-surface-deep" />
          <div className="h-9 w-2/3 max-w-[420px] rounded-xl bg-surface-deep" />
          <div className="h-4 w-full max-w-[560px] rounded-full bg-surface-alt" />
        </div>
        <div className="h-44 rounded-3xl border border-line bg-surface" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-36 rounded-3xl border border-line bg-surface" />
          <div className="h-36 rounded-3xl border border-line bg-surface" />
        </div>
      </div>
    </div>
  );
}
