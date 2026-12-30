import type { ReactNode, SVGProps } from "react";

// Line glyphs used on the About page, share buttons and CTAs.
const PATHS: Record<string, ReactNode> = {
  pin: (<><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  download: (<><path d="M12 4v11" /><polyline points="7 10 12 15 17 10" /><path d="M4 19h16" /></>),
  card: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2.2" /><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4" /><line x1="14.5" y1="10" x2="18" y2="10" /><line x1="14.5" y1="13.5" x2="17" y2="13.5" /></>),
  code: (<><polyline points="8 7 3 12 8 17" /><polyline points="16 7 21 12 16 17" /><line x1="13.5" y1="5" x2="10.5" y2="19" /></>),
  paper: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><polyline points="14 3 14 8 19 8" /><line x1="8.5" y1="13" x2="15.5" y2="13" /><line x1="8.5" y1="16.5" x2="13" y2="16.5" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><line x1="3" y1="12" x2="21" y2="12" /><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" /></>),
  award: (<><circle cx="12" cy="9" r="6" /><path d="M8.5 13.8 7 21l5-3 5 3-1.5-7.2" /></>),
  degree: (<><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>),
  lab: (<><path d="M9 3h6" /><path d="M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><line x1="7" y1="15" x2="17" y2="15" /></>),
  job: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /><line x1="3" y1="13" x2="21" y2="13" /></>),
  people: (<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" /><path d="M18 14.3c2.1.7 3.5 2.8 3.5 5.7" /></>),
  shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9c-4.5-1-8-4-8-9V6z" /><polyline points="8.5 12 11 14.5 15.5 10" /></>),
  trophy: (<><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H4v1a4 4 0 0 0 4 4" /><path d="M16 6h4v1a4 4 0 0 1-4 4" /><line x1="12" y1="13" x2="12" y2="17" /><path d="M8 21h8l-1-4H9z" /></>),
  dumbbell: (<><line x1="7" y1="12" x2="17" y2="12" /><rect x="3" y="8" width="4" height="8" rx="1" /><rect x="17" y="8" width="4" height="8" rx="1" /><line x1="1.5" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="22.5" y2="12" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  check: (<polyline points="5 12.5 10 17 19 7" />),
  linkedin: (<><rect x="3" y="3" width="18" height="18" rx="3" /><line x1="8" y1="10" x2="8" y2="16" /><circle cx="8" cy="7" r="0.6" /><path d="M12 16v-3.5a2 2 0 0 1 4 0V16" /><line x1="12" y1="10" x2="12" y2="16" /></>),
  x: (<><path d="M4 4l16 16" /><path d="M20 4L4 20" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><polyline points="3 7 12 13 21 7" /></>),
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /></>),
  youtube: (<><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><polygon points="10 9 15 12 10 15" /></>),
  mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0" /><line x1="12" y1="17.5" x2="12" y2="21" /></>),
  compass: (<><circle cx="12" cy="12" r="9" /><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5" /></>),
  menu: (<><line x1="4" y1="7" x2="20" y2="7" /><line x1="8" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></>),
  arrowRight: (<><line x1="4" y1="12" x2="20" y2="12" /><polyline points="14 6 20 12 14 18" /></>),
  arrowLeft: (<><line x1="20" y1="12" x2="4" y2="12" /><polyline points="10 6 4 12 10 18" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>),
  chevronDown: (<polyline points="6 9 12 15 18 9" />),
  arrowUp: (<><line x1="12" y1="20" x2="12" y2="4" /><polyline points="6 10 12 4 18 10" /></>),
  arrowUpRight: (<><line x1="7" y1="17" x2="17" y2="7" /><polyline points="8 7 17 7 17 16" /></>),
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, ...props }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
