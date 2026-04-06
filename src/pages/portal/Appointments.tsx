import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Phone, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import SEO from '../../components/SEO';
import ScheduleAppointmentModal from '../../components/ScheduleAppointmentModal';

export default function Appointments() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState([
    { id: 1, service: 'Routine Cleaning', date: 'Oct 12, 2026', time: '11:30 AM', doctor: 'Dr. Aluna Njeri', status: 'Confirmed' },
    { id: 2, service: 'Consultation', date: 'Sep 15, 2026', time: '02:00 PM', doctor: 'Dr. Samuel Otieno', status: 'Completed' },
  ]);

  const handleSchedule = (newApt: any) => {
    setAppointments(prev => [newApt, ...prev]);
  };

  return (
    <div className="space-y-8">
      <SEO title="My Appointments" description="Manage your upcoming and past dental appointments." />
      
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Appointments</h1>
          <p className="text-on-surface-variant">Manage your upcoming visits and history.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="primary-gradient text-white px-6 py-3 rounded-xl font-bold text-sm shadow-sm hover:opacity-90 transition-all flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          Schedule Visit
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm overflow-hidden">
        {/* Mobile View: Cards */}
        <div className="md:hidden divide-y divide-surface-container-high">
          {appointments.map((apt) => (
            <div key={apt.id} className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-emerald-900 text-lg">{apt.service}</p>
                  <p className="text-sm text-emerald-900/60">{apt.doctor}</p>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-900' : 'bg-surface-container-high text-on-surface-variant'
                )}>
                  {apt.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-on-surface">
                  <Calendar className="w-4 h-4 mr-2 text-primary" />
                  {apt.date}
                </div>
                <div className="flex items-center text-on-surface-variant">
                  <Clock className="w-3 h-3 mr-2" />
                  {apt.time}
                </div>
              </div>
              <button className="w-full py-3 border border-emerald-100 rounded-xl text-primary font-bold text-sm hover:bg-emerald-50 transition-all">
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-surface-container-high">
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Service</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Date & Time</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Doctor</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-on-surface">{apt.service}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-on-surface">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {apt.date}
                    </div>
                    <div className="flex items-center text-xs text-on-surface-variant mt-1">
                      <Clock className="w-3 h-3 mr-2" />
                      {apt.time}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-on-surface">{apt.doctor}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-900' : 'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary font-bold text-sm hover:underline">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ScheduleAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSchedule={handleSchedule}
      />
    </div>
  );
}
