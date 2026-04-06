import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, MapPin, Phone, MessageSquare, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import SEO from '../components/SEO';

export default function Booking() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <SEO 
        title="Book an Appointment" 
        description="Reserve your consultation at our Westlands, Nairobi clinic. Easy online booking for all dental services."
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Content: Form */}
        <div className="lg:col-span-8 space-y-12">
          <header className="max-w-2xl">
            <h1 className="text-5xl font-headline font-bold text-primary tracking-tight leading-tight">
              Reserve Your <br /><span className="text-secondary">Consultation</span>
            </h1>
            <p className="mt-4 text-on-surface-variant text-lg leading-relaxed">
              Experience dental care redefined in Nairobi's most serene botanical sanctuary. Select your preferred service and time below.
            </p>
          </header>
          
          <div className="bg-surface-container-low rounded-xl p-8 lg:p-12">
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              {/* Step 1: Service Selection */}
              <section>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-emerald-100 text-emerald-900 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
                  <h3 className="font-bold text-xl">Select Service</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { id: 'gen', title: 'General Consultation', time: '30 - 45 Minutes', color: 'bg-emerald-100', text: 'text-emerald-900' },
                    { id: 'cos', title: 'Cosmetic Dentistry', time: '60 - 90 Minutes', color: 'bg-emerald-50', text: 'text-emerald-700' },
                    { id: 'emg', title: 'Emergency Care', time: 'Priority Access', color: 'bg-red-50', text: 'text-red-700' },
                    { id: 'cln', title: 'Routine Cleaning', time: '45 Minutes', color: 'bg-gray-100', text: 'text-gray-700' }
                  ].map((service) => (
                    <label key={service.id} className="relative cursor-pointer group">
                      <input type="radio" name="service" className="peer sr-only" defaultChecked={service.id === 'gen'} />
                      <div className="p-4 rounded-xl bg-white border-2 border-transparent peer-checked:border-primary transition-all group-hover:bg-emerald-50/30">
                        <div className="flex items-center space-x-4">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", service.color, service.text)}>
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-on-surface">{service.title}</div>
                            <div className="text-xs text-on-surface-variant">{service.time}</div>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </section>

              {/* Step 2: Date & Time */}
              <section>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-emerald-100 text-emerald-900 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
                  <h3 className="font-bold text-xl">Date & Time</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Select Date</label>
                    <div className="relative bg-white rounded-xl p-4 flex items-center border border-emerald-900/5">
                      <Calendar className="mr-3 text-primary w-5 h-5" />
                      <input type="date" className="bg-transparent border-none w-full text-on-surface focus:ring-0" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Select Time</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['09:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '04:45 PM'].map((time) => (
                        <button 
                          key={time}
                          type="button"
                          className={cn(
                            "py-2 text-sm rounded-lg border-2 transition-all",
                            time === '11:30 AM' 
                              ? "bg-white border-primary text-primary font-bold" 
                              : "bg-white border-transparent hover:border-primary"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 3: Patient Details */}
              <section>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-emerald-100 text-emerald-900 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">3</span>
                  <h3 className="font-bold text-xl">Patient Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Full Name</label>
                    <input type="text" className="w-full bg-white rounded-xl p-4 border border-emerald-900/5 focus:border-primary transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Email Address</label>
                    <input type="email" className="w-full bg-white rounded-xl p-4 border border-emerald-900/5 focus:border-primary transition-colors" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Phone Number</label>
                    <input type="tel" className="w-full bg-white rounded-xl p-4 border border-emerald-900/5 focus:border-primary transition-colors" placeholder="+254 700 000 000" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Preferred Specialist (Optional)</label>
                    <select className="w-full bg-white rounded-xl p-4 border border-emerald-900/5 focus:border-primary transition-colors appearance-none">
                      <option>Any Available Doctor</option>
                      <option>Dr. Elena Njeri</option>
                      <option>Dr. Marcus Otieno</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-semibold text-on-surface-variant ml-1">Message or Specific Concerns</label>
                    <textarea className="w-full bg-white rounded-xl p-4 border border-emerald-900/5 focus:border-primary transition-colors resize-none" placeholder="Briefly describe your dental concern..." rows={4}></textarea>
                  </div>
                </div>
              </section>

              <button className="w-full primary-gradient text-white py-5 rounded-xl font-headline font-bold text-lg shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98]">
                Confirm Appointment Request
              </button>
            </form>
          </div>
        </div>

        {/* Right Content: Sidebar */}
        <aside className="lg:col-span-4 space-y-8 sticky top-32">
          <div className="relative rounded-xl overflow-hidden aspect-[4/3] group">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg5OCJlf5A8sqehAFfO3IeZ_C6XFaQXwfsK-7wOe1Sl5DOAwEdOfDRQpHjStX-ySOr85MJhvHjusI8k-KhxhSm_TDFoFq8y7eYeZe46LydXjAg5iL_nxXz6kUqfUMYn2oLbsXB2RW_nvjWzOWk2LeCdRY2Z2UxsfEI4mmjPWNZZQNkIRVq94DOwYsW6DqoZuhTPqXfAzSjuYNzJ8nZ1m69yj7v7eDiop51u-N_AHyjwF17FPDzlVMCOaNZBEqN5WcQXJch6f6oVpE"
              alt="Facilities"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-headline font-bold text-xl">World-Class Facilities</p>
              <p className="text-sm opacity-90">Located in the heart of Nairobi</p>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-8 space-y-6">
            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center">
                <MapPin className="mr-2 w-5 h-5" />
                Visit Us
              </h4>
              <p className="text-on-surface-variant leading-relaxed">
                Eden Square Building, 7th Floor<br />
                Westlands Road, Nairobi<br />
                Kenya
              </p>
              <a href="#" className="inline-block mt-4 text-primary font-bold text-sm hover:underline">Get Directions</a>
            </div>
            <div className="h-40 rounded-xl overflow-hidden bg-emerald-100">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBplh7WkG5Ex9xsYueLhUEGu6PWQNzNuSyQLfmBEUPKXcWXNlAtrXzAYh4VDsAaGMpHiErAjtjYj9q4YiY-fvNyhPK5VakO6tiX8B9wpol8fwshrRq9Fdzw57wg6X3j55opocRUHtaCqFTp_mxRgiDutloA-rGIz7K3LoowxmPrB49HYk0UsP-WiQuMFdAJHuQmyZMQxc1LgofIwJHgh4GVXv1PLlhA8OAQC2P3sjj0VLovAfVJbXiVgfsYyqFX_Z4s9Cp4ZIY1ysM"
                alt="Map"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="bg-primary text-white rounded-xl p-8">
            <h4 className="font-bold mb-6 flex items-center">
              <Clock className="mr-2 w-5 h-5" />
              Opening Hours
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between pb-2 border-b border-white/10">
                <span>Mon - Fri</span>
                <span className="font-bold">08:00 - 18:00</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-white/10">
                <span>Saturday</span>
                <span className="font-bold">09:00 - 14:00</span>
              </div>
              <div className="flex justify-between opacity-60">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center space-x-4">
              <div className="bg-white/10 p-3 rounded-lg">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold opacity-70 uppercase tracking-widest">Emergency Line</p>
                <p className="text-lg font-bold">+254 (0) 722 000 000</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
