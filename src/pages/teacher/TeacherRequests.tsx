import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock, FileText, User } from 'lucide-react';

const TeacherRequests: React.FC = () => {
  const requests = [
    { id: 1, student: 'Alice Johnson', type: 'Assignment Extension', reason: 'Medical emergency', date: 'Oct 5, 2024', status: 'Pending' },
    { id: 2, student: 'Bob Smith', type: 'Leave Request', reason: 'Family event', date: 'Oct 4, 2024', status: 'Approved' },
    { id: 3, student: 'Charlie Brown', type: 'Grade Review', reason: 'Re-evaluation of Q3', date: 'Oct 3, 2024', status: 'Rejected' },
    { id: 4, student: 'Diana Prince', type: 'Assignment Extension', reason: 'Internet outage', date: 'Oct 6, 2024', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Pending Requests', value: '5', color: 'orange' },
          { label: 'Approved This Month', value: '12', color: 'green' },
          { label: 'Rejected This Month', value: '3', color: 'red' },
        ].map((stat, idx) => (
          <div key={idx} className={`bg-${stat.color}-50 p-6 rounded-2xl border border-${stat.color}-100 flex items-center justify-between`}>
            <div>
              <h3 className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</h3>
              <p className={`text-sm font-bold text-${stat.color}-400`}>{stat.label}</p>
            </div>
            <div className={`p-3 rounded-full bg-white text-${stat.color}-500 shadow-sm`}>
              <FileText size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 text-lg">Student Requests</h2>
          <div className="flex gap-2">
             <button className="px-3 py-1 text-sm font-bold text-brand-dark1 bg-purple-50 rounded-lg">All</button>
             <button className="px-3 py-1 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-lg">Pending</button>
             <button className="px-3 py-1 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-lg">History</button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-100">
          {requests.map((req, idx) => (
            <motion.div 
              key={req.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 hover:bg-gray-50 transition-colors flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
            >
              <div className="flex items-start gap-4">
                <div className={`mt-1 p-2 rounded-full ${
                  req.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                  req.status === 'Approved' ? 'bg-green-100 text-green-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {req.status === 'Pending' ? <Clock size={20} /> :
                   req.status === 'Approved' ? <CheckCircle size={20} /> :
                   <XCircle size={20} />}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{req.type}</h4>
                  <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
                    <User size={14} /> {req.student} • <Clock size={14} /> {req.date}
                  </p>
                  <p className="mt-2 text-gray-600 bg-gray-50 p-3 rounded-xl text-sm border border-gray-100 inline-block">
                    Reason: "{req.reason}"
                  </p>
                </div>
              </div>
              
              {req.status === 'Pending' && (
                <div className="flex gap-3 w-full md:w-auto mt-2 md:mt-0">
                  <button className="flex-1 md:flex-none px-4 py-2 bg-green-50 text-green-600 font-bold rounded-xl hover:bg-green-100 transition-colors border border-green-200">
                    Approve
                  </button>
                  <button className="flex-1 md:flex-none px-4 py-2 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors border border-red-200">
                    Reject
                  </button>
                </div>
              )}
              
              {req.status !== 'Pending' && (
                 <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border ${
                    req.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'
                 }`}>
                    {req.status}
                 </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherRequests;
