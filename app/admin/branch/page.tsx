"use client";

import React, { useState } from 'react';
import { UserPlus, CheckCircle2, Clock } from 'lucide-react';

export default function BranchBookings() {
  const [bookings] = useState([
    { id: 'BK-101', patient: 'John Doe', service: 'Deep Cleaning', status: 'Pending', dentist: 'Unassigned' },
    { id: 'BK-102', patient: 'Jane Smith', service: 'Wisdom Tooth Extraction', status: 'Assigned', dentist: 'Dr. Sarah (Senior)' },
  ]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Branch Bookings</h1>
          <p className="text-slate-500">Manage and assign sessions for Branch #12</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2">
          <UserPlus size={18} />
          New Patient
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Patient / ID</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Service</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Assigned Dentist</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bookings.map((bk) => (
              <tr key={bk.id} className="hover:bg-slate-50 transition">
                <td className="p-4">
                  <div className="font-medium text-slate-900">{bk.patient}</div>
                  <div className="text-xs text-slate-500">{bk.id}</div>
                </td>
                <td className="p-4 text-slate-700">{bk.service}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    bk.status === 'Assigned' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {bk.status === 'Assigned' ? <CheckCircle2 size={12}/> : <Clock size={12}/>}
                    {bk.status}
                  </span>
                </td>
                <td className="p-4 italic text-slate-500">{bk.dentist}</td>
                <td className="p-4 text-right">
                  <button className="text-blue-600 font-semibold text-sm hover:underline">
                    Assign Dentist
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}