import { c as createLucideIcon, j as jsxRuntimeExports, a as cn } from "./index-BQuUBJvS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const variantClasses = {
  live: "bg-destructive/20 text-destructive border border-destructive/50",
  upcoming: "bg-secondary/20 text-secondary border border-secondary/40",
  completed: "bg-muted text-muted-foreground border border-border/40",
  pending: "bg-primary/20 text-primary border border-primary/40",
  success: "bg-accent/20 text-accent border border-accent/40",
  failed: "bg-destructive/20 text-destructive border border-destructive/40",
  warning: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40"
};
const defaultLabels = {
  live: "LIVE",
  upcoming: "UPCOMING",
  completed: "COMPLETED",
  pending: "PENDING",
  success: "SUCCESS",
  failed: "FAILED",
  warning: "WARNING"
};
function StatusBadge({
  variant,
  label,
  className,
  pulseDot = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold tracking-wider uppercase",
        variantClasses[variant],
        className
      ),
      children: [
        (pulseDot || variant === "live") && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-1.5 w-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full h-1.5 w-1.5 bg-current" })
        ] }),
        label ?? defaultLabels[variant]
      ]
    }
  );
}
function tournamentStatusToVariant(status) {
  if (status === "LIVE") return "live";
  if (status === "UPCOMING") return "upcoming";
  return "completed";
}
function txStatusToVariant(status) {
  if (status === "COMPLETED") return "success";
  if (status === "FAILED") return "failed";
  return "pending";
}
export {
  ChevronRight as C,
  StatusBadge as S,
  txStatusToVariant as a,
  tournamentStatusToVariant as t
};
