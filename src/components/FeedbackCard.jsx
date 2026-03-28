import { MessageCircle, Star } from "lucide-react";
import Badge from "./Badge";

export default function FeedbackCard({ source, content, rating, sentiment, date }) {
  // Sentiment mappings
  const sentimentVariant = {
    positive: "positive",
    negative: "negative",
    neutral: "neutral",
  }[sentiment] || "default";

  return (
    <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-300 flex items-center gap-1.5 bg-slate-800 px-2 py-1 rounded-md">
            <MessageCircle className="w-3.5 h-3.5 text-slate-400" />
            {source}
          </span>
          <Badge variant={sentimentVariant} className="capitalize">{sentiment}</Badge>
        </div>
        <span className="text-xs text-slate-500">{date}</span>
      </div>
      
      <p className="text-slate-300 text-sm leading-relaxed mb-4">
        &ldquo;{content}&rdquo;
      </p>

      {rating && (
        <div className="flex items-center gap-1 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3.5 h-3.5 ${i < rating ? 'fill-amber-400' : 'text-slate-700 fill-slate-800'}`} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
