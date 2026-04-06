import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Calendar as CalendarIcon, Clock, User, 
  FileText, CheckCircle2, ChevronRight, ChevronLeft,
  Stethoscope, ShieldCheck, Zap, Thermometer
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Configuration ---
const SERVICES = [
  { id: 'cle', name: 'Routine Cleaning', icon: ShieldCheck, duration: '45 min', price: 'Ksh 4,500' },
  { id: 'con', name: 'Consultation', icon: User, duration: '30 min', price: 'Ksh 3,000' },
  { id: 'whi', name: 'Teeth Whitening', icon: Zap, duration: '60 min', price: 'Ksh 12,000' },
  { id: 'eme', name: 'Emergency Care', icon: Thermometer, duration: 'Variable', price: 'From Ksh 5,000' },
];

const DOCTORS = [
  { name: 'Dr. Aluna Njeri', specialty: 'General Dentist' },
  { name: 'Dr. Samuel Otieno', specialty: 'Orthodontist' },
  { name: 'Dr. Sarah Wambui', specialty: 'Pediatric Specialist' }
];

const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', 
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
];

export default function BookingPortal({ isOpen, onClose, onSchedule }: any) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    service: null as any,
    doctor: '',
    date: '',
    time: '',
    notes: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleComplete = async () => {
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    onSchedule(formData);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-md">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]"
          >
            {/* Sidebar Summary (Desktop) */}
            <div className="w-full md:w-80 bg-emerald-900 p-8 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-6">Your Visit</h2>
                <div className="space-y-6">
                  <SummaryItem label="Service" value={formData.service?.name} icon={Stethoscope} />
                  <SummaryItem label="Specialist" value={formData.doctor} icon={User} />
                  <SummaryItem label="Time" value={formData.time ? `${formData.date} at ${formData.time}` : null} icon={Clock} />
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-emerald-800">
                <p className="text-emerald-400 text-xs uppercase font-bold tracking-widest">Need Help?</p>
                <p className="text-sm mt-1">+254 700 000 000</p>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto relative">
              <button onClick={onClose} className="absolute right-8 top-8 p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-slate-400" />
              </button>

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <SuccessView onClose={onClose} />
                ) : (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="h-full flex flex-col"
                  >
                    <span className="text-emerald-600 font-bold text-sm mb-2">Step {step} of 3</span>
                    
                    {step === 1 && <ServiceStep data={formData} set={setFormData} onNext={nextStep} />}
                    {step === 2 && <DateTimeStep data={formData} set={setFormData} onNext={nextStep} onBack={prevStep} />}
                    {step === 3 && <FinalizeStep data={formData} set={setFormData} onBack={prevStep} onSubmit={handleComplete} loading={isSubmitting} />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// --- Sub-components ---

function SummaryItem({ label, value, icon: Icon }: any) {
  if (!value) return null;
  return (
    <div className="flex gap-4 items-start">
      <div className="p-2 bg-emerald-800 rounded-lg"><Icon className="w-4 h-4 text-emerald-400" /></div>
      <div>
        <p className="text-[10px] uppercase font-bold text-emerald-500 tracking-tighter">{label}</p>
        <p className="font-medium text-sm">{value}</p>
      </div>
    </div>
  );
}

function ServiceStep({ data, set, onNext }: any) {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">What brings you in today?</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            onClick={() => set({ ...data, service: s })}
            className={cn(
              "p-5 rounded-2xl border-2 text-left transition-all group",
              data.service?.id === s.id ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-emerald-200"
            )}
          >
            <s.icon className={cn("w-6 h-6 mb-3", data.service?.id === s.id ? "text-emerald-600" : "text-slate-400")} />
            <p className="font-bold text-slate-900">{s.name}</p>
            <p className="text-xs text-slate-500 mt-1">{s.duration} • {s.price}</p>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-sm font-bold text-slate-400">Preferred Doctor</p>
        <div className="flex flex-wrap gap-2">
          {DOCTORS.map(doc => (
            <button
              key={doc.name}
              onClick={() => set({...data, doctor: doc.name})}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold border transition-all",
                data.doctor === doc.name ? "bg-emerald-900 text-white border-emerald-900" : "bg-white text-slate-600 border-slate-200"
              )}
            >
              {doc.name}
            </button>
          ))}
        </div>
      </div>

      <button
        disabled={!data.service || !data.doctor}
        onClick={onNext}
        className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold disabled:opacity-50 flex items-center justify-center gap-2"
      >
        Select Time Slot <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function DateTimeStep({ data, set, onNext, onBack }: any) {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">Choose a time</h3>
      <div className="space-y-4">
        <input 
          type="date" 
          className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-emerald-500 outline-none font-medium"
          onChange={(e) => set({...data, date: e.target.value})}
          value={data.date}
        />
        
        <div className="grid grid-cols-3 gap-2">
          {TIME_SLOTS.map(t => (
            <button
              key={t}
              onClick={() => set({...data, time: t})}
              className={cn(
                "py-3 rounded-xl text-sm font-bold border-2 transition-all",
                data.time === t ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-50 text-slate-400"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button onClick={onBack} className="flex-1 py-4 font-bold text-slate-400">Back</button>
        <button 
          disabled={!data.date || !data.time} 
          onClick={onNext} 
          className="flex-[2] bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg"
        >
          Review Details
        </button>
      </div>
    </div>
  );
}

function FinalizeStep({ data, set, onBack, onSubmit, loading }: any) {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">Almost there!</h3>
      <div className="space-y-4">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
            <FileText className="w-3 h-3" /> Additional Information
          </p>
          <textarea 
            placeholder="Share any symptoms, allergies, or special requests..."
            className="w-full bg-transparent border-none focus:ring-0 text-slate-700 resize-none h-32"
            value={data.notes}
            onChange={(e) => set({...data, notes: e.target.value})}
          />
        </div>

        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-2xl">
          <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5" />
          <p className="text-xs text-blue-800 leading-relaxed">
            By confirming, you agree to our 24-hour cancellation policy. A reminder will be sent to your registered email.
          </p>
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <button onClick={onBack} className="flex-1 py-4 font-bold text-slate-400">Back</button>
        <button 
          onClick={onSubmit}
          disabled={loading}
          className="flex-[2] bg-emerald-900 text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-3"
        >
          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white animate-spin rounded-full" /> : 'Confirm Booking'}
        </button>
      </div>
    </div>
  );
}

function SuccessView({ onClose }: any) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <h3 className="text-3xl font-bold text-slate-900">Confirmed!</h3>
      <p className="text-slate-500 max-w-xs mx-auto">
        Your appointment has been successfully scheduled. Check your email for the calendar invite.
      </p>
      <button onClick={onClose} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">
        Awesome, thanks!
      </button>
    </div>
  );
}