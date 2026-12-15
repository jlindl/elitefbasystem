import type { Metadata } from "next";
import type { ReactNode } from "react";

// The members' area is never for search (robots.ts blocks it too).
export const metadata: Metadata = { robots: { index: false, follow: false } };
import { AppShell } from "./_components/app-shell";
import { getCurrentStudent } from "./_lib/get-student";

/**
 * The members' area frame (sidebar, search, mobile tabs), built once and kept while moving
 * between dashboard pages, so a navigation only loads the page itself. Full-screen pages
 * (lessons, exams, missions, certificate print) are shown without it: see ShellFrame.
 *
 * Layouts aren't re-run on navigation, so every page still checks who is signed in, and
 * anything that changes the sidebar's numbers must call revalidatePath("/dashboard", "layout").
 */
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const student = await getCurrentStudent();
  return <AppShell student={student}>{children}</AppShell>;
}
