import React from 'react';
import { motion } from 'motion/react';
import { Plus, Star, Verified, MessageSquare, Globe, Mail } from 'lucide-react';
import SEO from '../components/SEO';

export default function FAQ() {
  return (
    <div className="pt-20">
      <SEO 
        title="Patient Resources" 
        description="Find answers to common questions about your first visit, insurance, and routine dental care at Editorial Dental Excellence."
      />
      <main className="pt-12 pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="relative mb-32">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="md:col-span-7"
              >
                <h1 className="text-5xl md:text-7xl font-extrabold text-primary tracking-tighter leading-[1.1] mb-6">
                  Your Questions, <br /><span className="text-on-surface-variant font-medium italic">Elegantly Answered</span>
                </h1>
                <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
                  Discover the clarity you deserve. We've curated detailed insights into our clinical excellence and patient-first approach, ensuring your journey to a radiant smile is seamless.
                </p>
              </motion.div>
              <div className="md:col-span-5 relative">
                <div className="aspect-square bg-surface-container-high rounded-xl overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0seH-gu5odQhcDP424b1AO0VKPJ7EzDs_zVzDJHnEE6NJexOvMjArCNsoLoWa-8YfCeYbzEUBqgwjxiIatixWOJ3b9FhOBf_InG38u0lL1qAkXx1zma5sC9m8BLNH1t7hoBQ-jUI9Ml-Vi8iAToeRqgPe4AuMbtMWirMKd3r8TNlbQGLvZwwzSMPpi0UndsF6bwQdfWlrfSIp3HDKrm_LnZLmwFdCe2VpljGlUc0Xh5nkKemLEgmMpuwhBMHISCfwpIr0d9I5tSk"
                    alt="Consultation room"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-sm max-w-[240px]">
                  <div className="flex items-center gap-2 mb-2">
                    <Verified className="text-primary w-5 h-5" />
                    <span className="font-bold text-primary">Success Stats</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-extrabold text-on-surface">12k+</div>
                      <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Smiling Patients</div>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-on-surface">98%</div>
                      <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Grid */}
          <section className="mb-32">
            <div className="flex items-baseline justify-between mb-12">
              <h2 className="text-3xl font-bold text-primary">Frequently Asked Questions</h2>
              <div className="h-px flex-grow mx-8 bg-emerald-100 hidden md:block"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
                <h3 className="font-bold text-xl">First Visit</h3>
                <div className="space-y-8">
                  {[
                    { q: "What should I bring?", a: "Please bring your ID, any insurance documentation, and a list of current medications." },
                    { q: "How long does it take?", a: "An initial comprehensive assessment typically lasts between 60 to 90 minutes." }
                  ].map((faq) => (
                    <div key={faq.q} className="group cursor-pointer">
                      <p className="font-bold text-primary mb-2 flex justify-between items-center">
                        {faq.q} <Plus className="w-4 h-4" />
                      </p>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-low p-8 rounded-xl space-y-6 md:mt-8">
                <h3 className="font-bold text-xl">Insurance</h3>
                <div className="space-y-8">
                  {[
                    { q: "Accepted Providers", a: "We work with all major Kenyan and international health insurance providers." },
                    { q: "Financing options?", a: "Flexible payment plans are available for extensive restorative and cosmetic treatments." }
                  ].map((faq) => (
                    <div key={faq.q} className="group cursor-pointer">
                      <p className="font-bold text-primary mb-2 flex justify-between items-center">
                        {faq.q} <Plus className="w-4 h-4" />
                      </p>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
                <h3 className="font-bold text-xl">Routine Care</h3>
                <div className="space-y-8">
                  {[
                    { q: "How often visit?", a: "We recommend a professional cleaning and check-up every six months for optimal oral health." },
                    { q: "Emergency services?", a: "Our clinical team prioritizes urgent cases with same-day emergency appointments." }
                  ].map((faq) => (
                    <div key={faq.q} className="group cursor-pointer">
                      <p className="font-bold text-primary mb-2 flex justify-between items-center">
                        {faq.q} <Plus className="w-4 h-4" />
                      </p>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section id="reviews" className="bg-emerald-950 text-emerald-50 rounded-xl p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3O_Unhezh5TU-mldErqv8IHHqfyF9otOOYHhGeQTIKu0icXtPcKHzFYFIg70L3ZTr0d177-4tOLqDSuZBzhbo4rlBsFaf1x3m9sXP-jE-IG-MMamIQA_0upW0SZaLwsMllDq7NwiKOst7zYVLWRRuOhK9NYHLMQ4vZ3lBjBBD23kh2GDVEFKALuxgZXjFFDEUtebtyG4ws9G576vYEi4k2ZFaqeJEe6Wi5b7jeJk3rvGIA1txEYu9Cd1jwwQyS1_EoCwy3XHj78o"
                alt="Botanical pattern"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <div className="max-w-2xl mb-16">
                <h2 className="text-4xl font-extrabold mb-4">Voices of Comfort & Care</h2>
                <p className="text-emerald-50/70 text-lg">Real stories from our botanical sanctuary in Nairobi.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    name: "Sarah Mwangi",
                    role: "Restorative Patient",
                    text: "I've always been anxious about dental visits, but the botanical atmosphere and the incredible gentleness of the team changed everything. It feels more like a spa than a clinic.",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnYid9mBg5PgJS3ixIwHyZ3v4TTzkb-VE9NvOidNVpQ1W3OiR4XSeVPotbPQ5VhtXXwPFJ3AtheRi5peB9ymvb3gWm9yp76QVYteZwJcho0wIxsLKkCjg5SnPulNUj2zqSBlY-ssDkyg_fLCIRZ1GZTXXa5NtKoFE0zXINPA_vhM_QyWo-uvZBJq2wC0LIcsBGASD8cWlb_28yXgBqYNnySgDnWofo-WMZegpnT4zFpCFV-LbXtNNBRAzDWXtSkadG863OyukSqFI"
                  },
                  {
                    name: "David Omondi",
                    role: "Cosmetic Dentistry",
                    text: "The precision and attention to detail at Editorial Dental Excellence is unmatched. They took the time to explain every step of my implant procedure.",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9kJC_e9fFRWXG6d8JKURlSIPqQgxoSdxxXNV9g8oQUm4YAIfcwLRXI9sA_4Odi-YOKu_8tN8JDM9s7QlCbzlT-iXcG5Ie3B0ZrLYOwM2Z7vSqvyTrYLlsDXNLWn9f2pMEpkDGu7As9popykZ8BSzZSttwmgbdVBp_t5O5Q5KP6TLyKGtLC3IZ7x2X4dMnXf_wpGs8blDppT1KEa26zFNJwHuyjzZzB_0MFZItBKW8QL31xjnPG9rbXN9qp57BOvMwoiUaX0P__8k"
                  }
                ].map((testimonial) => (
                  <div key={testimonial.name} className="bg-emerald-900/40 p-8 rounded-xl backdrop-blur-sm border border-emerald-800/30">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                      ))}
                    </div>
                    <p className="text-xl font-medium leading-relaxed mb-8">"{testimonial.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-800 overflow-hidden">
                        <img src={testimonial.img} alt={testimonial.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <div className="font-bold">{testimonial.name}</div>
                        <div className="text-sm text-emerald-50/60">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
