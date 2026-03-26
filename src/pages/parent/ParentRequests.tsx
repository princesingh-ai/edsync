import React from 'react';
import { motion } from 'framer-motion';
import { FileQuestion, CheckCircle, Clock, XCircle, Plus } from 'lucide-react';

const ParentRequests: React.FC = () => {
  const requests = [
    { id: 1, type: 'Leave Request', date: 'Sep 20, 2024', status: 'Approved', description: 'Family vacation' },
    { id: 2, type: 'Teacher Appointment', date: 'Sep 25, 2024', status: 'Pending', description: 'Discuss math grades' },
    { id: 3, type: 'Document Request', date: 'Oct 01, 2024', status: 'Rejected', description: 'Transcript copy' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FileQuestion className="text-brand-dark1" size={24} /> Requests
        </h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-brand-dark1 text-white rounded-xl hover:bg-brand-dark2 transition-colors shadow-lg shadow-brand-dark1/20 font-bold text-sm">
          <Plus size={18} /> New Request
        </button>
      </div>

      <div className="space-y-4">
        {requests.map((req, idx) => (
          <motion.div 
            key={req.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${
                req.status === 'Approved' ? 'bg-green-50 text-green-600' :
                req.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                'bg-red-50 text-red-600'
              }`}>
                {req.status === 'Approved' ? <CheckCircle size={24} /> :
                 req.status === 'Pending' ? <Clock size={24} /> :
                 <XCircle size={24} />}
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-lg">{req.type}</h3>
                <p className="text-sm text-gray-500 mt-1">{req.description}</p>
                <p className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-wide">{req.date}</p>
              </div>
            </div>
            
            <div className={`px-4 py-2 rounded-xl text-sm font-bold border ${
              req.status === 'Approved' ? 'bg-green-50 text-green-600 border-green-100' :
              req.status === 'Pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
              'bg-red-50 text-red-600 border-red-100'
            }`}>
              {req.status}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ParentRequests;
