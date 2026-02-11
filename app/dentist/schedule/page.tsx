"use client";

import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, DollarSign, User, CheckCircle } from 'lucide-react';

interface Appointment {
  id: string;
  time: string;
  patientName: string;
  service: string;
  payout: number;
  status: 'UPCOMING' | 'COMPLETED';
}

export default function DentistSchedule() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [rank, setRank] = useState<string>('Senior'); // Mocking rank from context/storage

  useEffect(() => {
    // Mock data for a single day
    const mockData: Appointment[] = [
      { id: '1', time: '09:00 AM', patientName: 'Alice Wong', service: 'Root Canal', payout: 350.00, status: 'COMPLETED' },
      { id: '2', time: '11:30 AM', patientName: 'Bob Lim', service: 'Teeth Whitening', payout: 140.00, status: 'UPCOMING' },
      { id: '3', time: '02:00 PM', patientName: 'Charlie Tan', service: 'Consultation', payout: 56.00, status: 'UPCOMING' },
    ];
    setAppointments(mockData);
  }, []);

  // Calculate total earnings for the day
  const totalDailyEarnings = appointments.reduce((acc, curr) => acc + curr.payout, 0);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header with Stats */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="text-blue-600" />
            My Schedule
          </h1>
          <p className="text-slate-500">View your assigned sessions and calculated earnings.</p>
        </div>
        
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-4">
          <div className="bg-emerald-500 p-2 rounded-lg text-white">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider">Today's Earnings</p>
            <p className="text-2xl font-mono font-bold text-emerald-900">${totalDailyEarnings.toFixed(2)}</p>
          </div>
        </div>
      </header>

      {/* Appointment Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Clock size={18} className="text-slate-400" />
            Agenda — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </h2>
        </div>

        <div className="divide-y divide-slate-100">
          {appointments.map((apt) => (
            <div key={apt.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between hover:bg-slate-50 transition-colors group">
              <div className="flex items-start gap-6">
                <div className="text-lg font-mono font-bold text-slate-400 group-hover:text-blue-600 transition-colors pt-1">
                  {apt.time}
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-lg">{apt.patientName}</span>
                    {apt.status === 'COMPLETED' && (
                      <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                        Done
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Stethoscope size={14} /> {apt.service}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={14} /> ID: {apt.id}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-0 flex items-center gap-6">
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-medium">Your Cut ({rank})</p>
                  <p className="text-lg font-bold text-slate-800">${apt.payout.toFixed(2)}</p>
                </div>
                <button 
                  className={`p-2 rounded-full transition-all ${
                    apt.status === 'COMPLETED' 
                    ? 'text-emerald-500 bg-emerald-50' 
                    : 'text-slate-300 hover:text-emerald-500 hover:bg-emerald-50 border border-slate-100'
                  }`}
                  title={apt.status === 'COMPLETED' ? "Session Finished" : "Mark as Finished"}
                >
                  <CheckCircle size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Simple internal icon for this demo
function Stethoscope({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}