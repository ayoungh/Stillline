import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  name: string;
};

export function Icon({ name, ...props }: IconProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  const paths: Record<string, React.ReactNode> = {
    phone: <rect x="7" y="2.5" width="10" height="19" rx="2.5" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2.5 20 6v5.3c0 5.1-3.4 8.7-8 10.2-4.6-1.5-8-5.1-8-10.2V6l8-3.5Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M7 2v6M17 2v6M3 10h18" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    aperture: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3.3" />
        <circle cx="17.4" cy="6.7" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
    play: <path d="m8 6 10 6-10 6V6Z" />,
    note: (
      <>
        <path d="M14 5v11.5a3 3 0 1 1-2-2.83V7l7-1.5v9a3 3 0 1 1-2-2.83V4.5L14 5Z" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V6l10-2v12" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="16" cy="16" r="3" />
      </>
    ),
    orbit: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <ellipse cx="12" cy="12" rx="9" ry="4.7" />
        <ellipse cx="12" cy="12" rx="4.7" ry="9" />
      </>
    ),
    game: (
      <>
        <path d="M8 8h8a5 5 0 0 1 4.7 6.8l-1.1 2.8a2.5 2.5 0 0 1-4.2.8L14 17h-4l-1.4 1.4a2.5 2.5 0 0 1-4.2-.8l-1.1-2.8A5 5 0 0 1 8 8Z" />
        <path d="M8 11v4M6 13h4M16.5 12h.01M18.5 14h.01" />
      </>
    ),
    lines: <path d="M5 7h14M5 12h14M5 17h10" />,
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    message: <path d="M21 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.3-4.6A8.5 8.5 0 1 1 21 11.5Z" />,
    camera: (
      <>
        <path d="M4 7h4l1.5-2h5L16 7h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
    notes: (
      <>
        <path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16.3 16.3 4.2 4.2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    pause: (
      <>
        <path d="M9 7v10M15 7v10" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    github: (
      <path d="M12 2.8a9.2 9.2 0 0 0-2.9 17.9c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.7-1.4-2.3-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 1.9v2.7c0 .4.2.6.7.5A9.2 9.2 0 0 0 12 2.8Z" />
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...common}
      {...props}
    >
      {paths[name] ?? paths.grid}
    </svg>
  );
}

export function AppGlyph({
  name,
  tone = "normal",
  className = "",
}: {
  name: string;
  tone?: "normal" | "muted";
  className?: string;
}) {
  return (
    <span
      className={`app-glyph ${tone === "muted" ? "app-glyph--muted" : ""} ${className}`}
      aria-hidden="true"
    >
      <Icon name={name} />
    </span>
  );
}
