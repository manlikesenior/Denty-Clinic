import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Shield, Bell, ChevronRight, Save } from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
import SEO from '../../components/SEO';

export default function Profile() {
  const { user } = useUser();

  return (
    <div className="space-y-8">
      <SEO title="My Profile" description="Manage your personal information and account settings." />
      
      <header>
        <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Profile Settings</h1>
        <p className="text-on-surface-variant">Manage your personal information and preferences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm p-8 text-center">
            <div className="w-24 h-24 rounded-full bg-emerald-100 mx-auto mb-4 overflow-hidden border-4 border-white shadow-sm">
              <img src={user?.imageUrl} alt={user?.fullName || 'Patient'} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-xl font-bold text-on-surface">{user?.fullName || 'Patient'}</h2>
            <p className="text-sm text-on-surface-variant">{user?.primaryEmailAddress?.emailAddress}</p>
            <button className="mt-6 w-full py-3 border border-surface-container-high rounded-xl text-sm font-bold text-on-surface hover:bg-surface-container-low transition-all">
              Change Photo
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm overflow-hidden">
            <div className="p-4 border-b border-surface-container-high bg-surface-container-low">
              <h3 className="font-bold text-sm text-on-surface">Account Security</h3>
            </div>
            <div className="divide-y divide-surface-container-high">
              {[
                { name: 'Password', icon: Shield, action: 'Change' },
                { name: 'Notifications', icon: Bell, action: 'Manage' },
              ].map((item) => (
                <button key={item.name} className="w-full p-4 flex items-center justify-between hover:bg-surface-container-lowest transition-colors">
                  <div className="flex items-center space-x-3">
                    <item.icon className="w-5 h-5 text-on-surface-variant" />
                    <span className="text-sm font-medium text-on-surface">{item.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm p-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant ml-1">First Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                    <input 
                      type="text" 
                      defaultValue={user?.firstName || ''} 
                      className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant ml-1">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                    <input 
                      type="text" 
                      defaultValue={user?.lastName || ''} 
                      className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                    <input 
                      type="email" 
                      defaultValue={user?.primaryEmailAddress?.emailAddress || ''} 
                      disabled 
                      className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-3 text-sm opacity-60 cursor-not-allowed"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                    <input 
                      type="tel" 
                      placeholder="+254 700 000 000" 
                      className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-on-surface-variant ml-1">Residential Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                    <input 
                      type="text" 
                      placeholder="Street, City, Nairobi" 
                      className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 flex justify-end">
                <button className="primary-gradient text-white px-10 py-4 rounded-xl font-bold text-sm shadow-sm hover:opacity-90 transition-all flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
