import { cn } from "../lib/utils";

export default function Badge({ children, variant = "default", className }) {
  const variants = {
    default: "bg-slate-800 text-slate-300 border border-slate-700",
    critical: "bg-red-500/10 text-red-500 border border-red-500/20",
    warning: "bg-amber-500/10 text-amber-500 border border-amber-500/20",
    info: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    positive: "bg-green-500/10 text-green-400 border border-green-500/20",
    negative: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
    neutral: "bg-slate-700 text-slate-300 border border-slate-600",
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide", variants[variant], className)}>
      {children}
    </span>
  );
}
