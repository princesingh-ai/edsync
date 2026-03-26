import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Megaphone, 
  Clock,
  TrendingUp
} from 'lucide-react';

const ParentHome: React.FC = () => {
  const { selectedStudent } = useOutletContext<{ selectedStudent: string }>();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome, Mr. Doe! 👋</h1>
          <p className="text-gray-500 mt-2">Here's a quick overview of <span className="font-bold text-brand-dark1">{selectedStudent}'s</span> activity.</p>
        </div>
        <div className="flex gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-gray-400 uppercase">Current Term</p>
            <p className="text-lg font-bold text-gray-800">Fall 2024</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Overview Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Today's Schedule", value: "4 Classes", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Pending Tasks", value: "2 Assignments", icon: FileText, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Attendance", value: "95%", icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
          { label: "Upcoming Exam", value: "In 3 Days", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Calendar size={20} className="text-brand-dark1" /> Today's Schedule
          </h2>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {[
              { time: "09:00 AM", subject: "Mathematics", teacher: "Mr. Smith", room: "Room 101", status: "Completed" },
              { time: "11:00 AM", subject: "Science", teacher: "Mrs. Davis", room: "Lab 2", status: "In Progress" },
              { time: "02:00 PM", subject: "English", teacher: "Ms. Wilson", room: "Room 204", status: "Upcoming" },
            ].map((cls, idx) => (
              <div key={idx} className="flex items-center p-6 border-b border-gray-50 last:border-none hover:bg-gray-50 transition-colors">
                <div className="w-24 text-sm font-bold text-gray-500">{cls.time}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{cls.subject}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {cls.teacher} • {cls.room}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  cls.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' :
                  cls.status === 'In Progress' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                  'bg-gray-50 text-gray-500 border-gray-100'
                }`}>
                  {cls.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Megaphone size={20} className="text-brand-dark1" /> Recent Updates
          </h2>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            {[
              { title: "School Picnic", date: "Oct 15", type: "Event", desc: "Annual school picnic to the zoo." },
              { title: "Math Test Results", date: "Yesterday", type: "Academic", desc: "Results for Chapter 4 test are out." },
              { title: "Fee Reminder", date: "2 days ago", type: "Admin", desc: "Tuition fees for Term 2 due soon." },
            ].map((update, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                   update.type === 'Event' ? 'bg-purple-500' :
                   update.type === 'Academic' ? 'bg-blue-500' : 'bg-orange-500'
                }`}></div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">{update.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{update.desc}</p>
                  <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase">{update.date}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-3 text-sm font-bold text-gray-500 hover:text-brand-dark1 hover:bg-gray-50 rounded-xl transition-colors border border-dashed border-gray-200 hover:border-brand-dark1">
              View All Announcements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentHome;
