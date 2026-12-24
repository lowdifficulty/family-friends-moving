/** Line icons used across the site (24px grid, stroke inherits currentColor). */
const PATHS = {
  book: "M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5c-.8 0-1.5.7-1.5 1.5V5.5Zm16 0c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.7 1.5 1.5V5.5Z",
  people: "M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 19c.5-3.2 3-5 6-5s5.5 1.8 6 5m-1.2-4.6c.7-.3 1.4-.4 2.2-.4 3 0 5.5 1.8 6 5",
  lotus: "M12 19c-4.5 0-8-2.4-9-5.5 2.5-.6 5.3 0 7 1.4M12 19c4.5 0 8-2.4 9-5.5-2.5-.6-5.3 0-7 1.4M12 19c-2-2.2-3-4.6-3-7.2C9 9 10.2 6.6 12 5c1.8 1.6 3 4 3 6.8 0 2.6-1 5-3 7.2Zm-4.5-3.5C5.8 14 5 12 5.2 9.6c1.6.2 3 .9 4 1.9m7.3 4c1.7-1.5 2.5-3.5 2.3-5.9-1.6.2-3 .9-4 1.9",
  handshake: "M3 12l4-4 4 2 3-2 7 4m-18 0 3 3m15-3-6 6-4-3-2 2-3-3m4-1 3 2",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  back: "M19 12H5m5 5-5-5 5-5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L16 13l4 1.5v3c0 .8-.7 1.5-1.5 1.5A15 15 0 0 1 5 5.5C5 4.7 5.7 4 6.5 4Z",
  mountain: "M3 19 9.5 8l3.5 6 2.5-4L21 19H3Zm6.5-11 1.5 2.5",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.5-12.5-2 5-5 2 2-5 5-2Z",
  chat: "M4 5h16v10H9l-5 4V5Z",
  leaf: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={PATHS[name]} />
    </svg>
  );
}
