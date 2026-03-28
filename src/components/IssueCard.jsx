import { Link } from "react-router-dom";
import { MessageSquare, TrendingUp, TrendingDown, Clock } from "lucide-react";
import Badge from "./Badge";

export default function IssueCard({ id, title, reportCount, sentiment, trend, category, timeAgo }) {
  // Sentiment mappings
  const sentimentBadge = {
    positive: { variant: "positive", label: "Positive" },
    negative: { variant: "negative", label: "Negative" },
    neutral: { variant: "neutral", label: "Neutral" },
  }[sentiment] || { variant: "default", label: "Unknown" };

  // Category mappings for color
  const categoryColors = {
    Bug: "bg-rose-500/10 text-rose-400",
    Feature: "bg-indigo-500/10 text-indigo-400",
    Delivery: "bg-emerald-500/10 text-emerald-400",
    Support: "bg-blue-500/10 text-blue-400",
  };

  const categoryColorClass = categoryColors[category] || "bg-slate-800 text-slate-400";

  return (
    <Link 
      to={`/issue/${id}`}
      className="block p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/50 transition-all duration-300 group"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <Badge variant={sentimentBadge.variant}>{sentimentBadge.label}</Badge>
          <span className={`text-xs px-2.5 py-1 rounded-md font-medium ${categoryColorClass}`}>
            {category}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          <span>{timeAgo}</span>
        </div>
      </div>

      <h3 className="text-white font-medium text-lg leading-snug mb-3 group-hover:text-indigo-300 transition-colors">
        {title}
      </h3>

      <div className="flex items-center gap-6 mt-auto text-sm">
        <div className="flex items-center gap-2 text-slate-400">
          <MessageSquare className="w-4 h-4 text-slate-500" />
          <span className="font-medium text-slate-300">{reportCount}</span> reports
        </div>
        
        <div className={`flex items-center gap-1.5 font-medium ${trend === 'up' ? 'text-rose-400' : 'text-emerald-400'}`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {trend === 'up' ? '+12% this week' : '-5% this week'}
        </div>
      </div>
    </Link>
  );
}
