"use client";

import { useEffect, useState } from "react";
import { getInsforgeBrowserClient } from "@/lib/insforge-browser";
import { hydrateLearningProgress } from "@/lib/learning-progress";

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      let learnerId: string | null = null;

      try {
        const client = getInsforgeBrowserClient();
        const { data } = await client.auth.getCurrentUser();
        learnerId = data?.user?.id ?? null;
      } catch (error) {
        console.error("Failed to read the signed-in learner:", error);
      }

      try {
        if (!cancelled) {
          await hydrateLearningProgress(learnerId);
        }
      } catch (error) {
        console.error("Failed to hydrate learning progress on courses layout:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    void init();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,#fbfff7_0%,#edf5e6_42%,#e5efde_100%)] dark:bg-[radial-gradient(circle_at_top_left,#1a2a1e_0%,#101910_48%,#0c140f_100%)]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-accent border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}
