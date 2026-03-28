import { Smartphone, Mail, Globe, MessageCircleHeart, HelpCircle, AppWindow, Cpu } from "lucide-react";
import IntegrationCard from "../components/IntegrationCard";

export default function ConnectSources() {
  const sources = [
    {
      title: "Gmail Support",
      description: "Analyze customer complaints and support tickets arriving in your support inbox.",
      isConnected: true,
      icon: Mail,
    },
    {
      title: "App Store Reviews",
      description: "Monitor iOS user reviews and instantly catch crash reports or UI complaints.",
      isConnected: true,
      icon: Smartphone,
    },
    {
      title: "Play Store Reviews",
      description: "Track Android user feedback and monitor app stability issues reported in the wild.",
      isConnected: false,
      icon: AppWindow,
    },
    {
      title: "Social Media (Instagram)",
      description: "Parse mentions and direct messages for sentiment and feature requests.",
      isConnected: false,
      icon: MessageCircleHeart,
    },
    {
      title: "Zendesk Help Desk",
      description: "Ingest structured tickets and analyze resolution friction.",
      isConnected: false,
      icon: HelpCircle,
    },
    {
      title: "Custom Webhook",
      description: "Send raw JSON feedback from any internal system or custom form directly into the engine.",
      isConnected: false,
      icon: Globe,
    },
    {
      title: "API Ingestion",
      description: "Direct REST API connection for enterprise scale analytics and intelligence routing.",
      isConnected: false,
      icon: Cpu,
    }
  ];

  return (
    <div className="pb-16 max-w-5xl mx-auto">
      <div className="mb-10 pt-4">
        <h1 className="text-3xl font-bold text-white mb-3">Data Sources</h1>
        <p className="text-slate-400 max-w-2xl text-lg">
          Connect your feedback pipelines. The AI engine automatically parses, categorizes, and bubbles up critical issues globally.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sources.map((source, i) => (
          <IntegrationCard key={i} {...source} />
        ))}
      </div>
    </div>
  );
}
