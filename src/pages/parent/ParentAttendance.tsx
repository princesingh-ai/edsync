import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, XCircle, AlertCircle, Clock, FileWarning, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { useData } from '../../context/DataContext';

const ParentAttendance: React.FC = () => {
  const { state } = useData();
// (Replaced by Context)

  return (
    <div className="space-y-6 pb-6 mt-2 max-w-7xl mx-auto">
      {/* Compact Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white px-6 py-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center gap-4"
      >
        <div className="flex items-center gap-3">
           <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <Calendar size={22} />
           </div>
           <div>
             <h1 className="text-xl font-bold text-gray-800">Attendance Overview</h1>
             <p className="text-xs text-gray-500 mt-0.5">Track daily presence, absences, and subject metrics.</p>
           </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
           <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
           <span className="text-sm font-bold text-gray-700">Currently in School</span>
        </div>
      </motion.div>

      {/* Overview Cards (Dense) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Overall Rate', value: `${state.attendanceContext.overallRate}%`, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
          { label: 'Total Absences', value: state.attendanceContext.totalAbsences.toString(), icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
          { label: 'Days Present', value: state.attendanceContext.daysPresent.toString(), icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
          { label: 'Tardies', value: state.attendanceContext.tardies.toString(), icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            className={`p-4 rounded-2xl shadow-sm border ${stat.border} flex flex-col relative group`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-xs font-bold uppercase tracking-wide ${stat.color}`}>{stat.label}</span>
              <div className={`p-1.5 rounded-lg bg-white bg-opacity-50 ${stat.color} shadow-sm`}>
                <stat.icon size={16} />
              </div>
            </div>
            <h3 className={`text-2xl font-bold leading-none ${stat.color}`}>{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
              Monthly Trend
            </h2>
          </div>
          <div className="h-[220px] w-full mt-2">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={state.attendanceContext.monthlyTrend} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                 <defs>
                   <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                     <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} dy={5} />
                 <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} />
                 <RechartsTooltip 
                   contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', fontSize: '12px' }}
                 />
                 <Area type="monotone" dataKey="attendance" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#colorAttendance)" />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Subject Breakdown Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
              Subject Breakdown
            </h2>
          </div>
          <div className="space-y-4">
            {state.attendanceContext.subjectBreakdown.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-end">
                   <h3 className="font-bold text-gray-700 text-xs">{item.subject}</h3>
                   <span className={`text-xs font-bold ${item.percentage >= 90 ? 'text-green-600' : item.percentage >= 80 ? 'text-orange-500' : 'text-red-500'}`}>
                     {item.percentage}%
                   </span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                    className={`h-full rounded-full ${item.percentage >= 90 ? 'bg-green-500' : item.percentage >= 80 ? 'bg-orange-400' : 'bg-red-500'}`}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                   <span>{item.attended} / {item.total} Days</span>
                   {(item.total - item.attended) > 0 && <span className="text-red-500">{item.total - item.attended} Absent</span>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Absences / Late Records (Dense List) */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
            Absence & Tardiness Log
          </h2>
        </div>
        
        <div className="divide-y divide-gray-50">
          {state.attendanceContext.records.map((record, idx) => (
            <div key={idx} className="px-5 py-3 flex flex-row items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                 <div className={`p-1.5 rounded-lg shrink-0 ${record.status === 'Excused' ? 'bg-blue-50 text-blue-500' : 'bg-red-50 text-red-500'}`}>
                    {record.status === 'Excused' ? <FileWarning size={16} /> : <AlertCircle size={16} />}
                 </div>
                 <div>
                    <h4 className="font-bold text-gray-800 text-sm">{record.reason}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-0.5">
                       <span>{record.date}</span>
                       <span className="w-0.5 h-0.5 bg-gray-300 rounded-full"></span>
                       <span>{record.type}</span>
                    </div>
                 </div>
              </div>
              <div>
                 <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                    record.status === 'Excused' ? 'bg-green-50 border border-green-100 text-green-600' : 'bg-red-50 border border-red-100 text-red-500'
                 }`}>
                    {record.status}
                 </span>
              </div>
            </div>
          ))}
          {state.attendanceContext.records.length === 0 && (
            <div className="p-8 text-center text-gray-500 text-sm font-medium">
              No recent absences recorded. Great job!
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ParentAttendance;
