import React from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  CheckCircle, 
  MessageCircle,
  AlertCircle,
  Clock,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { useData } from '../../context/DataContext';

const ParentDashboard: React.FC = () => {
  const { selectedStudent } = useOutletContext<{ selectedStudent: string }>();
  const { state } = useData();
  const navigate = useNavigate();

  // Dynamic values
  const currentGpa = state.performanceTrends[state.performanceTrends.length - 1].gpa;
  const previousGpa = state.performanceTrends.length > 1 ? state.performanceTrends[state.performanceTrends.length - 2].gpa : currentGpa;
  const trend = (currentGpa - previousGpa).toFixed(1);
  const trendSign = parseFloat(trend) > 0 ? '+' : '';

  const completedAssignments = state.assignments.filter(a => a.status === 'Completed').length;
  const totalAssignments = state.assignments.length;
  const pendingAssignments = totalAssignments - completedAssignments;

  return (
    <div className="space-y-6 pb-6 mt-2 max-w-7xl mx-auto">
      {/* Compact Header & Profile Summary */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white px-6 py-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-dark1/10 rounded-full flex items-center justify-center text-xl font-bold text-brand-dark1">
             {selectedStudent.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">{state.profile.name}</h1>
            <div className="flex items-center gap-3 text-sm text-gray-500 font-medium mt-0.5">
               <span>{state.profile.program}</span>
               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
               <span>Roll: {state.profile.rollNo}</span>
               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
               <span>Advisor: {state.profile.advisor}</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
           <span className="px-3 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded-lg border border-green-100 flex items-center gap-1.5">
              <CheckCircle size={14} /> Academic Status: Excellent
           </span>
        </div>
      </motion.div>

      {/* KPI Row (Dense) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Current GPA', value: currentGpa.toString(), target: '/4.0', trend: `${trendSign}${trend}`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Attendance', value: `${state.attendanceContext.overallRate}%`, target: '', trend: 'Current', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Assignments', value: completedAssignments.toString(), target: `/${totalAssignments} Done`, trend: `${pendingAssignments} Pending`, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Next Fee Due', value: `$${state.fees.due}`, target: ' Soon', trend: state.fees.due > 0 ? 'Pending' : 'Cleared', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative group cursor-pointer hover:border-gray-200 transition-colors"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{stat.label}</span>
              <div className={`p-1.5 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={16} />
              </div>
            </div>
            <div className="flex items-baseline gap-1">
               <h3 className="text-2xl font-bold text-gray-800 leading-none">{stat.value}</h3>
               <span className="text-xs text-gray-400 font-medium">{stat.target}</span>
            </div>
            <div className={`text-[10px] font-bold mt-2 ${stat.trend.includes('Pending') || stat.trend === 'Soon' ? 'text-orange-500' : 'text-green-500'}`}>
               {stat.trend}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Analytics Area (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Performance Trend Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2 uppercase tracking-wide">
                 Academic Performance Trend
               </h2>
               <button onClick={() => navigate('/parent/analytics')} className="text-xs font-bold text-brand-dark1 hover:text-brand-dark2 flex items-center">
                 Full Analytics <ChevronRight size={14} />
               </button>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={state.performanceTrends} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#60017C" stopOpacity={0.2}/>
                       <stop offset="95%" stopColor="#60017C" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} dy={5} />
                   <YAxis domain={[3.0, 4.0]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} />
                   <RechartsTooltip 
                     contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', fontSize: '12px' }}
                   />
                   <Area type="monotone" dataKey="gpa" stroke="#60017C" strokeWidth={2} fillOpacity={1} fill="url(#colorGpa)" />
                 </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Recent Grades (Compact List) */}
             <motion.div 
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
             >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Latest Grades</h2>
                </div>
                <div className="space-y-3">
                  {state.grades.slice(0,4).map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-[var(--border-subtle)] last:border-0 last:pb-0 hover:bg-gray-100/40 dark:hover:bg-[var(--surface-raised)] transition-colors px-2 -mx-2 rounded-lg">
                      <div>
                        <h4 className="font-bold text-gray-800 text-xs">{item.course}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-gray-500">
                           <span>Total: {item.total}</span>
                        </div>
                      </div>
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        item.grade.startsWith('A') ? 'bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400' : 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                      }`}>
                        {item.grade}
                      </div>
                    </div>
                  ))}
                </div>
             </motion.div>

             {/* Attendance Snapshot */}
             <motion.div 
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
             >
               <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Attendance Snapshot</h2>
                  <button onClick={() => navigate('/parent/attendance')} className="text-xs font-bold text-brand-dark1 hover:text-brand-dark2 flex items-center">
                    Details <ChevronRight size={14} />
                  </button>
               </div>
               <div className="space-y-4">
                 {state.attendanceContext.subjectBreakdown.slice(0,3).map((data, idx) => (
                   <div key={idx} className="flex items-center gap-3">
                     <span className="w-12 text-xs font-medium text-gray-500 truncate">{data.subject}</span>
                     <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${data.percentage}%` }}
                         transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                         className={`h-full rounded-full ${data.percentage >= 90 ? 'bg-green-500' : 'bg-orange-500'}`} 
                       />
                     </div>
                     <span className="w-8 text-right text-xs font-bold text-gray-700">{data.percentage}%</span>
                   </div>
                 ))}
                 
                 <div className="mt-5 p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-3 text-sm">
                    <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
                       <Clock size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-xs">Late Arrival (1h)</p>
                      <p className="text-[10px] text-gray-500">Nov 05, 2024</p>
                    </div>
                 </div>
               </div>
             </motion.div>
          </div>
        </div>

        {/* Sidebar (1/3 width) - Communication & Alerts */}
        <div className="space-y-6">
          {/* Action Required Alert */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-orange-50 p-4 rounded-2xl border border-orange-100"
          >
            <div className="flex items-start gap-3">
               <AlertCircle size={18} className="text-orange-600 shrink-0 mt-0.5" />
               <div>
                  <h3 className="text-sm font-bold text-orange-800 mb-1">Action Required</h3>
                  <p className="text-xs text-orange-700 leading-relaxed mb-3">
                    Science Museum trip permission slip pending signature.
                  </p>
                  <button 
                    onClick={() => navigate('/parent/requests')}
                    className="px-3 py-1.5 bg-white text-orange-600 text-xs font-bold rounded-lg shadow-sm hover:shadow transition-shadow w-full"
                  >
                    Review & Sign
                  </button>
               </div>
            </div>
          </motion.div>

          {/* Compact Messages Feed */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[calc(100%-110px)]"
          >
             <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
                   Teacher Inbox <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">1 New</span>
                </h2>
             </div>
             <div className="flex-1 space-y-3 overflow-y-auto pr-1">
               {[
                 { sender: "Mrs. Davis", sub: "Science", preview: "Alex is doing great in the new chemistry topic...", time: "10:30 AM", unread: true },
                 { sender: "Mr. Smith", sub: "Math", preview: "Please see the attached syllabus for Term 2...", time: "Yesterday", unread: false },
                 { sender: "Admin", sub: "School", preview: "Fee receipt for Term 1 has been generated.", time: "Monday", unread: false },
               ].map((msg, idx) => (
                 <div key={idx} className={`p-3 rounded-xl border transition-colors cursor-pointer group ${msg.unread ? 'bg-blue-50/50 border-blue-100 dark:bg-blue-500/10 dark:border-blue-500/30' : 'bg-transparent border-gray-100 dark:border-[var(--border-subtle)] hover:bg-gray-100/40 dark:hover:bg-[var(--surface-raised)]'}`}>
                   <div className="flex justify-between items-start mb-1">
                     <div className="flex items-center gap-2">
                        {msg.unread && <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></span>}
                        <span className={`font-bold text-xs group-hover:text-brand-dark1 transition-colors ${msg.unread ? 'text-gray-900' : 'text-gray-700'}`}>{msg.sender}</span>
                        <span className="text-[10px] text-gray-400">({msg.sub})</span>
                     </div>
                     <span className="text-[9px] font-bold text-gray-400">{msg.time}</span>
                   </div>
                   <p className="text-xs text-gray-500 truncate mt-1">{msg.preview}</p>
                 </div>
               ))}
             </div>
             
             <button 
               onClick={() => navigate('/parent/messages')}
               className="w-full mt-4 py-2 text-xs font-bold text-brand-dark1 bg-brand-dark1/5 hover:bg-brand-dark1/10 rounded-xl transition-colors flex items-center justify-center gap-2"
             >
               <MessageCircle size={14} /> Open Inbox
             </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
