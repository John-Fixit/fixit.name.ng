"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CheckIcon } from "@/components/ui/Icons";

/** Moves a layer with the pointer; deeper layers move further. */
function useDepth(x: MotionValue<number>, y: MotionValue<number>, depth: number) {
  return {
    x: useTransform(x, (v) => v * depth),
    y: useTransform(y, (v) => v * depth),
  };
}

const approvalSteps = [
  { label: "Request submitted", meta: "Store officer", state: "done" },
  { label: "HOD approval", meta: "Approved", state: "done" },
  { label: "Procurement review", meta: "In progress", state: "current" },
  { label: "Executive sign-off", meta: "Pending", state: "pending" },
] as const;

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 18 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, rawX, rawY]);

  const back = useDepth(x, y, -10);
  const front = useDepth(x, y, 18);
  const chipA = useDepth(x, y, 28);
  const chipB = useDepth(x, y, -22);

  return (
    <div
      aria-hidden
      className="relative mx-auto h-[440px] w-full max-w-[560px] select-none"
    >
      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[90px]" />

      {/* Approval workflow card: the enterprise frontend work */}
      <motion.div style={back} className="absolute left-0 top-14 w-[290px]">
        <div className="glass animate-float rounded-3xl p-5 [animation-delay:-2s]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-text-muted">
                Requisition
              </p>
              <p className="font-display text-base font-bold text-slate-900 dark:text-text-primary">
                RQ-2041
              </p>
            </div>
            <span className="rounded-full bg-highlight/15 px-2.5 py-1 text-[11px] font-bold text-amber-600 dark:text-highlight">
              In review
            </span>
          </div>
          <ol className="space-y-3">
            {approvalSteps.map((step) => (
              <li key={step.label} className="flex items-center gap-3">
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-white ${
                    step.state === "done"
                      ? "bg-emerald-500"
                      : step.state === "current"
                        ? "bg-accent ring-4 ring-accent/20"
                        : "border border-dashed border-slate-300 bg-transparent dark:border-white/20"
                  }`}
                >
                  {step.state === "done" && <CheckIcon className="size-3.5" />}
                  {step.state === "current" && (
                    <span className="size-1.5 animate-pulse rounded-full bg-white" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[13px] font-semibold ${
                      step.state === "pending"
                        ? "text-slate-400 dark:text-text-muted"
                        : "text-slate-800 dark:text-text-primary"
                    }`}
                  >
                    {step.label}
                  </span>
                  <span className="block text-[11px] text-slate-400 dark:text-text-muted">
                    {step.meta}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>

      {/* API response card: the backend work */}
      <motion.div style={front} className="absolute bottom-6 right-0 w-[320px]">
        <div className="animate-float overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d14] shadow-2xl shadow-black/40">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
              POST
            </span>
            <span className="truncate font-mono text-[12px] text-slate-300">
              /api/donations/verify
            </span>
          </div>
          <pre className="px-4 py-4 font-mono text-[12px] leading-[1.7] text-slate-400">
            <span className="text-slate-500">{"{"}</span>
            {"\n  "}
            <span className="text-accent">&quot;status&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;success&quot;</span>,
            {"\n  "}
            <span className="text-accent">&quot;channel&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;paystack&quot;</span>,
            {"\n  "}
            <span className="text-accent">&quot;verified&quot;</span>:{" "}
            <span className="text-highlight">true</span>
            {"\n"}
            <span className="text-slate-500">{"}"}</span>
          </pre>
          <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5 text-[11px]">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              200 OK
            </span>
            <span className="text-slate-500">JWT · RBAC · webhook</span>
          </div>
        </div>
      </motion.div>

      {/* Payment chip */}
      <motion.div style={chipA} className="absolute right-4 top-6">
        <div className="glass flex animate-float items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:-4s]">
          <span className="grid size-9 place-items-center rounded-xl bg-emerald-500/15 text-emerald-500">
            <CheckIcon className="size-4" />
          </span>
          <span>
            <span className="block text-[13px] font-bold text-slate-900 dark:text-text-primary">
              Donation confirmed
            </span>
            <span className="block text-[11px] text-slate-500 dark:text-text-muted">
              via Paystack webhook
            </span>
          </span>
        </div>
      </motion.div>

      {/* Stack chip */}
      <motion.div style={chipB} className="absolute bottom-0 left-10">
        <div className="glass flex animate-float items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-semibold text-slate-700 [animation-delay:-1s] dark:text-text-primary">
          <span className="size-2 rounded-full bg-accent" />
          React · Node.js · MongoDB · MySQL
        </div>
      </motion.div>
    </div>
  );
}
