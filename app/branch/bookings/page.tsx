"use client";

import React, { useState, useEffect } from 'react';
import { 
  UserPlus, Calendar, Search, UserCheck, AlertCircle, Loader2 
} from 'lucide-react';

// 1. Interfaces moved to the top for clarity
interface Booking {
  id: string;
  patientName: string;
  service: string;
  dentistId: string | null;
  status: 'UNASSIGNED' | 'ASSIGNED';
}

interface Dentist {
  id: string;
  name: string;
  rank: string;
}

export default function BranchManagerPage() {
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 2. Fetch Data with Error State
  useEffect(() => {
    async function loadData() {
      try {
        setError(null);
        const data = await fetchBranches();
        
        // IMPORTANT: If your API returns Branches but you need Bookings,
        // you would usually filter or fetch from a different endpoint.
        // For now, we assume the API is returning compatible data.
        setBookings(data); 
      } catch (err) {
        setError("Unable to connect to the clinic database. Please check if the backend is running.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // 3. Mock Dentists (In the future, fetch these from /api/users?role=DENTIST)
  const dentists: Dentist[] = [
    { id: 'd1', name: 'Dr. Ahmad', rank: 'Senior' },
    { id: 'd2', name: 'Dr. Lim', rank: 'Junior' },
    { id: 'd3', name: 'Dr. Susan', rank: 'Principal' },
  ];

  const assignDentist = (bookingId: string, dentistId: string) => {
    setBookings(prev => prev.map(b => 
      b.id === bookingId ? { ...b, dentistId, status: 'ASSIGNED' } : b
    ));
    // TODO: Add an API call here: await updateBooking(bookingId, { dentistId })
  };

  // 4. Improved Loading State with Spinner
  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500 gap-3">
      <Loader2 className="animate-spin text-blue-600" size={32} />
      <p className="font-medium">Syncing Branch Data...</p>
    </div>
  );

  // 5. Error State UI
  if (error) return (
    <div className="p-8">
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3">
        <AlertCircle size={20} />
        <p>{error}</p>
      </div>
    </div>
  );

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Branch Operations</h1>
          <p className="text-slate-500">Managing {bookings.length} active sessions today.</p>
        </div>
        <button 
          onClick={() => setShowPatientModal(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition shadow-sm active:scale-95"
        >
          <UserPlus size={20} />
          Create Patient Account
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
            <Calendar size={20} className="text-blue-600" />
            <h2>Pending Assignments</h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            {bookings.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                <p>No pending bookings found for this branch.</p>
              </div>
            ) : (
              <table className="w-full text-left">
                {/* ... existing table code ... */}
              </table>
            )}
          </div>
        </div>

        {/* Right Sidebar logic remains same... */}
      </div>

      {/* Modal logic remains same... */}
    </div>
  );
}