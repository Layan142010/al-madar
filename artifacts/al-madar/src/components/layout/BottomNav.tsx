import { Link, useLocation } from "wouter";
import { Home, Wallet, Receipt, MessageCircle, MoreHorizontal } from "lucide-react";

export function BottomNav() {
  const [location] = useLocation();

  const tabs = [
    { id: "/home", label: "الرئيسية", icon: Home },
    { id: "/accounts", label: "حساباتي", icon: Wallet },
    { id: "/transactions", label: "عمليات", icon: Receipt },
    { id: "/advisor", label: "ليان", icon: MessageCircle },
    { id: "/more", label: "المزيد", icon: MoreHorizontal },
  ];

  return (
    <div className="absolute bottom-0 w-full bg-background/90 backdrop-blur-xl border-t border-border/50 px-6 py-4 flex items-center justify-between z-50 rounded-b-[2rem] premium-shadow">
      {tabs.map((tab) => {
        const isActive = location === tab.id || (tab.id === "/more" && location === "/about");
        const Icon = tab.icon;
        
        return (
          <Link key={tab.id} href={tab.id} className="flex flex-col items-center gap-1">
            <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-primary/20 text-primary indigo-glow' : 'text-muted-foreground hover:glass-card'}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
              {tab.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
