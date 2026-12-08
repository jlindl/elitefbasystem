import type { Metadata } from "next";
import Link from "next/link";
import { MISSIONS_OPEN } from "../_lib/features";
import { MissionHud, MissionMap } from "../_components/mission-map";
import { PageHeader } from "../_components/ui/page-header";
import { getCurrentStudent } from "../_lib/get-student";
import { getMyProgress } from "../_lib/mission-progress";

export const metadata: Metadata = {
  title: "Missions - EliteFBA",
  description: "Real-world missions that turn the course into a business.",
};

export default async function MissionsPage() {
  if (!MISSIONS_OPEN) {
    // Signed-in members only (redirects otherwise).
    await getCurrentStudent();
    return (
      <>
        <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6 md:px-10 md:py-10">
          <PageHeader eyebrow="Missions" title="Missions are locked for now." description="Real-world missions that turn each module into practice in your own business." />
          <div className="dash-rise dash-grid relative mt-8 flex flex-col items-center overflow-hidden rounded-3xl border border-dashed border-line bg-surface-alt/40 px-4 py-14 text-center" style={{ ["--i" as string]: 1 }}>
            <span aria-hidden className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-surface text-[1.75rem] shadow-sm">
              🔒
            </span>
            <h2 className="mt-4 font-display text-[1.25rem] font-semibold tracking-[-0.01em] text-ink">Not open yet</h2>
            <p className="mt-2 max-w-[420px] text-[0.9375rem] leading-relaxed text-ink-muted">
              Jakub is still working on missions and will open them soon. For now, keep going with your lessons and module exams.
            </p>
            <Link href="/dashboard/modules" className="btn btn-primary mt-6">
              Go to your modules
            </Link>
          </div>
        </div>
      </>
    );
  }

  const [, progress] = await Promise.all([getCurrentStudent(), getMyProgress()]);

  return (
    <>
      <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <PageHeader
          eyebrow="Missions"
          title="Learn it. Then do it for real."
          description="Each mission is a few quick steps in your own business. Earn XP, keep your streak alive, and collect a badge for every milestone - from your first numbers to your first sale."
        />

        <div className="dash-rise mt-8" style={{ ["--i" as string]: 1 }}>
          <MissionHud progress={progress} />
        </div>

        <div className="mt-6 rounded-[2rem] border border-line bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,26,0.07),transparent_60%)] px-4 pb-6 pt-14">
          <MissionMap progress={progress} />
        </div>
      </div>
    </>
  );
}
