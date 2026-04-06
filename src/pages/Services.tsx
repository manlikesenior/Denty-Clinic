import React from 'react';
import { motion } from 'motion/react';
import { Stethoscope, ShieldCheck, Sparkles, Zap, Grid, Scissors, Microscope, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Services() {
  return (
    <div className="pt-20">
      <SEO 
        title="Our Services" 
        description="Explore our range of dental services from foundational wellness to cosmetic artistry and specialized interventions in Nairobi."
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="z-10"
          >
            <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-900 rounded-full text-xs font-bold tracking-widest uppercase mb-6">Our Services</span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface leading-tight mb-8 tracking-tight">
              Precision care meets <br /><span className="text-primary italic">botanical serenity</span>.
            </h1>
            <p className="text-on-surface-variant text-lg max-w-lg mb-10 leading-relaxed">
              Experience a new standard of dental wellness in Nairobi. We blend clinical mastery with a sanctuary-inspired environment designed to calm the mind while perfecting the smile.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-primary font-semibold">
                <ShieldCheck className="w-5 h-5" />
                <span>Expert Nairobi Clinicians</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Sparkles className="w-5 h-5" />
                <span>Holistic Experience</span>
              </div>
            </div>
          </motion.div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD69lwF17CxUBi0w1bjRG7TxCMiEPBAz6zme_GjNgGyXA3xDO0ozL33jOqWPP3VQC3T7j2vqMKDcJubj_KjqooecXmivtlH60ipDj4rWFMbLAsWe3PYhTNCBUHxU_ElBOvoimV52LIhZk2XtaDNYUpXsjZnRmG82onGo2jFCQV422sfHmzdFwhzgJ3q9YzmECyVR3gzt5p0227kc7WWeDIwPCucCIeeoEpBm7uCrR67XAIOXtBX75HMRaSBzvXgB61YMXgJ8FzqgUg"
                alt="Dental clinic interior"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <p className="italic text-on-surface-variant text-sm font-medium">"Digital dentistry meets natural tranquility for an anxiety-free visit."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Foundational Wellness */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">Foundational Wellness</h2>
            <p className="text-on-surface-variant max-w-2xl">The bedrock of long-term oral health, delivered with delicate precision and preventative insight.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-start transition-all hover:shadow-lg">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Routine Checkups</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Comprehensive diagnostic evaluations utilizing low-radiation digital imaging and non-invasive scanning to detect concerns before they arise.</p>
                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm cursor-pointer group">
                  Learn about our diagnostics
                  <Activity className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-start transition-all hover:shadow-lg">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Prophylaxis Cleaning</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Advanced dental hygiene using ultrasonic scalers and botanical polishing agents to restore the natural brilliance of your enamel without sensitivity.</p>
                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm cursor-pointer group">
                  Discover the botanical clean
                  <Activity className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cosmetic Artistry */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">Cosmetic Artistry</h2>
              <p className="text-on-surface-variant max-w-2xl">Elevating smiles through structural perfection and aesthetic harmony.</p>
            </div>
            <div className="hidden md:block h-[2px] flex-grow bg-emerald-100 mx-12 mb-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 group relative overflow-hidden rounded-2xl aspect-[16/9]">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyA6_qZCCyS3Cg6vuv4JF1-Qy9CicwvEEASL1P30GQZzgP5p6moNu3Xlx0HD7MpDKzyp7lgUP--BfOkMiaozQYepVlTSX1tqvxq4ugKmbhQ9ZD1oHadwae04-vlQZM4lQD4vVTzEAeEIUImK_aYHfILtjLJW6xCkp9hQT7coK9ulrUFADrM3PeRDv_fBuGiAPR_KtvZnjvSbg64-ka1Me1qmiuwCdAjkx-fPskNITXOw3GEwPfIDtRwE3-HrSUCrso432mUGU1Pa8"
                alt="Porcelain veneers"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Porcelain Veneers</h3>
                <p className="text-emerald-100 text-sm max-w-md">Masterfully crafted thin porcelain shells designed to redefine shape, color, and alignment for a permanent smile transformation.</p>
              </div>
            </div>

            <div className="bg-primary-container p-8 rounded-2xl flex flex-col justify-between text-white">
              <Zap className="w-10 h-10 fill-white/20" />
              <div>
                <h3 className="text-xl font-bold mb-3">Laser Whitening</h3>
                <p className="text-sm opacity-90 leading-relaxed">Achieve up to 8 shades of brightness in a single 60-minute session using cold-light laser technology that protects nerve endings.</p>
              </div>
            </div>

            <div className="md:col-span-3 bg-surface-container-high p-8 rounded-2xl grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <h3 className="text-xl font-bold mb-3">Composite Bonding</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">A minimally invasive procedure to repair minor imperfections, gaps, or chips using high-density resin that mimics the organic opacity of natural teeth.</p>
              </div>
              <div className="flex justify-end">
                <div className="w-full h-32 rounded-xl overflow-hidden shadow-sm">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRYlUUrSPg6Zmm4wpQJ-aCBI4ruX1MJgng3_xtAR8wWUJb3cAAy3c_LKowq2i-1gYFAMPpPSE2b9VDjoOVEV8HnHK__QT9wHY3PN9rqfhb_2xpVAUR1Yb1wKLbIv4SMgjlvycQtqUVihFuUHjw_nb9Z4gTzYr2QUfTqFymT7Znlzc09eL5ouVulU9M86xwHz37l1ASX21S-5IA9qGcnBvKwUUeF2-sBFQWs4Ql3zuY6GpsYG_lm28EyHsUpwI5r1ww95pLgwJ3cL8"
                    alt="Composite bonding"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Interventions */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">Specialized Interventions</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Advanced clinical solutions for complex structural and health concerns, led by our in-house specialists.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: Grid, title: "Orthodontics", desc: "Invisalign & Clear" },
              { icon: Scissors, title: "Oral Surgery", desc: "Implants & Wisdom" },
              { icon: Microscope, title: "Endodontics", desc: "Microscopic Root Canal" },
              { icon: Activity, title: "Emergency Care", desc: "Same-Day Priority" }
            ].map((item) => (
              <motion.div 
                key={item.title}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl text-center group cursor-pointer transition-all hover:shadow-xl"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-50 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                <p className="text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-primary to-primary-container rounded-[2rem] p-12 text-white overflow-hidden relative">
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Transparency in Excellence.</h2>
                <p className="text-emerald-100 text-lg mb-10 opacity-90">
                  We believe precision care should be accessible. Our concierge team is ready to provide a detailed treatment plan and flexible payment arrangements tailored to your wellness journey.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/booking" className="bg-white text-primary px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg text-center">
                    Book Initial Consultation
                  </Link>
                  <button className="border-2 border-emerald-100/30 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-colors">
                    View Pricing Guide
                  </button>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Patient Rating", val: "4.9/5" },
                    { label: "Specialists", val: "15+" },
                    { label: "Anxiety Goal", val: "0%" },
                    { label: "Support Line", val: "24/7" }
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
                      <span className="text-3xl font-bold block mb-1">{stat.val}</span>
                      <span className="text-xs uppercase tracking-widest opacity-80 font-bold">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
