import { useState } from "react";
import { Plus, Filter, Navigation } from "lucide-react";
import AlertCard from "../components/AlertCard";
import IssueCard from "../components/IssueCard";
import Button from "../components/Button";
import Modal from "../components/Modal";
import Badge from "../components/Badge";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock critical alerts
  const alerts = [
    {
      id: "auth-payment-failure",
      title: "Elevated Payment Failures on iOS 17 in the US Region",
      impactPercent: 8,
      trend: "up",
      isCritical: true,
    },
    {
      id: "slow-loading-dash",
      title: "Dashboard API experiencing P99 latency spikes > 3s",
      impactPercent: 12,
      trend: "down",
      isCritical: false,
    }
  ];

  // Mock grouped issues
  const issues = [
    {
      id: "cart-checkout-crash",
      title: "App crashes when attempting to add promo code during final checkout step",
      reportCount: 142,
      sentiment: "negative",
      trend: "up",
      category: "Bug",
      timeAgo: "2h ago"
    },
    {
      id: "dark-mode-request",
      title: "Users requesting true black dark mode for OLED screens",
      reportCount: 89,
      sentiment: "neutral",
      trend: "up",
      category: "Feature",
      timeAgo: "5h ago"
    },
    {
      id: "onboarding-confusing",
      title: "Friction during step 2 of the workspace invites process",
      reportCount: 45,
      sentiment: "negative",
      trend: "down",
      category: "Delivery",
      timeAgo: "1d ago"
    },
    {
      id: "billing-receipts",
      title: "Unable to find downloadable PDF receipts for previous months",
      reportCount: 38,
      sentiment: "negative",
      trend: "up",
      category: "Support",
      timeAgo: "1d ago"
    }
  ];

  return (
    <div className="pb-24 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 pt-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">System Intel</h1>
          <p className="text-slate-400">Real-time health of your product based on user sentiment.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="hidden sm:flex">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-900/50 px-3 py-2 rounded-lg border border-slate-800">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Listening globally
          </div>
        </div>
      </div>

      {/* ALERTS SECTION */}
      <div className="mb-12">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          Critical Radar
        </h2>
        <div className="flex flex-col gap-4">
          {alerts.map(alert => (
            <AlertCard key={alert.id} {...alert} />
          ))}
        </div>
      </div>

      {/* ISSUES SECTION */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            Emerging Patterns
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {issues.map(issue => (
            <IssueCard key={issue.id} {...issue} />
          ))}
        </div>
      </div>

      {/* FLOATING ACTION BUTTON */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_25px_-5px_rgba(79,70,229,0.7)] group z-40"
      >
        <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* ADD FEEDBACK MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Ingest Feedback"
      >
        <div className="space-y-4">
          <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg p-3 text-sm flex gap-3 mb-2">
            <Navigation className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p>Paste raw feedback or telemetry data here. Our AI will automatically categorize and bucket it into the right issue stream.</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-300">Raw Source Material</label>
            <textarea
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-colors h-32 resize-none"
              placeholder="e.g. 'The app keeps crashing when I try to save my profile picture since the new update!'"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300">Origin</label>
              <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-colors appearance-none">
                <option>Manual Entry</option>
                <option>Intercom</option>
                <option>Twitter</option>
                <option>App Store</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-300">User Sentiment</label>
              <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-colors appearance-none">
                <option>Auto-detect (AI)</option>
                <option>Positive</option>
                <option>Neutral</option>
                <option>Negative</option>
              </select>
            </div>
          </div>

          <div className="pt-2">
            <Button className="w-full group">
              <span className="relative z-10">Process & Digest</span>
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
