"use client";

/** Sidebar — primary navigation. Highlights the active route. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { config } from "@/lib/config";
import { cx } from "@/lib/utils";
import { NAV_ITEMS } from "./nav";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-line bg-surface">
      <div className="px-5 py-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-lg text-white">
            🛠️
          </span>
          <div className="leading-tight">
            <div className="font-semibold text-ink">{config.brand.name}</div>
            <div className="text-xs text-ink-muted">Demo</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cx(
                "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors",
                active
                  ? "bg-brand-soft text-brand-dark"
                  : "text-ink hover:bg-canvas",
              )}
            >
              <span aria-hidden className="text-lg leading-none">
                {item.icon}
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-medium">{item.label}</span>
                <span className="block text-xs text-ink-muted">{item.hint}</span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="px-5 py-4 text-xs text-ink-muted">
        {config.brand.pitch}
      </div>
    </aside>
  );
}
