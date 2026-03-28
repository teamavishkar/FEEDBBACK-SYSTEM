import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Cable, Settings, LogOut, Activity } from "lucide-react";
import { cn } from "../lib/utils";

const NAV_ITEMS = [
  { name: "Control Room", icon: LayoutDashboard, path: "/" },
  { name: "Data Sources", icon: Cable, path: "/sources" },
];

export default function SidebarNavigation() {
  const location = useLocation();

  return (
    <aside className="w-20 lg:w-64 border-r border-slate-800 bg-slate-950/50 flex flex-col justify-between p-4 hidden md:flex">
      <div>
        <div className="flex items-center gap-3 px-2 mb-10 text-indigo-400">
          <Activity className="w-8 h-8 lg:w-6 lg:h-6" />
          <span className="font-bold text-lg hidden lg:block tracking-tight text-white">Orbit<span className="text-indigo-500">Lens</span></span>
        </div>

        <div className="space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-xl lg:px-4 lg:py-2.5 transition-all duration-200 group",
                  isActive
                    ? "bg-indigo-500/10 text-indigo-400 font-medium"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                )}
              >
                <item.icon className={cn("w-6 h-6 lg:w-5 lg:h-5", isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-slate-100")} />
                <span className="hidden lg:block">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <button className="flex w-full items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-xl lg:px-4 lg:py-2.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-all">
          <Settings className="w-6 h-6 lg:w-5 lg:h-5" />
          <span className="hidden lg:block text-left">Settings</span>
        </button>
        <Link to="/login" className="flex w-full items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-xl lg:px-4 lg:py-2.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all group">
          <LogOut className="w-6 h-6 lg:w-5 lg:h-5" />
          <span className="hidden lg:block group-hover:text-rose-400 text-left">Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}
