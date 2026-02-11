"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, MapPin, Users, Stethoscope, 
  CreditCard, LogOut, ChevronDown, Building2 
} from 'lucide-react';
import { useEffect, useState } from 'react';

type UserRole = 'SUPER_ADMIN' | 'BRANCH_MANAGER' | 'DENTIST';

interface MenuItem {
  name: string;
  icon: any;
  href: string;
  role: UserRole;
}

const menuItems: MenuItem[] = [
  { name: 'HQ Overview', icon: LayoutDashboard, href: '/admin', role: 'SUPER_ADMIN' },
  { name: 'Branches', icon: MapPin, href: '/admin/branch', role: 'SUPER_ADMIN' },
  { name: 'Services & Rates', icon: CreditCard, href: '/admin/commissions', role: 'SUPER_ADMIN' },
  { name: 'Appointments', icon: Users, href: '/branch/bookings', role: 'BRANCH_MANAGER' },
  { name: 'My Schedule', icon: Stethoscope, href: '/dentist/schedule', role: 'DENTIST' },
];

const branches = ["Branch - Kuala Lumpur", "Branch - Penang", "Branch - Johor Bahru", "Branch - Melaka"];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [selectedBranch, setSelectedBranch] = useState(branches[0]);

  // --- NEW SYNC LOGIC ---
  useEffect(() => {
    const syncRole = () => {
      const role = localStorage.getItem('userRole') as UserRole;
      setUserRole(role);
    };

    // Initial load
    syncRole();

    // Listen for custom "auth-change" event
    window.addEventListener('auth-change', syncRole);
    // Listen for storage changes (if logged in via another tab)
    window.addEventListener('storage', syncRole);

    return () => {
      window.removeEventListener('auth-change', syncRole);
      window.removeEventListener('storage', syncRole);
    };
  }, []);
  // ----------------------

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    // Dispatch event so the sidebar updates its own state immediately
    window.dispatchEvent(new Event('auth-change'));
    router.push('/login');
  };

  return (
    <div className="w-64 h-screen bg-slate-950 text-slate-400 flex flex-col fixed left-0 top-0 border-r border-slate-800 shadow-2xl">
      {/* ... (Keep your existing Brand Identity Section) ... */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
            D
          </div>
          <div>
            <h1 className="text-white font-bold leading-none">DENTAL-OS</h1>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest italic">Management</span>
          </div>
        </div>

        {(userRole === 'SUPER_ADMIN' || userRole === 'BRANCH_MANAGER') && (
          <div className="relative group">
            <button className="w-full flex items-center justify-between gap-2 bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-xs text-slate-300 hover:border-slate-700 transition-all">
              <div className="flex items-center gap-2 truncate">
                <Building2 size={14} className="text-blue-500" />
                <span className="truncate">{selectedBranch}</span>
              </div>
              <ChevronDown size={14} />
            </button>
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
        <p className="px-3 text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2">Main Menu</p>
        {menuItems.map((item) => {
          if (userRole !== 'SUPER_ADMIN' && item.role !== userRole) return null;

          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                  : 'hover:bg-slate-900 hover:text-slate-200 border border-transparent'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-blue-400' : 'group-hover:text-blue-400'} />
              <span className="text-sm font-medium">{item.name}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />}
            </Link>
          );
        })}
      </nav>

      {/* Profile & Logout Section */}
      {userRole && ( // Only show if user is logged in
        <div className="p-4 mt-auto">
          <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-3 mb-2">
             <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 border border-slate-600">
                  {userRole?.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-200 truncate max-w-[120px]">
                    {userRole === 'SUPER_ADMIN' ? 'HQ Admin' : userRole === 'DENTIST' ? 'Dr. Sarah' : 'Manager'}
                  </span>
                  <span className="text-[10px] text-slate-500">{userRole}</span>
                </div>
             </div>
             
             <button 
                onClick={handleLogout} 
                className="flex items-center gap-2 px-3 py-2 w-full text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all text-xs font-bold group"
              >
                <LogOut size={14} className="group-hover:translate-x-0.5 transition-transform" />
                Sign Out
              </button>
          </div>
        </div>
      )}
    </div>
  );
}