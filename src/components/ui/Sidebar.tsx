"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  ScanLine, 
  Truck, 
  BarChart3, 
  MessageSquare, 
  User, 
  ShieldCheck, 
  Settings, 
  LogOut,
  Bell,
  Info,
  CheckCircle
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useAppStore } from "@/context/AppContext";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { notifications, markNotificationsRead } = useAppStore();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const localData = localStorage.getItem('greenloop-user');
    if (localData) {
      try {
        setCurrentUser(JSON.parse(localData));
      } catch (e) {
        router.push("/");
      }
    } else {
      router.push("/");
    }
  }, [pathname, router]);

  const handleLogout = () => {
    document.cookie = "greenloop-user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    localStorage.removeItem('greenloop-user');
    router.push("/");
  };

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Marketplace", href: "/marketplace", icon: ShoppingCart },
    { name: "AI Scanner", href: "/scan", icon: ScanLine },
    { name: "Pickups", href: "/pickup", icon: Truck },
    { name: "Analytics & Reports", href: "/analytics", icon: BarChart3 },
    { name: "AI Eco Chat", href: "/chat", icon: MessageSquare },
    { name: "Profile & Rewards", href: "/profile", icon: User },
    { name: "Admin Panel", href: "/admin", icon: ShieldCheck },
    { name: "About Us", href: "/about", icon: Info },
  ];

  return (
    <>
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0a0a0a] border-r border-neutral-900 h-screen fixed left-0 top-0 z-30">
        {/* Logo */}
        <div className="p-6 border-b border-neutral-900 flex items-center gap-2">
          <Image src="/greenloop-logo.webp" alt="" width={538} height={469} className="h-7 w-8 object-contain shrink-0" />
          <span className="text-xl font-bold tracking-tight text-white">GreenLoop</span>
        </div>

        {/* User Card */}
        <div className="p-4 border-b border-neutral-900 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/30 overflow-hidden flex items-center justify-center">
            <User className="w-5 h-5 text-green-500" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">{currentUser?.name || "Green Leaf"}</p>
            <p className="text-xs text-neutral-500 truncate">{currentUser?.role || "Household"}</p>
          </div>
        </div>

        {/* Menu Links */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive 
                    ? "bg-green-600/10 border border-green-500/25 text-green-400" 
                    : "border border-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/50"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-neutral-900 space-y-2">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 border border-transparent text-red-400 hover:bg-red-950/20 rounded-xl text-sm font-semibold transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Top Header Bar for Desktop */}
      <header className="hidden md:flex items-center justify-between h-16 border-b border-neutral-900 bg-[#050505]/80 backdrop-blur-md fixed top-0 right-0 left-64 z-20 px-8">
        <div>
          <span className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">Marketplace Platform</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative" ref={notifRef}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative text-neutral-400 hover:text-white transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-[#050505] animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute top-10 right-0 w-80 bg-[#0c0c0c] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/50">
                  <h3 className="text-sm font-bold text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markNotificationsRead}
                      className="text-[10px] text-green-500 hover:text-green-400 font-bold flex items-center gap-1"
                    >
                      <CheckCircle className="w-3 h-3" /> Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-neutral-500">
                      No new notifications
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      {notifications.map((notif) => (
                        <div key={notif.id} className={`p-4 border-b border-neutral-800/50 last:border-0 ${notif.read ? 'opacity-60' : 'bg-green-500/5'}`}>
                          <div className="flex justify-between items-start mb-1">
                            <h4 className={`text-xs font-bold ${notif.read ? 'text-neutral-300' : 'text-white'}`}>{notif.title}</h4>
                            <span className="text-[9px] text-neutral-500">{new Date(notif.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          </div>
                          <p className="text-[11px] text-neutral-400 leading-relaxed">{notif.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="h-4 w-px bg-neutral-900"></div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-neutral-400">{currentUser?.name || "Green Leaf"}</span>
            <div className="w-8 h-8 rounded-full border border-green-500/20 bg-green-500/10 flex items-center justify-center overflow-hidden">
              <User className="w-4 h-4 text-green-500" />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Top Header */}
      <header className="flex md:hidden items-center justify-between p-4 border-b border-neutral-900 bg-[#050505] sticky top-0 z-40 w-full">
        <div className="flex items-center gap-2">
          <Image src="/greenloop-logo.webp" alt="" width={538} height={469} className="h-6 w-7 object-contain shrink-0" />
          <span className="text-lg font-bold text-white tracking-tight">GreenLoop</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleLogout} className="text-xs font-bold text-red-400 hover:text-red-300">
            Exit
          </button>
          <div className="w-8 h-8 rounded-full border border-green-500/20 bg-green-500/10 flex items-center justify-center overflow-hidden">
            <User className="w-4 h-4 text-green-500" />
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="flex md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-neutral-900 py-3 px-2 z-40 justify-around text-neutral-500">
        {menuItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex flex-col items-center gap-1 text-[9px] font-semibold transition-colors ${
                isActive ? "text-green-500" : "hover:text-neutral-300"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name.split(" ")[0]}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
