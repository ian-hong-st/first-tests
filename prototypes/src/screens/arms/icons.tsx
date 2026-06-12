// ============================================================
// ARMS — shared inline SVG icons (stroke-based, tactical).
// Each icon inherits currentColor. Ported from icons.jsx.
// ============================================================
import type { ReactNode, SVGProps } from "react";

type IconComponent = (props: SVGProps<SVGSVGElement>) => ReactNode;

const S =
  (paths: ReactNode): IconComponent =>
  (props: SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths}
    </svg>
  );

export const Icon = {
  // incident types
  emergency: S(
    <>
      <path d="M12 3 2 20h20L12 3Z" />
      <path d="M12 10v5" />
      <circle cx="12" cy="18" r="0.6" fill="currentColor" />
    </>,
  ),
  pavement: S(
    <>
      <path d="M3 7h18M3 12h18M3 17h18" />
      <path d="M8 3 6 21M16 3l-2 18" />
    </>,
  ),
  security: S(
    <>
      <path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>,
  ),
  // team kinds
  arff: S(
    <>
      <path d="M12 3c2 3 4 5 4 8a4 4 0 0 1-8 0c0-1 .5-2 1-2.5" />
      <path d="M12 21v-3" />
    </>,
  ),
  maint: S(
    <path d="M14.7 6.3a3.5 3.5 0 0 0-4.6 4.3L4 16.7 7.3 20l6.1-6.1a3.5 3.5 0 0 0 4.3-4.6l-2.1 2.1-1.9-1.9 1-2.2Z" />,
  ),
  ops: S(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </>,
  ),
  // ui
  plus: S(<path d="M12 5v14M5 12h14" />),
  alert: S(
    <>
      <path d="M12 3 2 20h20L12 3Z" />
      <path d="M12 10v4" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" />
    </>,
  ),
  list: S(
    <>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <circle cx="3.5" cy="6" r="1" fill="currentColor" />
      <circle cx="3.5" cy="12" r="1" fill="currentColor" />
      <circle cx="3.5" cy="18" r="1" fill="currentColor" />
    </>,
  ),
  teams: S(
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6a3 3 0 0 1 0 6M17 14.5a5.5 5.5 0 0 1 4 5.5" />
    </>,
  ),
  flight: S(
    <path d="M12 3c1 0 1.5 1 1.5 3v3l6 4v2l-6-2v3l2 1.5V22l-3.5-1L9 22v-1.5L11 19v-3l-6 2v-2l6-4V6c0-2 .5-3 1-3Z" />,
  ),
  layers: S(
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="m3 13 9 5 9-5M3 18l9 5 9-5" />
    </>,
  ),
  target: S(
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
    </>,
  ),
  close: S(<path d="M6 6l12 12M18 6 6 18" />),
  check: S(<path d="M5 12l4 4L19 6" />),
  arrowRight: S(<path d="M5 12h14M13 6l6 6-6 6" />),
  clock: S(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>,
  ),
  pin: S(
    <>
      <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>,
  ),
  radio: S(
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5.5 5.5a9.5 9.5 0 0 0 0 13M18.5 5.5a9.5 9.5 0 0 1 0 13" />
    </>,
  ),
  tower: S(
    <>
      <path d="M9 21V10l3-3 3 3v11" />
      <path d="M9 14h6M7 21h10" />
      <path d="M12 7V3" />
    </>,
  ),
  play: S(<path d="M7 5v14l11-7L7 5Z" />),
  sliders: S(
    <>
      <path d="M4 6h11M19 6h1M4 12h7M15 12h5M4 18h13M21 18h-1" />
      <circle cx="17" cy="6" r="2" />
      <circle cx="13" cy="12" r="2" />
      <circle cx="19" cy="18" r="2" />
    </>,
  ),
} satisfies Record<string, IconComponent>;

export type IconName = keyof typeof Icon;
