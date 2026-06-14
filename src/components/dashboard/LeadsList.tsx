/** LeadsList — the contractor's pipeline as a simple, scannable table. */

import { LEAD_STATUS } from "@/lib/leadStatus";
import { formatShortDate } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import type { Lead } from "@/types";

export function LeadsList({ leads }: { leads: Lead[] }) {
  return (
    <ul className="divide-y divide-line">
      {leads.map((lead) => {
        const status = LEAD_STATUS[lead.status];
        return (
          <li
            key={lead.id}
            className="flex items-center justify-between gap-3 py-3"
          >
            <div className="min-w-0">
              <div className="truncate font-medium text-ink">{lead.name}</div>
              <div className="truncate text-sm text-ink-muted">
                {lead.project}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs text-ink-muted">
                {formatShortDate(lead.createdAt)}
              </span>
              <Badge tone={status.tone}>{status.label}</Badge>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
