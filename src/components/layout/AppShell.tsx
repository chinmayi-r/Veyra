/**
 * AppShell — the persistent frame around every page: sidebar, a demo ribbon,
 * the main content column, and the activity feed rail.
 *
 * Layout is the only thing it owns; pages render into `children`.
 */

import type { ReactNode } from "react";
import { config } from "@/lib/config";
import { Sidebar } from "./Sidebar";
import { ActivityFeed } from "./ActivityFeed";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {config.features.showDemoBanner && (
          <div className="flex items-center justify-center gap-2 bg-ink px-4 py-1.5 text-center text-xs text-white">
            <span className="font-medium">Demo</span>
            <span className="text-white/70">
              Some data and AI responses are simulated — see what&apos;s real in
              FAKE_VS_REAL.md
            </span>
          </div>
        )}

        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-6 py-8">{children}</div>
        </main>
      </div>

      {config.features.showActivityFeed && (
        <div className="hidden w-72 shrink-0 border-l border-line bg-surface lg:block">
          <ActivityFeed />
        </div>
      )}
    </div>
  );
}
