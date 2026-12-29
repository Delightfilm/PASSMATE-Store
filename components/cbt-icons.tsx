// 문제은행 화면에서 쓰는 선 아이콘 (24px 격자, currentColor)
const paths = {
  checklist: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 3h6v3H9zM9 13l2 2 4-4" /></>,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M9 21h6M12 17v4M7 9l2 2-2 2m5 0h4" /></>,
  bolt: <path d="M14 2 4 14h7l-1 8 10-12h-7z" />,
  tools: <path d="M14 4a6 6 0 0 0-4 8l-6 6a1.8 1.8 0 0 0 2.5 2.5l6-6A6 6 0 0 0 20 7l-4 4-3-3 4-4a6 6 0 0 0-3 0Z" />,
  ruler: <path d="m3 15 12-12 6 6L9 21zM7 11l2 2m1-5 3 3m0-6 2 2" />,
  headset: <path d="M4 13v-2a8 8 0 1 1 16 0v6q0 4-6 4h-2M4 12h4v6H4zm12 0h4v6h-4z" />,
  pencil: <path d="m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1 1-5zm10-10 4 4M12 21h9" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  back: <path d="m15 6-6 6 6 6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  note: <><path d="M6 4h12v16H6z" /><path d="M10 4v6l2-1.4 2 1.4V4" /></>,
  bookmark: <path d="M6.5 4h11v16l-5.5-3.6L6.5 20z" />,
  flag: <path d="M6 21V4h10l-1.5 3.8L16 11.5H6" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.6 1.6" /></>,
  grid: <><rect x="4.5" y="4.5" width="6" height="6" rx="1" /><rect x="13.5" y="4.5" width="6" height="6" rx="1" /><rect x="4.5" y="13.5" width="6" height="6" rx="1" /><rect x="13.5" y="13.5" width="6" height="6" rx="1" /></>,
  x: <path d="M7 7l10 10M17 7 7 17" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  info: <><circle cx="12" cy="12" r="8" /><path d="M12 8v5M12 16h.01" /></>,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  redo: <><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" /><path d="M4.5 4.5v4h4" /></>,
  home: <path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" />,
  book: <><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" /><path d="M12 6v13.5" /></>,
  history: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  menu: <><circle cx="12" cy="5.5" r=".6" /><circle cx="12" cy="12" r=".6" /><circle cx="12" cy="18.5" r=".6" /></>,
  bars: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
} as const;

export type CbtIconName = keyof typeof paths;

export function CbtIcon({ name, size = 20, stroke = 2, className }: { name: CbtIconName; size?: number; stroke?: number; className?: string }) {
  return <svg className={`bk-ic${className ? ` ${className}` : ""}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
