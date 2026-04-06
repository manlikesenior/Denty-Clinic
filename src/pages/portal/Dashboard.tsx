import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  FileText, 
  CreditCard, 
  ArrowUpRight, 
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
import SEO from '../../components/SEO';
import ScheduleAppointmentModal from '../../components/ScheduleAppointmentModal';

export default function Dashboard() {
  const { user } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    { name: 'Next Appointment', value: 'Oct 12, 2026', icon: Calendar, color: 'bg-emerald-100 text-emerald-900' },
    { name: 'Treatment History', value: '4 Records', icon: FileText, color: 'bg-blue-100 text-blue-900' },
    { name: 'Outstanding Balance', value: 'Ksh 0.00', icon: CreditCard, color: 'bg-purple-100 text-purple-900' },
  ];

  const upcomingAppointments = [
    { 
      id: 1, 
      service: 'Routine Cleaning', 
      date: 'Oct 12, 2026', 
      time: '11:30 AM', 
      doctor: 'Dr. Aluna Njeri',
      status: 'Confirmed'
    }
  ];

  const recentActivity = [
    { id: 1, type: 'Payment', description: 'Payment for Root Canal treatment received', date: '2 days ago', status: 'success' },
    { id: 2, type: 'Record', description: 'New diagnostic report uploaded by Dr. Samuel', date: '5 days ago', status: 'info' },
    { id: 3, type: 'Appointment', description: 'Consultation completed successfully', date: '1 week ago', status: 'success' },
  ];

  return (
    <div className="space-y-8">
      <SEO 
        title="Patient Dashboard" 
        description="Manage your dental health records, appointments, and billing in one secure place."
      />
      
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">
            Hello, {user?.firstName || 'Patient'}
          </h1>
          <p className="text-on-surface-variant">Here's what's happening with your dental health.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="primary-gradient text-white px-6 py-3 rounded-xl font-bold text-sm shadow-sm hover:opacity-90 transition-all flex items-center gap-2 w-fit"
        >
          Book New Appointment
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <motion.div 
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl border border-surface-container-high shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant" />
            </div>
            <p className="text-sm font-medium text-on-surface-variant">{stat.name}</p>
            <p className="text-2xl font-bold text-on-surface mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-on-surface">Upcoming Appointments</h2>
            <button className="text-primary font-bold text-sm hover:underline">View All</button>
          </div>
          
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="bg-white p-6 rounded-2xl border border-surface-container-high shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-primary">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-on-surface">{apt.service}</h3>
                      <p className="text-sm text-on-surface-variant">{apt.doctor}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center text-sm text-on-surface-variant">
                      <Clock className="w-4 h-4 mr-2" />
                      {apt.date} at {apt.time}
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full">
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-2xl p-12 text-center border-2 border-dashed border-surface-container-high">
              <Calendar className="w-12 h-12 text-on-surface-variant mx-auto mb-4 opacity-20" />
              <p className="text-on-surface-variant font-medium">No upcoming appointments scheduled.</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="mt-4 text-primary font-bold hover:underline"
              >
                Schedule your next visit
              </button>
            </div>
          )}

          {/* Health Records Preview */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-on-surface">Recent Records</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'X-Ray Scan - Lower Jaw', date: 'Oct 02, 2026', size: '2.4 MB' },
                { name: 'Treatment Plan - Restorative', date: 'Sep 28, 2026', size: '1.1 MB' }
              ].map((record) => (
                <div key={record.name} className="bg-white p-4 rounded-xl border border-surface-container-high shadow-sm flex items-center justify-between group cursor-pointer hover:border-primary transition-all">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant group-hover:bg-primary group-hover:text-white transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-on-surface truncate">{record.name}</p>
                      <p className="text-xs text-on-surface-variant">{record.date} • {record.size}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-primary" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Sidebar */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-on-surface">Recent Activity</h2>
          <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm overflow-hidden">
            <div className="divide-y divide-surface-container-high">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 flex space-x-4">
                  <div className="mt-1">
                    {activity.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-blue-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-on-surface leading-snug">
                      {activity.description}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full p-4 text-sm font-bold text-primary hover:bg-surface-container-low transition-colors text-center">
              View Full History
            </button>
          </div>

          {/* Quick Tips Card */}
          <div className="bg-emerald-950 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl"></div>
            <h3 className="font-bold text-lg mb-2 relative z-10">Care Tip</h3>
            <p className="text-sm text-emerald-100/80 leading-relaxed relative z-10">
              Remember to floss daily and use a soft-bristled toothbrush to maintain your recent whitening results.
            </p>
          </div>
        </div>
      </div>

      <ScheduleAppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSchedule={() => {}} // Dashboard doesn't need to update local list for now
      />
    </div>
  );
}
