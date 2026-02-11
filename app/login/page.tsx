"use client";

import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (role: string) => {
    // 1. Save the role
    localStorage.setItem('userRole', role);
  
    // 2. Dispatch the custom event to notify the Sidebar
    window.dispatchEvent(new Event('auth-change'));
  
    // 3. Redirect
    if (role === 'SUPER_ADMIN') router.push('/admin');
    else if (role === 'BRANCH_MANAGER') router.push('/branch/bookings');
    else router.push('/dentist/schedule');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100">
      <div className="p-8 bg-white shadow-xl rounded-2xl w-96 text-center">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">Dental-OS Login</h1>
        <p className="text-sm text-slate-500 mb-8">Select a role to enter (Simulation Mode)</p>
        
        <div className="space-y-4">
          <button 
            onClick={() => handleLogin('SUPER_ADMIN')}
            className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Login as Super Admin (HQ)
          </button>
          <button 
            onClick={() => handleLogin('BRANCH_MANAGER')}
            className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
          >
            Login as Branch Manager
          </button>
          <button 
            onClick={() => handleLogin('DENTIST')}
            className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Login as Dentist
          </button>
        </div>
      </div>
    </div>
  );
}