/** Navigation model. Add a route here and it appears in the sidebar. */

export interface NavItem {
  href: string;
  label: string;
  icon: string;
  /** Short hint shown under the label in the sidebar. */
  hint: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Dashboard", icon: "▦", hint: "Pipeline at a glance" },
  {
    href: "/estimate",
    label: "Voice → Estimate",
    icon: "🎤",
    hint: "Demo Flow 1",
  },
  {
    href: "/follow-up",
    label: "Follow-up Assistant",
    icon: "💬",
    hint: "Demo Flow 2",
  },
];
