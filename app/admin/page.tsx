"use client";

import React, { useState } from 'react';
import { Save, Calculator, Percent, TrendingUp } from 'lucide-react';

const CommissionManager = () => {
  // Mock Data - In production, this comes from your API
  const [services] = useState<Service[]>([
    { id: '1', name: 'Root Canal Therapy', basePrice: 500 },
    { id: '2', name: 'Teeth Whitening', basePrice: 200 },
    { id: '3', name: 'General Consultation', basePrice: 80 },
  ]);

  const [ranks, setRanks] = useState<RankConfig[]>([
    { rank: 'JUNIOR', percentage: 50 },
    { rank: 'SENIOR', percentage: 70 },
    { rank: 'PRINCIPAL', percentage: 80 },
  ]);

  const updateRankPercentage = (rankName: string, newPercent: number) => {
    setRanks(ranks.map(r => r.rank === rankName ? { ...r, percentage: newPercent } : r));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Commission Management</h1>
          <p className="text-slate-500">Define global payout tiers for all 30 branches.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Save size={18} />
          Save Global Changes
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Step 1: Set Rank Percentages */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-blue-600 font-semibold">
            <Percent size={20} />
            <h2>Rank Multipliers</h2>
          </div>
          <div className="space-y-4">
            {ranks.map((r) => (
              <div key={r.rank} className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">{r.rank}</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={r.percentage}
                    onChange={(e) => updateRankPercentage(r.rank, Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="min-w-[45px] text-right font-mono font-bold">{r.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: Live Payout Preview Table */}
        <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-600 font-semibold">
              <Calculator size={20} />
              <h2>Earnings Preview</h2>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded">Live Calculation</span>
          </div>
          
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-sm">
                <th className="p-4 font-semibold">Service Name</th>
                <th className="p-4 font-semibold">Base Price</th>
                {ranks.map(r => (
                  <th key={r.rank} className="p-4 font-semibold text-center">{r.rank}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-medium text-slate-800">{service.name}</td>
                  <td className="p-4 text-slate-600">${service.basePrice}</td>
                  {ranks.map(r => {
                    const payout = (service.basePrice * (r.percentage / 100)).toFixed(2);
                    return (
                      <td key={r.rank} className="p-4 text-center">
                        <span className="text-emerald-600 font-semibold">${payout}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CommissionManager;