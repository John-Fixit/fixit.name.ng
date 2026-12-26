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

export function ProjectIllustration({ type }: { type: IllustrationType }) {
  return (
    <div
      aria-hidden
      className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#0c0c12]"
    >
      <div className="grid-pattern absolute inset-0 opacity-70" />
      <div className="relative w-full">
        {type === "schema" && <SchemaIllustration />}
      </div>
    </div>
  );
}
