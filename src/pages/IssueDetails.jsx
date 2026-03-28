import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Target, Users, TrendingUp, Activity, BarChart4 } from "lucide-react";
import FeedbackCard from "../components/FeedbackCard";
import Button from "../components/Button";
import Badge from "../components/Badge";

export default function IssueDetails() {
  const { id } = useParams();

  // Mock data for the issue
  const issue = {
    title: "Elevated Payment Failures on iOS 17 in the US Region",
    status: "Critical",
    category: "Bug",
    aiSummary: "Multiple users are experiencing consistent payment gateway timeouts exclusively on iOS 17 devices in the US region. The failures seem correlated with the recent v2.4.1 release, specifically when using Apple Pay through the Stripe integration.",
    suggestedAction: "Investigate Stripe API key scope for the US-West region and rollback the Apple Pay initialization changes introduced in PR #842.",
    metrics: {
      totalReports: 142,
      affectedUsers: "8%",
      sentiment: "Highly Negative",
      trend: "+34% daily increase"
    },
    sampleFeedback: [
      {
        source: "App Store Review",
        content: "I've been trying to checkout for an hour. The Apple Pay face ID completes, but then it just spins forever and says connection timed out.",
        rating: 1,
        sentiment: "negative",
        date: "2 hours ago"
      },
      {
        source: "Zendesk Ticket",
        content: "My card was charged but my account still says I'm on the free plan! I am using an iPhone 15 Pro on iOS 17.",
        rating: null,
        sentiment: "negative",
        date: "3 hours ago"
      },
      {
        source: "Twitter Mention",
        content: "@orbitlens your payment system is completely broken right now! Taking my money elsewhere.",
        rating: null,
        sentiment: "negative",
        date: "5 hours ago"
      }
    ]
  };

  return (
    <div className="pb-24 max-w-4xl mx-auto">
      <div className="pt-4 mb-8">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors mb-6 group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Control Room
        </Link>
        
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="critical">CRITICAL ALERT</Badge>
          <Badge variant="negative">{issue.category}</Badge>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
          {issue.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="col-span-1 md:col-span-2 space-y-6">
          
          {/* AI SUMMARY */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full pointer-events-none" />
            <div className="flex items-center gap-2 text-indigo-400 mb-3 text-sm font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Intelligence Summary
            </div>
            <p className="text-slate-300 text-lg leading-relaxed relative z-10">
              {issue.aiSummary}
            </p>
          </div>

          {/* SUGGESTED ACTION - HIGH EMPHASIS */}
          <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 relative overflow-hidden ring-1 ring-inset ring-emerald-500/20 shadow-[0_0_30px_-10px_rgba(16,185,129,0.15)]">
             <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-400 to-emerald-500/0" />
            <div className="flex items-center gap-2 text-emerald-400 mb-3 text-sm font-semibold uppercase tracking-wider">
              <Target className="w-4 h-4" />
              Recommended Action
            </div>
            <p className="text-emerald-50 font-medium text-lg lg:text-xl leading-relaxed">
              {issue.suggestedAction}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Button className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20">
                Create Jira Ticket
              </Button>
              <Button variant="ghost" className="hover:bg-emerald-500/10 hover:text-emerald-400">
                Ignore
              </Button>
            </div>
          </div>

        </div>

        {/* KEY INFO SIDEBAR */}
        <div className="col-span-1 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Live Metrics</h3>
            
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <Activity className="w-4 h-4 text-slate-500" />
                  <span className="text-sm">Reports</span>
                </div>
                <span className="font-mono text-white text-lg font-medium">{issue.metrics.totalReports}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <Users className="w-4 h-4 text-slate-500" />
                  <span className="text-sm">Impact</span>
                </div>
                <span className="font-mono text-rose-400 font-medium">{issue.metrics.affectedUsers}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <TrendingUp className="w-4 h-4 text-slate-500" />
                  <span className="text-sm">Velocity</span>
                </div>
                <span className="font-mono text-rose-400 font-medium inline-flex items-center gap-1">
                  {issue.metrics.trend}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <BarChart4 className="w-4 h-4 text-slate-500" />
                  <span className="text-sm">Sentiment</span>
                </div>
                <Badge variant="negative">Negative</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RAW FEEDBACK STREAM */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">
            Raw Evidence Log
          </h2>
          <Button variant="ghost" className="text-xs text-indigo-400 py-1.5 px-3">
            Load More Threads
          </Button>
        </div>
        
        <div className="space-y-4">
          {issue.sampleFeedback.map((feedback, i) => (
            <FeedbackCard key={i} {...feedback} />
          ))}
        </div>
      </div>
    </div>
  );
}
