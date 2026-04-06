import React from 'react';
import { motion } from 'motion/react';
import { Star, Verified, Brain, Leaf, GraduationCap, Award, Microscope, Zap, Activity } from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="pt-20">
      <SEO 
        title="Our Story" 
        description="Learn about our botanical sanctuary philosophy and the experts behind Nairobi's premier boutique dental clinic."
      />
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-surface">
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block opacity-20">
          <img 
            className="w-full h-full object-cover grayscale brightness-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsU9b0yi4hB2hwPrUWaUMNsMftJ2DAaddvG4H7aFLjJK89jnlKZ9ev6m-PjTOCIz1X2p1qin10DDOd9EHEiCvi6tabbSo19X09Skd6aOOzC1NoFS_oAbZzyMnvHbtLLrSPyvbIiVfERnZajoEoLlbeN5n3oC0A7hDhA_fYllRolpx4k9j0OZnzN7TxIu8YNlc81u8yaiz1IYwdgrpQUNhPJW5IJiOu41I1kcoVgIP4Yjj7AB4W1e7uAKrrel5YL5LNCjomeTLz678"
            alt="Botanical background"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-center"
          >
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4">A Nairobi First</span>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-primary leading-[1.1] mb-8 tracking-tight">
              The Botanical <br /><span className="text-primary/60 italic font-medium">Sanctuary</span>
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl mb-10">
              We believe the environment where healing begins is as important as the treatment itself. Located in the heart of Nairobi, our clinic is designed as a sensory retreat—replacing clinical anxiety with the tranquil whispers of Karura and the precision of world-class dentistry.
            </p>
            <div className="flex items-center gap-6">
              <div className="h-[1px] w-12 bg-emerald-200"></div>
              <span className="font-headline font-bold text-primary italic">Dentistry, redefined through nature.</span>
            </div>
          </motion.div>
          
          <div className="relative group">
            <div className="rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfF0n1r35yVpi8gscqA55DQZXrcyIiNguyg-MPbIaV72gnIACX3j6oPHjAbzJp1o6jlH8kno-70Exd2KKtHNiIqW6UHpa45X63y4G-ubzO52l8h5_JHbdR9chvvV19dwU9dCUpM4gU3rrkYoBIpSEGV9yfHNJNWc4OFWHwZekFd4sM3_5iId4RBL9VQTGrcarH5jrDabs01GqbPcaUCmAJCz-ijZu5F-3qKfElZaCMvMZwbYo-dxtDvXS3cNBkS1KUcO57coAB7dc"
                alt="Sanctuary interior"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-xl p-8 rounded-3xl max-w-xs shadow-lg">
              <Leaf className="text-primary mb-3 w-8 h-8" />
              <p className="text-sm font-medium text-on-surface leading-snug">Designed to lower cortisol levels by 40% through intentional biophilic architecture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-bold text-primary mb-6">Our Philosophy</h2>
              <p className="text-on-surface-variant leading-relaxed">Precision is our foundation; empathy is our bridge. We don't just treat teeth; we restore the confidence to smile freely in a space that respects your peace.</p>
            </div>
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-[2rem] transition-all hover:shadow-md">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Brain className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-on-surface">Psychological Comfort</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Every touchpoint, from the scent of eucalyptus to silent drills, is calibrated to eliminate the standard 'dentist dread'.</p>
              </div>
              <div className="bg-white p-10 rounded-[2rem] md:mt-8 transition-all hover:shadow-md">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Leaf className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-on-surface">Biophilic Precision</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Integrating natural elements with the most advanced European dental technology for holistic wellness results.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experts */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4">The Hands Behind the Craft</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-primary">Meet the Experts</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-surface-container-high rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row items-center">
              <div className="w-full lg:w-1/2 h-full">
                <img 
                  className="w-full h-full object-cover min-h-[400px]" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiP7SO_dYNdJIFbnNzqoeYsugsr3xSFbwKsew-o7Cee8utQcfWRa6JmQUzj-PDyCxll0LSYiDpmyAonxNZn0ZseBJ7k5cFpztK5tPgw5WeFFK6Pt2fgD_eE6LFxSbOmt8mPnb3mo9aDhsGIup9AQbnST8ltC01GbOXslkAQ8-VeAANXi-DLsxMBOD0VOMuuAJiC5hh1Ef6nCLaZ9BcJafxyBOxupRsqlsbRLJ3RM-6e4qBZhqWdY7oP01ej5OxbUD0ekJ5314-nLk"
                  alt="Dr. Aluna Njeri"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10 lg:w-1/2">
                <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full mb-4">Founder & Lead Clinician</span>
                <h3 className="text-2xl font-bold text-primary mb-2">Dr. Aluna Njeri</h3>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">Specializing in Cosmetic Reconstructive Surgery with 15 years of international expertise in Nairobi and London.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white rounded-full text-[11px] font-semibold text-primary">King's College Alumni</span>
                  <span className="px-3 py-1 bg-white rounded-full text-[11px] font-semibold text-primary">Implantology Specialist</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 bg-emerald-900 rounded-[2.5rem] p-10 flex flex-col justify-between text-white">
              <div>
                <div className="w-20 h-20 rounded-2xl overflow-hidden mb-6">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBpc7QlNREwbVAy2c9ZE3y8Fz6WI0bHCZjmG78PE5k_NqTiZV82HRSMdEr6PcCS3W7cupSzV_1Q1TwrI4lCEf-bXoUgug-63rspjam_TNEXd7KsEiPLkxamLjtTEtGiHhRWpsjN3Rj_1GBpiXhrRkYsPcpo7_MvDx8JHlkCsyKHFJjmTvZoh7NZKmcDlFP_lphLlsgTwmRdpsLgE3J3NPVCLdFlh3RR-mfPnIi-hdi0THUgcOexrc0jySMTwLgt4qKJpj04yEitVE"
                    alt="Dr. Samuel Otieno"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-1">Dr. Samuel Otieno</h3>
                <p className="text-sm opacity-80 mb-4">Orthodontic Specialist</p>
                <p className="text-sm leading-relaxed mb-6">Master of Invisible Alignment and Pediatric dental care with a passion for transformative smiles.</p>
              </div>
              <div className="flex items-center gap-2">
                <Verified className="w-4 h-4" />
                <span className="text-xs font-semibold tracking-wide">Board Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-24 bg-emerald-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 blur-3xl"></div>
                <img 
                  className="rounded-[3rem] shadow-2xl relative z-10" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_uOfq9U7Sqx9xnTr3jtAnNzK11lxwIrWb_54DRk-sQM52kkhk1z7ziWKiuoPlSN-b8u2uwbBXzXMHnzxwxj0__R8I-8aOFx2N1-B1NsBYXIs8vSgArpxENtrHIYjxSdHSmZVwkOhvpQZFKZhxaJHDZj0l-MHNbjZqoKM8Vw87UI8aRQhpGdQW3V27F84fssK5gSTT5zIM6J5kEOhq4KN5MCDIqMdMilaS6C8-6-DJfC7LaRH6zcuTZ2j106mTgPe3ehSqi_TfJT4"
                  alt="Dental technology"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-emerald-400 font-bold text-xs uppercase tracking-widest mb-6 block">The Lab of Tomorrow</span>
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 leading-tight">State-of-the-art <br />Precision</h2>
              <ul className="space-y-8">
                {[
                  { icon: Microscope, title: "3D Digital Smile Design", desc: "Visualize your results before we even start. AI-driven mapping for perfect facial symmetry." },
                  { icon: Zap, title: "Laser Periodontics", desc: "Pain-free gum treatments with healing times accelerated by 300% through light-wave technology." },
                  { icon: Activity, title: "Intraoral 5K Imaging", desc: "Unprecedented clarity that allows for early detection of issues invisible to the human eye." }
                ].map((item) => (
                  <li key={item.title} className="flex gap-6">
                    <item.icon className="text-emerald-400 w-8 h-8 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                      <p className="text-emerald-50/60 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
