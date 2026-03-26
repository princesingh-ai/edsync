import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Download, Clock, CheckCircle, Receipt, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { useData } from '../../context/DataContext';

const ParentFees: React.FC = () => {
  const { state } = useData();
// (Replaced by Context)

  const chartData = [
    { name: 'Paid', value: state.fees.paid, color: '#22c55e' },
    { name: 'Due', value: state.fees.due, color: '#f97316' },
  ];

  const paymentPercentage = Math.round((state.fees.paid / state.fees.total) * 100);

  return (
    <div className="space-y-6 pb-6 mt-2 max-w-7xl mx-auto">
      {/* Compact Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white px-6 py-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center gap-4"
      >
        <div className="flex items-center gap-3">
           <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <Receipt size={22} />
           </div>
           <div>
             <h1 className="text-xl font-bold text-gray-800">Fees & Payments</h1>
             <p className="text-xs text-gray-500 mt-0.5">Manage schedules, history, and receipts.</p>
           </div>
        </div>
        <div className="flex gap-4">
           {state.fees.due > 0 && (
             <div className="bg-orange-50 text-orange-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-orange-100 text-xs font-bold">
               <AlertCircle size={14} /> Payment Due
             </div>
           )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Summary Graph (Compact) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
        >
          <div className="mb-2">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Payment Status</h2>
          </div>
          <div className="h-[160px] relative flex items-center justify-center -mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value) => `$${value}`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', fontSize: '12px', padding: '4px 8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-gray-800">{paymentPercentage}%</span>
            </div>
          </div>
          <div className="flex justify-between mt-2 pt-4 border-t border-gray-50">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-500"></div> Paid
              </div>
              <span className="text-sm font-bold text-gray-700">${state.fees.paid.toLocaleString()}</span>
            </div>
            <div className="space-y-1 text-right">
              <div className="flex items-center justify-end gap-1.5 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div> Due
              </div>
              <span className="text-sm font-bold text-gray-700">${state.fees.due.toLocaleString()}</span>
            </div>
          </div>
        </motion.div>

        {/* Action Cards (Dense Layout) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl text-white shadow-lg shadow-orange-500/20 relative overflow-hidden flex flex-col justify-between group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-white/20 transition-colors"></div>
            <div>
              <p className="text-orange-100 font-bold uppercase tracking-wider mb-2 text-xs flex items-center gap-1.5">
                <Clock size={14} /> Required Action
              </p>
              <h2 className="text-4xl font-bold mb-1">${state.fees.due.toLocaleString()}</h2>
              <p className="text-orange-50 text-xs">Total Balance Due by Nov 15</p>
            </div>
            <button className="w-full mt-6 py-2.5 bg-white text-orange-600 text-sm font-bold rounded-xl hover:bg-orange-50 transition-colors shadow-sm flex justify-center items-center gap-2">
              <CreditCard size={16} /> Pay Online Now
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-6">
                 <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    <Receipt size={24} />
                 </div>
                 <div className="text-right">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Total Program Fees</p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-1">${state.fees.total.toLocaleString()}</h3>
                 </div>
              </div>
              
              <div className="space-y-3 mt-auto">
                <div>
                   <div className="flex justify-between items-end mb-1.5">
                      <span className="text-xs font-bold text-gray-500">Academic Year Progress</span>
                      <span className="text-xs font-bold text-brand-dark1">Term 2 of 3</span>
                   </div>
                   <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                     <motion.div 
                       initial={{ width: 0 }}
                       animate={{ width: `66%` }}
                       transition={{ duration: 1, delay: 0.5 }}
                       className="h-full rounded-full bg-brand-dark1"
                     />
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Transaction History (Dense List) */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
            Payment History
          </h2>
          <button className="flex items-center gap-1.5 text-xs font-bold text-brand-dark1 hover:text-brand-dark2 transition-colors">
            <Download size={14} /> Full Statement
          </button>
        </div>
        
        <div className="divide-y divide-gray-50">
          {state.fees.transactions.map((txn) => (
            <div 
              key={txn.id}
              className="px-5 py-3 hover:bg-gray-50 transition-colors flex flex-row items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3 w-auto flex-1 md:flex-none">
                <div className={`p-1.5 rounded-lg shrink-0 ${txn.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                  {txn.status === 'Paid' ? <CheckCircle size={16} /> : <Clock size={16} />}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-gray-800 text-sm truncate">{txn.description}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-0.5">
                     <span>{txn.date}</span>
                     <span className="w-0.5 h-0.5 bg-gray-300 rounded-full"></span>
                     <span>{txn.id}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 justify-end">
                <div className="text-right">
                   <span className="font-bold text-gray-800 text-base flex items-center justify-end gap-1.5">
                      ${txn.amount.toLocaleString()}
                   </span>
                   <span className={`text-[9px] font-bold uppercase tracking-wider block mt-0.5 ${
                     txn.status === 'Paid' ? 'text-green-600' : 'text-orange-600'
                   }`}>
                     {txn.status}
                   </span>
                </div>
                <button 
                  className={`p-1.5 rounded-lg transition-colors border ${
                    txn.status === 'Paid' 
                      ? 'border-gray-200 text-gray-500 hover:text-brand-dark1 hover:bg-purple-50 hover:border-brand-dark1/30 cursor-pointer group-hover:opacity-100 opacity-0 md:opacity-100' 
                      : 'border-transparent text-gray-300 cursor-not-allowed opacity-50'
                  }`}
                  disabled={txn.status !== 'Paid'}
                  title={txn.status === 'Paid' ? "Download Receipt" : "Payment pending"}
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ParentFees;
