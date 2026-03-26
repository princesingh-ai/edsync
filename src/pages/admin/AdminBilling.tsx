import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Check, Zap, Building2, Download, Calendar, AlertTriangle } from 'lucide-react';

const PLANS = [
  { id: 'starter', name: 'Starter', price: 99, period: 'month', features: ['Up to 500 students', '10 teachers', 'Basic analytics', 'Email support'], current: false, color: 'from-slate-700 to-slate-800' },
  { id: 'professional', name: 'Professional', price: 299, period: 'month', features: ['Up to 3,000 students', 'Unlimited teachers', 'Advanced analytics', 'Priority support', 'Custom branding'], current: true, color: 'from-violet-700 to-indigo-700' },
  { id: 'enterprise', name: 'Enterprise', price: 799, period: 'month', features: ['Unlimited students', 'Unlimited teachers', 'Full analytics suite', 'Dedicated support', 'SSO & API access', 'SLA guarantee'], current: false, color: 'from-amber-700 to-orange-700' },
];

const INVOICES = [
  { id: 'INV-2024-03', date: 'Mar 1, 2024', amount: 299, status: 'Paid' },
  { id: 'INV-2024-02', date: 'Feb 1, 2024', amount: 299, status: 'Paid' },
  { id: 'INV-2024-01', date: 'Jan 1, 2024', amount: 299, status: 'Paid' },
  { id: 'INV-2023-12', date: 'Dec 1, 2023', amount: 299, status: 'Paid' },
];

const AdminBilling: React.FC = () => (
  <div className="p-6 max-w-[1400px] mx-auto space-y-8">
    <div>
      <h2 className="text-xl font-bold text-white">Billing & Subscription</h2>
      <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Manage your plan and payment history</p>
    </div>

    {/* Current Plan Banner */}
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl flex items-center justify-between"
      style={{ background: 'linear-gradient(135deg, #2A1F4A, #1A1A3A)', border: '1px solid rgba(124,58,237,0.35)' }}>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
          <Zap size={22} className="text-white" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400">Current Plan</p>
          <p className="text-lg font-bold text-white mt-0.5">Professional</p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Renews April 1, 2024 · $299/month</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right hidden md:block">
          <p className="text-xs font-bold text-white">3,420 / 3,000 students</p>
          <p className="text-[11px] text-amber-400 mt-0.5 flex items-center gap-1"><AlertTriangle size={10} /> Approaching limit — consider upgrading</p>
        </div>
        <button className="px-4 py-2 rounded-xl text-xs font-bold text-white hover:opacity-80 transition-opacity"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          Upgrade Plan
        </button>
      </div>
    </motion.div>

    {/* Plan Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {PLANS.map((plan, i) => (
        <motion.div key={plan.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
          className={`rounded-2xl overflow-hidden ${plan.current ? 'ring-2 ring-violet-500' : ''}`}
          style={{ border: '1px solid var(--border-color)' }}>
          <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
          <div className="p-5" style={{ background: 'var(--card-bg)' }}>
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-bold text-white">{plan.name}</p>
              {plan.current && <span className="text-[10px] font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full">Current</span>}
            </div>
            <div className="flex items-end gap-1 mb-4">
              <p className="text-3xl font-bold text-white">${plan.price}</p>
              <p className="text-xs mb-1.5" style={{ color: 'var(--text-secondary)' }}>/{plan.period}</p>
            </div>
            <div className="space-y-2 mb-5">
              {plan.features.map(f => (
                <div key={f} className="flex items-center gap-2">
                  <Check size={13} className="text-emerald-400 shrink-0" />
                  <span className="text-xs text-gray-500">{f}</span>
                </div>
              ))}
            </div>
            <button
              className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${plan.current ? 'text-violet-400 cursor-default' : 'text-white hover:opacity-80'}`}
              style={{ background: plan.current ? '#2A1F4A' : 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
              disabled={plan.current}
            >
              {plan.current ? 'Current Plan' : `Switch to ${plan.name}`}
            </button>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Payment Method + Invoice History */}
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="rounded-2xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h3 className="text-sm font-bold text-white mb-4">Payment Method</h3>
        <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
            <CreditCard size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">Visa ending ···· 4242</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Expires 12/2026</p>
          </div>
          <button className="text-xs font-bold text-violet-400 hover:text-violet-300">Update</button>
        </div>
        <div className="flex items-center gap-2 mt-3 p-3 rounded-xl text-xs text-emerald-400 bg-emerald-500/10">
          <Building2 size={13} /> Billing to: EdSync University · admin@edsync.io
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="rounded-2xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h3 className="text-sm font-bold text-white mb-4">Invoice History</h3>
        <div className="space-y-2">
          {INVOICES.map(inv => (
            <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors" style={{ border: '1px solid var(--border-color)' }}>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--border-color)' }}>
                  <Calendar size={13} style={{ color: 'var(--text-secondary)' }} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">{inv.id}</p>
                  <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{inv.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-white">${inv.amount}</span>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">{inv.status}</span>
                <button title="Download"><Download size={13} style={{ color: 'var(--text-secondary)' }} /></button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

export default AdminBilling;
