import type { Metadata } from "next";
import { MISSIONS_OPEN } from "../_lib/features";
import { MissionHud, MissionMap } from "../_components/mission-map";
import { PageHeader } from "../_components/ui/page-header";
import { getCurrentStudent } from "../_lib/get-student";
import { getMyProgress } from "../_lib/mission-progress";
import { getCourse, type Course } from "../_lib/course";
import { getMyMentorMissions } from "../_lib/mentor-missions";
import { MentorMissionList, type ModuleProgress } from "../_components/mentor-missions";

export const metadata: Metadata = {
  title: "Missions - EliteFBA",
  description: "The missions your mentor has set for you.",
};

/** Progress per module for the mentor's missions, keyed by module id. */
function progressByModule(course: Course): Record<string, ModuleProgress> {
  return Object.fromEntries(
    course.modules.map((m) => [m.id, { id: m.id, number: m.number, title: m.title, done: m.done, total: m.total, passed: m.passed, locked: m.locked }]),
  );
}

export default async function MissionsPage() {
  // Signed-in members only (redirects otherwise).
  await getCurrentStudent();
  const [missions, course] = await Promise.all([getMyMentorMissions(), getCourse()]);
  const mentor = (
    <div className="dash-rise mt-8" style={{ ["--i" as string]: 1 }}>
      <MentorMissionList missions={missions} progress={progressByModule(course)} />
    </div>
  );

  if (!MISSIONS_OPEN) {
    return (
      <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <PageHeader eyebrow="Missions" title="Your missions." description="The modules your mentor has set for you, and when they're due. Tick each one off once you've done it." />
        {mentor}
      </div>
    );
  }

  const progress = await getMyProgress();

  return (
    <>
      <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <PageHeader eyebrow="Missions" title="Your missions." description="The modules your mentor has set for you, then real-world missions that turn the course into a business." />
        {mentor}

        <h2 className="mt-12 font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-ink">Learn it. Then do it for real.</h2>
        <p className="mt-2 max-w-[620px] text-ink-muted">
          Each mission is a few quick steps in your own business. Earn XP, keep your streak alive, and collect a badge for every milestone - from your first numbers to your first sale.
        </p>

        <div className="dash-rise mt-6" style={{ ["--i" as string]: 2 }}>
          <MissionHud progress={progress} />
        </div>

        <div className="mt-6 rounded-[2rem] border border-line bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,26,0.07),transparent_60%)] px-4 pb-6 pt-14">
          <MissionMap progress={progress} />
        </div>
      </div>
    </>
  );
}
