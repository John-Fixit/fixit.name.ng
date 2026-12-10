import type { ProjectIllustration as IllustrationType } from "@/types";

const tables = [
  { name: "users", cols: ["id", "clerk_id", "role"] },
  { name: "wallets", cols: ["id", "user_id", "balance"] },
  { name: "shipments", cols: ["id", "sender_id", "rider_id", "status"] },
  { name: "tracking_events", cols: ["id", "shipment_id", "location"] },
  { name: "payments", cols: ["id", "shipment_id", "escrow"] },
  { name: "disputes", cols: ["id", "shipment_id", "reason"] },
];

/** Relational schema sketch for backend projects without a public UI. */
function SchemaIllustration() {
  return (
    <div className="grid grid-cols-3 gap-2.5 p-5">
      {tables.map((table) => (
        <div
          key={table.name}
          className="rounded-lg border border-slate-900/10 bg-white text-[10px] dark:border-white/10 dark:bg-white/[0.03]"
        >
          <p className="border-b border-slate-900/[0.07] px-2 py-1.5 font-mono font-bold text-accent dark:border-white/[0.06]">
            {table.name}
          </p>
          <ul className="space-y-0.5 px-2 py-1.5 font-mono text-slate-500 dark:text-text-muted">
            {table.cols.map((col) => (
              <li key={col} className="truncate">
                {col}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Digital event pass for the guest-management app. */
function PassIllustration() {
  return (
    <div className="flex items-center justify-center gap-4 p-6">
      <div className="w-40 rotate-[-4deg] rounded-2xl bg-gradient-to-br from-accent to-[#4b43d8] p-4 text-white shadow-xl shadow-accent/30">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-70">
          Guest pass
        </p>
        <p className="mt-1 font-display text-sm font-bold">Annual Gala</p>
        <div
          aria-hidden
          className="mt-3 grid aspect-square w-16 grid-cols-5 gap-0.5 rounded-md bg-white p-1.5"
        >
          {Array.from({ length: 25 }, (_, i) => (
            <span
              key={i}
              className={(i * 7) % 3 === 0 || i % 4 === 0 ? "bg-slate-900" : ""}
            />
          ))}
        </div>
        <p className="mt-3 text-[10px] opacity-80">Table 12 · VIP</p>
      </div>
      <div className="w-36 rotate-[3deg] rounded-2xl border border-slate-900/10 bg-white p-3 shadow-lg dark:border-white/10 dark:bg-[#16161f]">
        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-text-muted">
          Door check-in
        </p>
        {["Checked in", "Checked in", "Expected"].map((state, i) => (
          <div key={i} className="mt-2 flex items-center justify-between text-[10px]">
            <span className="h-1.5 w-12 rounded-full bg-slate-200 dark:bg-white/10" />
            <span
              className={
                state === "Expected"
                  ? "text-slate-400 dark:text-text-muted"
                  : "font-semibold text-emerald-500"
              }
            >
              {state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectIllustration({ type }: { type: IllustrationType }) {
  return (
    <div
      aria-hidden
      className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#0c0c12]"
    >
      <div className="grid-pattern absolute inset-0 opacity-70" />
      <div className="relative w-full">
        {type === "schema" ? <SchemaIllustration /> : <PassIllustration />}
      </div>
    </div>
  );
}
