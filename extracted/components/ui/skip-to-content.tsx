export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
    >
      Перейти к содержимому
    </a>
  );
}
