import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, User, LayoutDashboard } from 'lucide-react';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';
import { cn } from '@/src/lib/utils';

// Robust key detection
const getClerkKey = () => {
  const metaKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  const processKey = typeof process !== 'undefined' ? process.env.VITE_CLERK_PUBLISHABLE_KEY : undefined;
  const windowKey = (window as any).VITE_CLERK_PUBLISHABLE_KEY;
  
  const key = metaKey || processKey || windowKey;
  return (key && key !== 'undefined' && key !== '') ? key : undefined;
};

const PUBLISHABLE_KEY = getClerkKey();

export function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'FAQ', href: '/faq' },
  ];

  const AuthNav = () => {
    if (!PUBLISHABLE_KEY) {
      return (
        <Link 
          to="/portal"
          className="hidden sm:flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
        >
          <User className="w-4 h-4" />
          Patient Login
        </Link>
      );
    }

    return (
      <>
        <SignedOut>
          <Link 
            to="/portal"
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
          >
            <User className="w-4 h-4" />
            Patient Login
          </Link>
        </SignedOut>
        
        <SignedIn>
          <div className="flex items-center gap-4">
            <Link 
              to="/portal"
              className="text-sm font-medium text-emerald-900/60 hover:text-emerald-700 flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" />
              Portal
            </Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </SignedIn>
      </>
    );
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-emerald-900/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <Link to="/" className="text-xl font-headline font-bold tracking-tight text-emerald-900">
          Editorial Dental Excellence
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                location.pathname === link.href 
                  ? "text-emerald-700 border-b-2 border-emerald-700 pb-1" 
                  : "text-emerald-900/60 hover:text-emerald-700"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <div className="flex items-center gap-4">
          <AuthNav />

          <Link 
            to="/booking"
            className="primary-gradient text-white px-6 py-2.5 rounded-xl font-semibold shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center gap-2"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-emerald-50 py-16 px-6 border-t border-emerald-900/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="text-lg font-headline font-bold text-emerald-900">Editorial Dental Excellence</div>
          <p className="text-emerald-900/70 text-sm leading-relaxed">
            Nairobi's premier boutique dental clinic, redefining the patient experience through botanical serenity and clinical precision.
          </p>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-bold text-emerald-900">Explore</h5>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-emerald-900/70 hover:text-emerald-600">Home</Link></li>
            <li><Link to="/services" className="text-emerald-900/70 hover:text-emerald-600">Services</Link></li>
            <li><Link to="/about" className="text-emerald-900/70 hover:text-emerald-600">About Us</Link></li>
            <li><Link to="/portal" className="text-emerald-900/70 hover:text-emerald-600 font-bold">Patient Portal</Link></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-bold text-emerald-900">Support</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="text-emerald-900/70 hover:text-emerald-600">Privacy Policy</a></li>
            <li><a href="#" className="text-emerald-900/70 hover:text-emerald-600">Terms of Service</a></li>
            <li><Link to="/services" className="text-emerald-900/70 hover:text-emerald-600">Emergency Care</Link></li>
            <li><Link to="/about" className="text-emerald-900/70 hover:text-emerald-600">Contact Us</Link></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h5 className="font-bold text-emerald-900">Connect</h5>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center text-emerald-900">
              <span className="material-symbols-outlined text-sm">public</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center text-emerald-900">
              <span className="material-symbols-outlined text-sm">mail</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-900/10 flex items-center justify-center text-emerald-900">
              <span className="material-symbols-outlined text-sm">call</span>
            </div>
          </div>
          <div className="text-xs text-emerald-900/50 pt-4">
            Westlands, Nairobi, Kenya<br />
            Open Mon-Sat, 8am-6pm
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-emerald-900/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-emerald-900/60">
        <p>© 2024 Editorial Dental Excellence Nairobi. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-emerald-800">Cookie Settings</a>
          <a href="#" className="hover:text-emerald-800">Accessibility Statement</a>
        </div>
      </div>
    </footer>
  );
}
