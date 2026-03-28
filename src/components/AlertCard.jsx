import { AlertCircle, ArrowUp, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

export default function AlertCard({ id, title, impactPercent, trend, isCritical = true }) {
  return (
    <div className={cn(
      "group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300",
      "border bg-slate-900/40 backdrop-blur-md",
      isCritical
        ? "border-red-500/30 hover:border-red-500/50 shadow-[0_0_15px_-3px_rgba(239,68,68,0.15)] hover:shadow-[0_0_25px_-5px_rgba(239,68,68,0.25)]"
        : "border-amber-500/30 hover:border-amber-500/50 shadow-[0_0_15px_-3px_rgba(245,158,11,0.15)] hover:shadow-[0_0_25px_-5px_rgba(245,158,11,0.25)]"
    )}>
      {/* Glow effect in background */}
      <div className={cn(
        "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-40",
        isCritical ? "bg-red-500" : "bg-amber-500"
      )} />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={cn(
            "p-3 rounded-xl",
            isCritical ? "bg-red-500/10 text-red-500" : "bg-amber-500/10 text-amber-500"
          )}>
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={cn(
                "text-xs font-semibold uppercase tracking-wider",
                isCritical ? "text-red-400" : "text-amber-400"
              )}>
                {isCritical ? "Critical Alert" : "Warning"}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-medium text-white mb-2">{title}</h3>
            
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <span className="flex items-center gap-1 font-medium text-slate-300">
                Affecting {impactPercent}% of users
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-700 block" />
              <span className={cn(
                "flex items-center gap-1.5 font-medium",
                trend === 'up' ? "text-rose-400" : "text-emerald-400"
              )}>
                {trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                {trend === 'up' ? "Increasing" : "Decreasing"}
              </span>
            </div>
          </div>
        </div>

        <Link
          to={`/issue/${id}`}
          className={cn(
            "inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-medium text-sm transition-all sm:w-auto w-full",
            isCritical
              ? "bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
              : "bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-white"
          )}
        >
          View Issue
        </Link>
      </div>
    </div>
  );
}
