/** Minimal browser chrome around a project screenshot or illustration. */
export function BrowserFrame({
  domain,
  children,
  className = "",
}: {
  domain: string | null;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-[#0f0f16] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-slate-900/[0.07] bg-slate-50 px-3.5 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.03]">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
          <span className="size-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
          <span className="size-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
        </div>
        <div className="mx-auto flex max-w-[60%] items-center gap-1.5 truncate rounded-md bg-white px-3 py-1 text-[11px] font-medium text-slate-500 dark:bg-white/[0.05] dark:text-text-muted">
          <span aria-hidden className="text-emerald-500">●</span>
          {domain ?? "private build"}
        </div>
        <div aria-hidden className="w-[42px]" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
