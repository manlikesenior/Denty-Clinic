import React from 'react';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';

// Robust key detection
const getClerkKey = () => {
  const metaKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  const processKey = typeof process !== 'undefined' ? process.env.VITE_CLERK_PUBLISHABLE_KEY : undefined;
  const windowKey = (window as any).VITE_CLERK_PUBLISHABLE_KEY;
  
  const key = metaKey || processKey || windowKey;
  return (key && key !== 'undefined' && key !== '') ? key : undefined;
};

const PUBLISHABLE_KEY = getClerkKey();

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  if (!PUBLISHABLE_KEY || PUBLISHABLE_KEY === 'undefined' || PUBLISHABLE_KEY === '') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-surface-container-lowest p-6 text-center rounded-3xl border border-surface-container-high my-12">
        <div className="max-w-md space-y-6">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-primary">Portal Configuration Required</h1>
          <p className="text-on-surface-variant">
            To enable the Patient Portal and authentication, please provide your <strong>Clerk Publishable Key</strong> in the <strong>Secrets</strong> panel (Settings menu).
          </p>
          <div className="bg-white p-4 rounded-xl border border-surface-container-high text-left text-sm font-mono break-all">
            Key Status: <span className="text-red-500 font-bold">{!PUBLISHABLE_KEY ? 'Not Found' : 'Invalid/Empty'}</span>
            <br />
            Variable Name: VITE_CLERK_PUBLISHABLE_KEY
          </div>
          <p className="text-sm text-on-surface-variant italic">
            Once added, the application will refresh automatically. If it doesn't, try a hard refresh (Ctrl+F5).
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="primary-gradient text-white px-8 py-3 rounded-xl font-bold transition-all hover:opacity-90"
          >
            Refresh App
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <SignedIn>
        {children}
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
