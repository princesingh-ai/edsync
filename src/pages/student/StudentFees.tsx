import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, Download, AlertCircle, CheckCircle, 
  ChevronRight, Clock
} from 'lucide-react';
import { 
  PieChart as RePieChart, Pie, Cell, ResponsiveContainer 
} from 'recharts';

// --- Types ---

type PaymentStatus = 'paid' | 'pending' | 'overdue';

interface FeeItem {
  id: string;
  title: string;
  category: 'Tuition' | 'Laboratory' | 'Library' | 'Exam' | 'Hostel' | 'Other';
  amount: number;
  dueDate: string;
  status: PaymentStatus;
  paidDate?: string;
  transactionId?: string;
  paymentMethod?: string;
  invoiceUrl?: string;
  receiptUrl?: string;
}

interface Scholarship {
  id: string;
  name: string;
  amount: number;
  status: 'Applied' | 'Approved';
}

interface Installment {
  id: string;
  dueDate: string;
  amount: number;
  status: 'upcoming' | 'paid' | 'overdue';
}

// --- Mock Data ---

const feeBreakdown: FeeItem[] = [
  { id: 'f1', title: 'Tuition Fee - Spring 2025', category: 'Tuition', amount: 2500, dueDate: '2025-04-01', status: 'pending' },
  { id: 'f2', title: 'Laboratory Fee', category: 'Laboratory', amount: 300, dueDate: '2025-03-15', status: 'pending' },
  { id: 'f3', title: 'Library Fee', category: 'Library', amount: 150, dueDate: '2025-03-15', status: 'paid', paidDate: '2025-02-20', transactionId: 'TXN123456', paymentMethod: 'Credit Card' },
  { id: 'f4', title: 'Exam Fee - Mid Term', category: 'Exam', amount: 100, dueDate: '2025-02-10', status: 'paid', paidDate: '2025-02-05', transactionId: 'TXN789012', paymentMethod: 'UPI' },
  { id: 'f5', title: 'Hostel Fee - Q1', category: 'Hostel', amount: 1200, dueDate: '2025-01-15', status: 'overdue' },
];

const scholarships: Scholarship[] = [
  { id: 's1', name: 'Merit Scholarship', amount: 500, status: 'Approved' }
];

const installments: Installment[] = [
  { id: 'i1', dueDate: '2025-02-01', amount: 1000, status: 'paid' },
  { id: 'i2', dueDate: '2025-03-01', amount: 1000, status: 'paid' },
  { id: 'i3', dueDate: '2025-04-01', amount: 1000, status: 'upcoming' },
  { id: 'i4', dueDate: '2025-05-01', amount: 1250, status: 'upcoming' },
];

