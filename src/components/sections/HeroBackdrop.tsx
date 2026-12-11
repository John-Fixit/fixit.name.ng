import Image from "next/image";
import { projects } from "@/data/site";

type Tile =
  | { kind: "image"; src: string }
  | { kind: "code"; file: string; lines: string[] };

const codeTiles: Tile[] = [
  {
    kind: "code",
    file: "webhooks/paystack.ts",
    lines: [
      "const hash = crypto",
      "  .createHmac(\"sha512\", secret)",
      "  .update(JSON.stringify(req.body))",
      "  .digest(\"hex\");",
      "",
      "if (hash !== signature) {",
      "  return res.status(401).end();",
      "}",
      "await donations.verify(event.data);",
    ],
  },
  {
    kind: "code",
    file: "middleware/rbac.ts",
    lines: [
      "export const requireRole =",
      "  (...roles: Role[]) =>",
      "  (req, res, next) => {",
      "    if (!roles.includes(req.user.role))",
      "      return res.status(403).json({",
      "        message: \"Forbidden\",",
      "      });",
      "    next();",
      "  };",
    ],
  },
  {
    kind: "code",
    file: "hooks/useApproval.ts",
    lines: [
      "export function useApproval(id: string) {",
      "  return useQuery({",
      "    queryKey: [\"requisition\", id],",
      "    queryFn: () => api.get(`/rq/${id}`),",
      "    staleTime: 30_000,",
      "  });",
      "}",
    ],
  },
  {
    kind: "code",
    file: "app/dashboard/page.tsx",
    lines: [
      "export default async function Page() {",
      "  const stats = await getStats();",
      "  return (",
      "    <Dashboard>",
      "      <KpiGrid data={stats} />",
      "      <ActivityFeed />",
      "    </Dashboard>",
      "  );",
      "}",
    ],
  },
];

const imageTiles: Tile[] = projects
  .filter((p): p is typeof p & { image: string } => Boolean(p.image))
  .map((p) => ({ kind: "image", src: p.image }));

/** Interleave screenshots and code, then deal them into columns. */
function buildColumns(count: number, perColumn: number): Tile[][] {
  const pool: Tile[] = [];
  const total = count * perColumn;
  for (let i = 0; pool.length < total; i++) {
    pool.push(imageTiles[i % imageTiles.length]);
    if (i % 2 === 1) pool.push(codeTiles[(i >> 1) % codeTiles.length]);
  }
  return Array.from({ length: count }, (_, c) =>
    pool.slice(c * perColumn, c * perColumn + perColumn),
  );
}

const columns = buildColumns(5, 4);

function TileCard({ tile }: { tile: Tile }) {
  if (tile.kind === "image") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface">
        <Image
          src={tile.src}
          alt=""
          fill
          sizes="340px"
          quality={50}
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d14]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-2 font-mono text-[11px] text-slate-500">{tile.file}</span>
      </div>
      <pre className="px-4 py-3 font-mono text-[11px] leading-[1.7] text-slate-300">
        {tile.lines.join("\n")}
      </pre>
    </div>
  );
}

/**
 * Tilted wall of project screenshots and code that drifts slowly behind the
 * hero copy. Pure CSS motion, so it costs no client JS; reduced-motion users
 * get a still wall via the global rule in globals.css.
 */
export function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="hero-wall absolute left-1/2 top-1/2 flex w-[1900px] gap-5 opacity-35 grayscale dark:opacity-50">
        {columns.map((column, i) => (
          <div key={i} className="w-[340px] shrink-0">
            <div
              className={`flex flex-col gap-5 pb-5 will-change-transform ${
                i % 2 === 0 ? "animate-wall-up" : "animate-wall-down"
              }`}
              style={{ animationDuration: `${70 + i * 12}s` }}
            >
              {/* Rendered twice (pb matches gap) so the -50% loop is seamless */}
              {[...column, ...column].map((tile, j) => (
                <TileCard key={j} tile={tile} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Brand tint over the greyscale wall */}
      <div className="absolute inset-0 bg-accent/60 mix-blend-color" />
      {/* Dim the wall so the headline stays the focus, and fade it out at the bottom */}
      <div className="absolute inset-0 bg-background-light/80 dark:bg-background/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background-light dark:to-background" />
      <div className="hero-wall-focus absolute inset-0" />
    </div>
  );
}
