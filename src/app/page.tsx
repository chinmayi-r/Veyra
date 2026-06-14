"use client";

/**
 * Dashboard (route: "/") — the pipeline at a glance and the home base of the
 * demo. Reads headline stats + leads from the demo store. The "secret sauce"
 * and Phase-2 panels are narrative talking points for the pitch.
 */

import Link from "next/link";
import { config } from "@/lib/config";
import { useDemo } from "@/lib/store";
import { formatMoney } from "@/lib/format";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FakeTag } from "@/components/ui/FakeTag";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/dashboard/StatCard";
import { LeadsList } from "@/components/dashboard/LeadsList";

export default function DashboardPage() {
  const { dashboardStats: s, leads } = useDemo();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        subtitle={config.brand.tagline}
        action={
          <Link href="/estimate">
            <Button variant="primary" icon="🎤">
              New estimate
            </Button>
          </Link>
        }
      />

      {/* Headline metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Leads" value={String(s.leads)} />
        <StatCard
          label="Needs Follow-Up"
          value={String(s.needsFollowUp)}
          hint="AI can draft these"
        />
        <StatCard label="Estimates Pending" value={String(s.estimatesPending)} />
        <StatCard label="Won Jobs" value={String(s.wonJobs)} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <StatCard
            label="Revenue Pipeline"
            value={formatMoney(s.revenuePipeline)}
            hint="Across open estimates"
            accent
          />
        </div>
        <div className="sm:col-span-2">
          <Card title="Pipeline" subtitle="Your active leads">
            <LeadsList leads={leads} />
          </Card>
        </div>
      </div>

      {/* The secret sauce — the actual product thesis */}
      <Card
        title="The secret sauce: it learns how you price"
        action={<Badge tone="brand">Why this is different</Badge>}
      >
        <p className="text-ink-muted">
          Most software assumes everyone prices identically. In reality every
          contractor has different margins, labor assumptions, quality standards,
          and markets. {config.brand.name} captures every correction you make and
          adapts.
        </p>
        <p className="mt-3 font-medium text-ink">
          “{config.brand.pitch}”
        </p>
      </Card>

      {/* Phase 2 vision */}
      <Card
        title="Phase 2 — Outcome learning"
        subtitle="From generating estimates to winning more jobs"
        action={<FakeTag label="Vision" />}
      >
        <p className="mb-3 text-sm text-ink-muted">
          Once estimates are sent and marked Accepted / Rejected / Ghosted, the
          system surfaces patterns like:
        </p>
        <ul className="space-y-2">
          {config.outcomeInsights.map((insight) => (
            <li
              key={insight}
              className="rounded-lg border border-line bg-brand-soft/40 px-3 py-2 text-sm text-ink"
            >
              💡 {insight}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