const StudentFees: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'breakdown' | 'history' | 'installments'>('breakdown');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // --- Calculations ---

  const totalFees = feeBreakdown.reduce((sum, item) => sum + item.amount, 0);
  const totalPaid = feeBreakdown.filter(i => i.status === 'paid').reduce((sum, item) => sum + item.amount, 0);
  const totalRemaining = totalFees - totalPaid;
  const overdueAmount = feeBreakdown.filter(i => i.status === 'overdue').reduce((sum, item) => sum + item.amount, 0);
  
  const progressPercentage = Math.round((totalPaid / totalFees) * 100);

  // Chart Data
  const chartData = [
    { name: 'Paid', value: totalPaid, color: '#10B981' },
    { name: 'Remaining', value: totalRemaining, color: '#F59E0B' }, // Orange for remaining
  ];
  if (overdueAmount > 0) {
     chartData.push({ name: 'Overdue', value: overdueAmount, color: '#EF4444' });
  }

  // --- Helpers ---

  const getStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-50 border-green-200';
      case 'overdue': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-orange-600 bg-orange-50 border-orange-200';
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* 1. Header & Summary Cards */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Fees & Payments</h1>
           <p className="text-sm text-gray-500">Manage your tuition, payments, and invoices.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors font-medium text-sm">
              <Download size={18} /> Invoices
           </button>
           <button 
              onClick={() => setShowPaymentModal(true)}
              className="flex items-center gap-2 px-6 py-2 bg-brand-dark2 text-white rounded-xl hover:bg-brand-dark1 transition-colors font-medium shadow-md active:scale-95"
           >
              <CreditCard size={18} /> Pay Now
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Summary Card 1: Total & Paid */}
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
               <p className="text-sm text-gray-500 font-medium mb-1">Total Fees (Yearly)</p>
               <h3 className="text-3xl font-bold text-gray-800">${totalFees.toLocaleString()}</h3>
            </div>
            <div className="mt-6">
               <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-green-600">Paid: ${totalPaid.toLocaleString()}</span>
                  <span className="font-medium text-gray-400">{progressPercentage}%</span>
               </div>
               <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: `${progressPercentage}%` }} />
               </div>
            </div>
         </div>

         {/* Summary Card 2: Outstanding */}
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between relative overflow-hidden">
            <div className="relative z-10">
               <p className="text-sm text-gray-500 font-medium mb-1">Remaining Balance</p>
               <h3 className="text-3xl font-bold text-gray-800">${totalRemaining.toLocaleString()}</h3>
               {overdueAmount > 0 && (
                  <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1">
                     <AlertCircle size={14} /> ${overdueAmount.toLocaleString()} Overdue
                  </p>
               )}
            </div>
            <div className="w-24 h-24 relative z-10">
               <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                     <Pie data={chartData} innerRadius={25} outerRadius={40} paddingAngle={5} dataKey="value">
                        {chartData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Pie>
                  </RePieChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Summary Card 3: Scholarship */}
         <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-2xl shadow-sm border border-purple-100 flex flex-col justify-between">
            <div>
               <p className="text-sm text-brand-dark2 font-medium mb-1 flex items-center gap-2">
                  <AwardIcon /> Scholarship Applied
               </p>
               <h3 className="text-3xl font-bold text-gray-800">${scholarships.reduce((acc, s) => acc + s.amount, 0).toLocaleString()}</h3>
            </div>
            <div className="mt-4 flex gap-2">
               {scholarships.map(s => (
                  <span key={s.id} className="text-xs font-bold text-brand-dark2 bg-white px-2 py-1 rounded border border-purple-100 shadow-sm">
                     {s.name}
                  </span>
               ))}
            </div>
         </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
         
         {/* 2. Main Content Area */}
         <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            
            {/* Tabs */}
            <div className="flex border-b border-gray-100">
               {(['breakdown', 'history', 'installments'] as const).map((tab) => (
                  <button
                     key={tab}
                     onClick={() => setActiveTab(tab)}
                     className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                        activeTab === tab 
                           ? 'border-brand-dark2 text-brand-dark2' 
                           : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                     }`}
                  >
                     {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
               ))}
            </div>

            {/* Tab Content */}
            <div className="p-6 overflow-x-auto">
               <AnimatePresence mode="wait">
                  <motion.div
                     key={activeTab}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -10 }}
                     transition={{ duration: 0.2 }}
                  >
                     {activeTab === 'breakdown' && (
                        <table className="w-full min-w-[600px]">
                           <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-bold">
                              <tr>
                                 <th className="px-4 py-3 text-left rounded-l-lg">Fee Description</th>
                                 <th className="px-4 py-3 text-left">Category</th>
                                 <th className="px-4 py-3 text-left">Due Date</th>
                                 <th className="px-4 py-3 text-right">Amount</th>
                                 <th className="px-4 py-3 text-center rounded-r-lg">Status</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-gray-100">
                              {feeBreakdown.map(fee => (
                                 <tr key={fee.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-4 py-4 font-medium text-gray-800">{fee.title}</td>
                                    <td className="px-4 py-4 text-sm text-gray-500">{fee.category}</td>
                                    <td className="px-4 py-4 text-sm text-gray-500">{formatDate(fee.dueDate)}</td>
                                    <td className="px-4 py-4 text-right font-bold text-gray-800">${fee.amount.toLocaleString()}</td>
                                    <td className="px-4 py-4 text-center">
                                       <span className={`px-3 py-1 rounded-full text-xs font-bold border capitalize ${getStatusColor(fee.status)}`}>
                                          {fee.status}
                                       </span>
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                     )}

                     {activeTab === 'history' && (
                        <div className="space-y-4">
                           {feeBreakdown.filter(f => f.status === 'paid').map(payment => (
                              <div key={payment.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                                 <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                                       <CheckCircle size={20} />
                                    </div>
                                    <div>
                                       <h4 className="font-bold text-gray-800">{payment.title}</h4>
                                       <p className="text-xs text-gray-500">
                                          Paid on {formatDate(payment.paidDate!)} • via {payment.paymentMethod}
                                       </p>
                                       <p className="text-[10px] text-gray-400 mt-0.5">Ref: {payment.transactionId}</p>
                                    </div>
                                 </div>
                                 <div className="flex items-center gap-6 mt-4 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                                    <span className="font-bold text-lg text-gray-800">${payment.amount.toLocaleString()}</span>
                                    <button className="p-2 text-gray-400 hover:text-brand-dark2 hover:bg-gray-50 rounded-lg transition-colors">
                                       <Download size={20} />
                                    </button>
                                 </div>
                              </div>
                           ))}
                           {feeBreakdown.filter(f => f.status === 'paid').length === 0 && (
                              <p className="text-center text-gray-400 py-8">No payment history available.</p>
                           )}
                        </div>
                     )}

                     {activeTab === 'installments' && (
                        <div className="space-y-6">
                           <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800">
                              <p className="font-bold mb-1">Payment Plan Active</p>
                              <p>You have opted for the 4-installment payment plan for the annual tuition fee.</p>
                           </div>
                           
                           <div className="relative pl-6 border-l-2 border-gray-100 space-y-8">
                              {installments.map((inst, idx) => (
                                 <div key={inst.id} className="relative">
                                    <div className={`absolute -left-[31px] w-4 h-4 rounded-full border-2 ${
                                       inst.status === 'paid' ? 'bg-green-500 border-green-500' : 'bg-white border-gray-300'
                                    }`} />
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                       <div>
                                          <h4 className={`font-bold ${inst.status === 'paid' ? 'text-gray-800' : 'text-gray-500'}`}>
                                             Installment #{idx + 1}
                                          </h4>
                                          <p className="text-xs text-gray-500">Due: {formatDate(inst.dueDate)}</p>
                                       </div>
                                       <div className="flex items-center gap-4">
                                          <span className="font-bold text-gray-800">${inst.amount.toLocaleString()}</span>
                                          {inst.status === 'paid' ? (
                                             <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Paid</span>
                                          ) : (
                                             <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">Upcoming</span>
                                          )}
                                       </div>
                                    </div>
                                 </div>
                              ))}
                           </div>
                        </div>
                     )}
                  </motion.div>
               </AnimatePresence>
            </div>
         </div>

         {/* 3. Sidebar Widgets */}
         <div className="w-full lg:w-80 flex flex-col gap-6">
            
            {/* Upcoming Deadline */}
            <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
               <div className="flex items-center gap-2 mb-3 text-orange-600 font-bold">
                  <Clock size={18} /> Next Deadline
               </div>
               <h3 className="text-2xl font-bold text-gray-800 mb-1">April 1st</h3>
               <p className="text-sm text-gray-600 mb-4">Tuition Fee - Spring 2025</p>
               <button className="w-full py-2 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors text-sm shadow-sm">
                  Set Reminder
               </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
               <h3 className="font-bold text-gray-800 mb-4">Requests</h3>
               <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700">
                     <span>Request Fee Extension</span>
                     <ChevronRight size={16} />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700">
                     <span>Report Payment Issue</span>
                     <ChevronRight size={16} />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700">
                     <span>Apply for Financial Aid</span>
                     <ChevronRight size={16} />
                  </button>
               </div>
            </div>

         </div>
      </div>

      {/* Payment Modal (Simplified) */}
      <AnimatePresence>
         {showPaymentModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setShowPaymentModal(false)}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm"
               />
               <motion.div
                  initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                  className="bg-white w-full max-w-md rounded-2xl shadow-2xl z-10 p-6"
               >
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Select Payment Method</h2>
                  <div className="space-y-3">
                     {['Credit / Debit Card', 'Net Banking', 'UPI / QR Code', 'Wallet'].map(method => (
                        <button key={method} className="w-full p-4 border border-gray-200 rounded-xl flex items-center justify-between hover:border-brand-dark2 hover:bg-purple-50 transition-all group">
                           <span className="font-medium text-gray-700 group-hover:text-brand-dark2">{method}</span>
                           <ChevronRight size={18} className="text-gray-400 group-hover:text-brand-dark2" />
                        </button>
                     ))}
                  </div>
                  <button 
                     onClick={() => setShowPaymentModal(false)}
                     className="mt-6 w-full py-2 text-gray-500 font-medium hover:text-gray-700"
                  >
                     Cancel
                  </button>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
};

// Simple Icon Component
const AwardIcon = () => (
   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
   </svg>
);

export default StudentFees;
