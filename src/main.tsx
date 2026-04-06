import React, {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import App from './App.tsx';
import './index.css';

// Robust key detection
const getClerkKey = () => {
  const metaKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  const processKey = typeof process !== 'undefined' ? process.env.VITE_CLERK_PUBLISHABLE_KEY : undefined;
  const windowKey = (window as any).VITE_CLERK_PUBLISHABLE_KEY;
  
  const key = metaKey || processKey || windowKey;
  return (key && key !== 'undefined' && key !== '') ? key : undefined;
};

const PUBLISHABLE_KEY = getClerkKey();

console.log('Clerk Publishable Key Status:', PUBLISHABLE_KEY ? 'Found (starts with ' + PUBLISHABLE_KEY.substring(0, 8) + '...)' : 'Not Found');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {PUBLISHABLE_KEY && PUBLISHABLE_KEY !== 'undefined' && PUBLISHABLE_KEY !== '' ? (
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <App />
      </ClerkProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
);
