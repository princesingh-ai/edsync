import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  BarChart2, 
  Award, 
  BookOpen, 
  CheckCircle,
  Activity,
  ChevronDown
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { useData } from '../../context/DataContext';

const ParentAnalytics: React.FC = () => {
  const { state } = useData();
// (Replaced by Context)

  const subjectScores = state.grades.map(g => ({
    subject: g.course,
    score: g.total,
    classAvg: Math.max(60, g.total - 5) // Mock class avg for visual
  }));

  const completedAssignments = state.assignments.filter(a => a.status === 'Completed').length;
  const pendingAssignments = state.assignments.filter(a => a.status === 'Pending').length;
  const lateAssignments = state.assignments.filter(a => a.status === 'Late').length;

  const assignmentStatus = [
    { name: 'Completed', value: completedAssignments, color: '#22c55e' },
    { name: 'Pending', value: pendingAssignments, color: '#f97316' },
    { name: 'Late', value: lateAssignments, color: '#ef4444' },
  ];
  
  const assignmentRate = Math.round((completedAssignments / state.assignments.length) * 100) || 0;
  const totalCredits = state.grades.length * 3; // Mock 3 credits per course
  
  const currentGpa = state.performanceTrends[state.performanceTrends.length - 1].gpa;
  const previousGpa = state.performanceTrends.length > 1 ? state.performanceTrends[state.performanceTrends.length - 2].gpa : currentGpa;
  const trend = (currentGpa - previousGpa).toFixed(1);
  const trendSign = parseFloat(trend) > 0 ? '+' : '';

  return (
    <div className="space-y-6 pb-6 mt-2 max-w-7xl mx-auto">
      {/* Compact Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white px-6 py-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div className="flex items-center gap-3">
           <div className="p-2 bg-brand-dark1/10 text-brand-dark1 rounded-lg">
              <Activity size={22} />
           </div>
           <div>
             <h1 className="text-xl font-bold text-gray-800">Student Analytics - {state.profile.name}</h1>
             <p className="text-xs text-gray-500 mt-0.5">Comprehensive insights into academic progress.</p>
           </div>
        </div>
        <div className="flex gap-3">
           <button className="px-4 py-2 bg-gray-50 text-gray-700 text-xs font-bold rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors flex items-center gap-2">
              {state.profile.semester} <ChevronDown size={14} />
           </button>
           <button className="px-4 py-2 bg-brand-dark1 text-white text-xs font-bold rounded-lg hover:bg-brand-dark2 transition-colors shadow-sm">
              Export PDF
           </button>
        </div>
      </motion.div>

      {/* KPI Headline Cards (Dense) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: 'Current GPA', value: currentGpa.toString(), sub: `${trendSign}${trend} from last month`, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
          { title: 'Class Rank', value: '4th', sub: 'Top 5%', icon: Award, color: 'text-yellow-600', bg: 'bg-yellow-100' },
          { title: 'Assignment Rate', value: `${assignmentRate}%`, sub: `${completedAssignments}/${state.assignments.length} Completed`, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
          { title: 'Total Credits', value: totalCredits.toString(), sub: 'On track to graduate', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
          >
             <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide truncate pr-2">{stat.title}</span>
                <div className={`p-1.5 rounded-md ${stat.bg} ${stat.color} shrink-0`}>
                   <stat.icon size={14} />
                </div>
             </div>
             <div>
                <h3 className="text-2xl font-bold text-gray-800 leading-none">{stat.value}</h3>
                <p className="text-[10px] text-gray-400 mt-1 font-medium">{stat.sub}</p>
             </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Trend Chart (Spans 2 columns, Compact Vertical) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
              <TrendingUp size={16} className="text-brand-dark1" /> Performance vs Average
            </h2>
          </div>
          <div className="h-[220px] w-full mt-2">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={state.performanceTrends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} dy={5} />
                 <YAxis domain={[2.0, 4.0]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} />
                 <RechartsTooltip 
                   contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', fontSize: '12px', padding: '6px 10px' }}
                 />
                 <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                 <Line type="monotone" name="Alex's GPA" dataKey="gpa" stroke="#60017C" strokeWidth={2.5} dot={{ r: 3, fill: '#60017C' }} activeDot={{ r: 5 }} />
                 <Line type="monotone" name="Class Avg" dataKey="avg" stroke="#9CA3AF" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Assignment Completion Pie Chart (Compact) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
        >
          <div className="mb-2">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
              <CheckCircle size={16} className="text-brand-dark1" /> Assignment Status
            </h2>
          </div>
          <div className="h-[180px] relative -mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assignmentStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {assignmentStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', fontSize: '12px', padding: '4px 8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-gray-800">{assignmentRate}%</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-50">
             {assignmentStatus.map((status, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                   <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: status.color }}></div>
                      <span className="font-medium text-gray-600">{status.name}</span>
                   </div>
                   <span className="font-bold text-gray-800 bg-gray-50 px-2 py-0.5 rounded-md">{status.value}</span>
                </div>
             ))}
          </div>
        </motion.div>

        {/* Subject Comparison Chart (Spans Full Width, Compact Height) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 bg-white p-5 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
              <BarChart2 size={16} className="text-brand-dark1" /> Subject-wise Score Analysis
            </h2>
          </div>
          <div className="h-[220px] w-full mt-2">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={subjectScores} margin={{ top: 10, right: 10, left: -25, bottom: 0 }} barGap={4} barCategoryGap="20%">
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                 <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} dy={5} />
                 <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 11}} />
                 <RechartsTooltip 
                   cursor={{ fill: '#F3F4F6', opacity: 0.5 }}
                   contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', fontSize: '12px', padding: '6px 10px' }}
                 />
                 <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                 <Bar dataKey="score" name="Alex's Score" fill="#60017C" radius={[4, 4, 0, 0]} maxBarSize={32} />
                 <Bar dataKey="classAvg" name="Class Avg" fill="#D1D5DB" radius={[4, 4, 0, 0]} maxBarSize={32} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParentAnalytics;
