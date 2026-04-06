import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, Star, CheckCircle, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <SEO 
        title="Botanical Sanctuary in Nairobi" 
        description="Experience dental care redefined in Nairobi's most serene botanical sanctuary. World-class dentistry with a soul-soothing aesthetic."
      />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold uppercase tracking-widest">
              The Botanical Sanctuary
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-primary tracking-tight">
              Precision <br /> <span className="italic font-light">Meets</span> Serenity.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
              Experience a new era of dentistry in Nairobi. Our botanical-inspired clinic blends clinical excellence with a soul-soothing environment.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link 
                to="/booking"
                className="primary-gradient text-white px-8 py-4 rounded-xl font-bold text-lg shadow-sm hover:opacity-90 transition-all flex items-center gap-2"
              >
                Book Appointment
                <Calendar className="w-5 h-5" />
              </Link>
              <Link 
                to="/services"
                className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-low transition-all"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl relative z-20 transform translate-x-4">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKf8lYCmfhqTTw96_BS43TI9Nq7cfKX_54io316uw5DclUocXZCj-zMKRBLaCW5TPo6kFJeiL6UIjKyAbZF3g9nHrxK2ZSI_FWeYOZJP9W8DEP--eAXBYdh3lyObvcj6-Of3-XvEV8wcLSunpg2ewhVN88XVLc-kF-nJzEAHToyiwjHtwhcekJn3updil8QAaVS2o0GV-4H8qwZ0zkl4ApHgTxvnf4XDWjTavPGhqRpbDMyTujAYvofeLFujRElVCl-4JG4jNrjVU"
                alt="Modern dental clinic"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-200 rounded-full z-10 mix-blend-multiply opacity-30 blur-3xl"></div>
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-emerald-100 rounded-full z-10 mix-blend-multiply opacity-20 blur-3xl"></div>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 -right-6 bg-white/80 backdrop-blur-xl p-6 rounded-xl shadow-sm z-30 max-w-[200px]"
            >
              <div className="flex items-center gap-2 text-primary mb-2">
                <Star className="w-4 h-4 fill-primary" />
                <span className="font-bold text-sm">Top Rated Nairobi</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-snug">Restorative care that feels like a wellness retreat.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-24 px-6 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold text-primary mb-4 tracking-tight">Specialty Services</h2>
              <p className="text-on-surface-variant">From essential maintenance to transformative cosmetic procedures, we offer bespoke care designed for Nairobi's discerning professionals.</p>
            </div>
            <div className="hidden md:block h-1 w-32 bg-emerald-200"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-xl bg-white"
            >
              <div className="p-8 flex flex-col h-full relative z-10">
                <span className="bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full text-xs font-bold w-fit mb-6">Signature Care</span>
                <h3 className="text-3xl font-bold text-emerald-900 mb-4">Cosmetic Excellence</h3>
                <p className="text-on-surface-variant mb-auto max-w-sm">Achieve the smile you've always envisioned with our bespoke veneers and alignment solutions.</p>
                <div className="mt-8">
                  <Link to="/services" className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Learn More <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                <img 
                  className="w-full h-full object-cover grayscale" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfz3bUVOzln-GXreLINO8Y23ZdJFQPXquOu6bmvJBHHEQZmQnYKTZ4hWk-3IPe6Z7aeXjZrj7-F738JGOxqK_JpPh_qXDOn54EwuXvAW9lzBmTSwmTbh_EMe5E529ZjlsCHqPFRFE2AYJQjp9GkwV1iV8WuMRLeqgQjyor843rd8a_S0MJ-HJwTPw2gVEj4hHYTL3C4PJllu2kOvqvpDclAwM9YRPZ5oGA7H6z9pTQpccxc5WGRrdPS-XijCFOKikiEd_pG3MqP3M"
                  alt="Botanical texture"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-xl flex flex-col gap-4 hover:bg-primary hover:text-white transition-all duration-500 group">
              <Stethoscope className="w-10 h-10 text-primary group-hover:text-white" />
              <h4 className="text-xl font-bold">Routine Checkups</h4>
              <p className="text-sm opacity-80">Comprehensive analysis of your oral health using state-of-the-art diagnostic imaging.</p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-xl flex flex-col gap-4 hover:bg-primary hover:text-white transition-all duration-500 group">
              <ShieldCheck className="w-10 h-10 text-primary group-hover:text-white" />
              <h4 className="text-xl font-bold">Deep Cleaning</h4>
              <p className="text-sm opacity-80">Gentle yet thorough prophylaxis to maintain the structural integrity of your gums.</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="md:col-span-2 bg-gradient-to-r from-emerald-900 to-primary-container p-8 rounded-xl text-white flex items-center justify-between group"
            >
              <div className="max-w-xs">
                <h4 className="text-2xl font-bold mb-2">Professional Whitening</h4>
                <p className="text-sm text-emerald-100">Medical-grade brightening treatments with zero sensitivity protocols.</p>
              </div>
              <Sparkles className="w-16 h-16 opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2 relative">
            <div className="rounded-xl overflow-hidden shadow-sm">
              <img 
                className="w-full aspect-square object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnNa7OWDcxno2vEl2fZTqXeriixnhD9zsxsbjLnyQesDFSmvX10eMQCFotEC6enfmWrCEE7BW2PiV8Ecvm5YMcoeaIV67N7Yek1K4kv2p1vE3KGVssH9hb_KczBkyWgLHYrGNMQOJ6zUIN_TzM4GBqUA5GS6MuvEkb-S9puHhmj-OYgFItL4n4DppA_NxyFMZkbK_YNJh5uq0nbRxsBrcNDsezpw2RklWThwV4sxlBOcgZ5f0Cwmkf-CrMl6iIGnvt5X-8XxLZCoQ"
                alt="Dental instrument"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -right-8 -bottom-8 w-64 h-64 rounded-xl overflow-hidden border-8 border-surface hidden md:block">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWgJpSrbciVjryMffJ6h0z3yEuVysr2FYHKWY4lVZxYwLuutY-BnT8kKC4EBWPQiyUaII3yood1wBcEphGCQzQdZRHm2wKPaUDlzZA33YEchgX-p5M0me0GR9WBt7JJiigJL27utEHrthM5VUhSOF_hvTEiXNHqOPqFRpCnb7pOaxQi3k6kMfa_wujQp47RvUNve2pSfT0xj2SNT8h6QuwZ4LymDNmOeubnNNsyACDy7DjQcEP27BXHbrvQ5jtPKts7aZsQfyJ1eI"
                alt="Botanical garden"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-4xl font-extrabold text-primary leading-tight">Crafting Confidence through <br />Botanical Precision.</h2>
            <div className="space-y-4 text-on-surface-variant leading-relaxed">
              <p>We believe that dental care should be restorative for both the body and the mind. Our Nairobi clinic is designed as a sensory journey—moving away from the sterile clinical feel towards a warm, organic sanctuary.</p>
              <p>Utilizing global standards in cosmetic and restorative dentistry, our team of specialists ensures every treatment is precise, pain-free, and perfectly tailored to your unique facial architecture.</p>
            </div>
            <ul className="space-y-3 pt-4">
              {[
                "Advanced Intraoral Scanning",
                "Biocompatible Materials Only",
                "Post-Treatment Serenity Lounge"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 font-semibold text-emerald-900">
                  <CheckCircle className="w-5 h-5 text-primary fill-primary/10" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Lead Capture */}
      <section className="py-24 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-emerald-950 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-700 opacity-20 blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-800 opacity-20 blur-[100px]"></div>
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">Ready to experience premium dental care?</h2>
            <p className="text-emerald-100/70 text-lg max-w-2xl mx-auto">
              Join hundreds of Nairobi professionals who have chosen Editorial Dental Excellence for their journey to a radiant, healthy smile.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center pt-6">
              <div className="relative w-full max-w-md">
                <input 
                  type="email" 
                  className="w-full bg-emerald-900/50 border-none text-white placeholder-emerald-400 px-6 py-4 rounded-xl focus:ring-2 focus:ring-emerald-500"
                  placeholder="Your email address"
                />
              </div>
              <button className="w-full md:w-auto bg-emerald-100 text-emerald-950 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-200 transition-all">
                Get Started
              </button>
            </div>
            <p className="text-xs text-emerald-500/60">Appointments available within 48 hours for new patients.</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
