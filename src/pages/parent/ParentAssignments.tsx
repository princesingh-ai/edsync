import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const ParentAssignments: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted'>('all');

  const assignments = [
    { id: 1, title: 'Math Problem Set 4', subject: 'Mathematics', due: 'Oct 10, 2024', status: 'Pending', color: 'blue' },
    { id: 2, title: 'History Essay: Civil War', subject: 'History', due: 'Oct 12, 2024', status: 'Pending', color: 'orange' },
    { id: 3, title: 'Physics Lab Report', subject: 'Science', due: 'Oct 05, 2024', status: 'Submitted', color: 'green', grade: 'A' },
    { id: 4, title: 'English Book Review', subject: 'English', due: 'Oct 01, 2024', status: 'Submitted', color: 'purple', grade: 'B+' },
    { id: 5, title: 'Art Project: Perspective', subject: 'Art', due: 'Oct 08, 2024', status: 'Late', color: 'red' },
  ];

  const filteredAssignments = filter === 'all' 
    ? assignments 
    : assignments.filter(a => a.status.toLowerCase() === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FileText size={24} className="text-brand-dark1" /> Assignments
        </h1>
        <div className="flex bg-gray-50 p-1 rounded-xl">
          {['All', 'Pending', 'Submitted'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f.toLowerCase() as any)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                filter === f.toLowerCase() ? 'bg-white text-brand-dark1 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssignments.map((assignment, idx) => (
          <motion.div
            key={assignment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-1.5 h-full bg-${assignment.color}-500`}></div>
            
            <div className="flex justify-between items-start mb-3 pl-3">
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-${assignment.color}-50 text-${assignment.color}-600`}>
                {assignment.subject}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-bold border ${
                assignment.status === 'Submitted' ? 'bg-green-50 text-green-600 border-green-100' :
                assignment.status === 'Pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                'bg-red-50 text-red-600 border-red-100'
              }`}>
                {assignment.status}
              </span>
            </div>
            
            <div className="pl-3 mb-4">
              <h3 className="font-bold text-gray-800 text-lg mb-1 group-hover:text-brand-dark1 transition-colors">{assignment.title}</h3>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                <Calendar size={14} /> Due: {assignment.due}
              </div>
            </div>
            
            <div className="pl-3 pt-4 border-t border-gray-50 flex justify-between items-center">
              {assignment.grade ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-400 uppercase">Grade</span>
                  <span className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-700 font-bold rounded-lg text-sm">
                    {assignment.grade}
                  </span>
                </div>
              ) : (
                <div className="text-xs font-bold text-gray-400 flex items-center gap-1">
                  <Clock size={14} /> {assignment.status === 'Late' ? 'Overdue' : 'Due Soon'}
                </div>
              )}
              
              <button className="px-4 py-2 bg-gray-50 text-gray-600 font-bold rounded-lg text-xs hover:bg-brand-dark1 hover:text-white transition-colors">
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ParentAssignments;
