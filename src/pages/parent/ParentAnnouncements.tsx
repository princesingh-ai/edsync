import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Calendar, AlertTriangle, Info } from 'lucide-react';

const ParentAnnouncements: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Megaphone className="text-brand-dark1" size={24} /> Announcements
        </h1>
        <div className="flex gap-2">
           <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">All</button>
           <button className="px-4 py-2 text-sm font-bold text-brand-dark1 bg-purple-50 rounded-xl transition-colors">School</button>
           <button className="px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">Academic</button>
        </div>
      </div>

      <div className="space-y-6">
        {[
          { 
            title: "Annual Sports Day", 
            date: "Oct 20, 2024", 
            category: "Event", 
            content: "We are excited to announce that the Annual Sports Day will be held on October 20th. Parents are invited to attend and cheer for their children.",
            important: true 
          },
          { 
            title: "School Closed for Maintenance", 
            date: "Oct 15, 2024", 
            category: "Alert", 
            content: "Please be informed that the school will remain closed on October 15th for scheduled electrical maintenance work.",
            important: true 
          },
          { 
            title: "Parent-Teacher Meeting", 
            date: "Nov 05, 2024", 
            category: "Academic", 
            content: "The next PTM is scheduled for November 5th. Slots will be available for booking starting next week.",
            important: false 
          },
          { 
            title: "Library Fine Policy Update", 
            date: "Oct 01, 2024", 
            category: "Notice", 
            content: "The library fine policy has been updated. Late returns will now incur a fee of $1 per day.",
            important: false 
          },
        ].map((post, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-white p-6 rounded-3xl shadow-sm border ${post.important ? 'border-l-4 border-l-red-500 border-gray-100' : 'border-gray-100'} hover:shadow-md transition-all`}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${
                  post.category === 'Event' ? 'bg-purple-50 text-purple-600' :
                  post.category === 'Alert' ? 'bg-red-50 text-red-600' :
                  post.category === 'Academic' ? 'bg-blue-50 text-blue-600' :
                  'bg-gray-50 text-gray-600'
                }`}>
                  {post.category === 'Event' ? <Calendar size={20} /> :
                   post.category === 'Alert' ? <AlertTriangle size={20} /> :
                   <Info size={20} />}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                    {post.title}
                    {post.important && <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase tracking-wider">Important</span>}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">{post.date}</p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed pl-14">
              {post.content}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ParentAnnouncements;
