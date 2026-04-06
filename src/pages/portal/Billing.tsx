import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, FileText, Download, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import SEO from '../../components/SEO';

export default function Billing() {
  const invoices = [
    { id: 'INV-001', service: 'Root Canal Treatment', date: 'Oct 02, 2026', amount: 'Ksh 45,000.00', status: 'Paid' },
    { id: 'INV-002', service: 'Consultation Fee', date: 'Sep 15, 2026', amount: 'Ksh 5,000.00', status: 'Paid' },
    { id: 'INV-003', service: 'Teeth Whitening', date: 'Oct 05, 2026', amount: 'Ksh 15,000.00', status: 'Unpaid' },
  ];

  return (
    <div className="space-y-8">
      <SEO title="Billing & Payments" description="View your invoices and manage your payment methods." />
      
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Billing</h1>
          <p className="text-on-surface-variant">View your invoices and manage your payment methods.</p>
        </div>
        <button className="primary-gradient text-white px-6 py-3 rounded-xl font-bold text-sm shadow-sm hover:opacity-90 transition-all flex items-center gap-2 w-fit">
          <Plus className="w-4 h-4" />
          Add Payment Method
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-950 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 blur-3xl"></div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-2">Total Balance</p>
              <h2 className="text-4xl font-extrabold">Ksh 15,000.00</h2>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold opacity-60">Visa ending in 4242</p>
                  <p className="text-sm font-bold">Primary Card</p>
                </div>
              </div>
              <button className="text-xs font-bold hover:underline">Edit</button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Quick Payment</h3>
            <p className="text-on-surface-variant text-sm">Pay for your upcoming treatment or settle outstanding balances instantly.</p>
          </div>
          <button className="w-full mt-6 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-emerald-50 transition-all">
            Make a Payment
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-surface-container-high shadow-sm overflow-hidden">
        <div className="p-6 border-b border-surface-container-high flex items-center justify-between">
          <h3 className="font-bold text-on-surface">Invoice History</h3>
          <button className="text-primary font-bold text-sm hover:underline flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-surface-container-high">
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Invoice ID</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Service</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-surface-container-lowest transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-on-surface">{invoice.id}</td>
                  <td className="px-6 py-4 text-sm text-on-surface">{invoice.service}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{invoice.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-on-surface">{invoice.amount}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider",
                      invoice.status === 'Paid' ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"
                    )}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      {invoice.status === 'Unpaid' && (
                        <button className="bg-primary text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:opacity-90 transition-all shadow-sm">
                          Pay Now
                        </button>
                      )}
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-colors" title="Download Invoice">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
