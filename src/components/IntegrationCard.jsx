import { CheckCircle2, ChevronRight, Puzzle } from "lucide-react";
import Button from "./Button";
import { cn } from "../lib/utils";

export default function IntegrationCard({ title, description, isConnected, icon: Icon = Puzzle }) {
  return (
    <div className={cn(
      "relative p-6 rounded-2xl border transition-all duration-300 group",
      isConnected 
        ? "bg-slate-900 border-indigo-500/30 hover:border-indigo-500/50" 
        : "bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
    )}>
      {isConnected && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-full">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Connected
        </div>
      )}

      <div className="flex items-start gap-4 mb-6">
        <div className={cn(
          "p-3.5 rounded-xl flex items-center justify-center transition-colors shadow-inner",
          isConnected ? "bg-indigo-500/20 text-indigo-400" : "bg-slate-800 text-slate-400 group-hover:bg-slate-800/80 group-hover:text-white"
        )}>
          <Icon className="w-8 h-8" />
        </div>
        <div className="mt-1 flex-1 pr-16 md:pr-0">
          <h3 className="font-semibold text-lg text-white mb-1 group-hover:text-indigo-300 transition-colors">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="mt-auto">
        {isConnected ? (
          <Button variant="secondary" className="w-full justify-between group-hover:border-slate-600">
            Configure
            <ChevronRight className="w-4 h-4 text-slate-500 opacity-50 group-hover:opacity-100 transition-opacity" />
          </Button>
        ) : (
          <Button variant="primary" className="w-full justify-between shadow-none hover:shadow-lg hover:shadow-indigo-500/20 bg-slate-800 hover:bg-indigo-500/90 hover:text-white text-slate-300 border border-slate-700 hover:border-indigo-500 transition-all">
            Connect
            <ChevronRight className="w-4 h-4 opacity-50 text-current" />
          </Button>
        )}
      </div>
    </div>
  );
}
