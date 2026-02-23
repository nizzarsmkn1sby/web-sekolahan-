"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  FileCheck, 
  CreditCard, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ShieldCheck,
  Building2,
  Bell,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    
    if (!storedUser || !token) {
      router.push("/login");
      return;
    }
    
    const u = JSON.parse(storedUser);
    const role = u.roles[0]?.name;
    
    // Simple protection: if student tries to access admin
    if (role === "student") {
      router.push("/dashboard");
      return;
    }
    
    setUser(u);

    // Close sidebar by default on mobile
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [router]);

  const navigation = [
    { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Data Siswa", href: "/admin/students", icon: Users },
    { name: "Verifikasi Berkas", href: "/admin/verification", icon: FileCheck },
    { name: "Keuangan", href: "/admin/finance", icon: CreditCard },
    { name: "Pengaturan Sekolah", href: "/admin/settings", icon: Settings },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-black flex">
      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Admin Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-[#0F172A] text-slate-300 transition-transform duration-300 lg:static lg:translate-x-0 overflow-y-auto",
          !isSidebarOpen && "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-8 border-b border-slate-800">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <ShieldCheck size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-none">
                  ADMIN <span className="text-indigo-400">PPDB</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest font-black text-slate-500 mt-1">Sistem Terpusat</span>
              </div>
            </Link>
          </div>

          <nav className="flex-1 p-6 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all",
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                      : "hover:bg-slate-800 hover:text-white"
                  )}
                >
                  <item.icon size={20} className={cn(isActive ? "text-white" : "text-slate-400")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="p-6 border-t border-slate-800">
            <div className="bg-slate-800/50 p-4 rounded-2xl mb-4 border border-slate-700">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-400">
                   <Users size={16} />
                 </div>
                 <div className="flex flex-col overflow-hidden">
                   <span className="text-xs font-bold text-white truncate">{user.name}</span>
                   <span className="text-[10px] text-slate-500 uppercase font-black">{user.roles[0]?.name}</span>
                 </div>
               </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-sm font-bold text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
            >
              <LogOut size={20} />
              Log Out
            </button>
          </div>
        </div>
      </aside>

      {/* Admin Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between dark:bg-zinc-900 dark:border-zinc-800">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-slate-500 lg:hidden"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="relative hidden md:block">
             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <input type="text" placeholder="Cari data pendaftar..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-80 dark:bg-zinc-800" />
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <button className="p-2.5 text-slate-400 hover:text-slate-600 relative">
               <Bell size={20} />
               <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2" />
            <div className="flex items-center gap-3">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{user.roles[0]?.name}</p>
               </div>
               <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 font-bold dark:bg-indigo-900/30">
                 {user.name.charAt(0)}
               </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
