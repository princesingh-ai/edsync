import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, BookOpen, FileText, Calendar, 
  TrendingUp, Activity, Target,
  BarChart2, CheckCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
const TeacherDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState('This Term');

  // --- MOCK ANALYTICS DATA ---
  const attendanceTrends = [
    { week: 'W1', attendance: 92, target: 85 },
    { week: 'W2', attendance: 95, target: 85 },
    { week: 'W3', attendance: 89, target: 85 },
    { week: 'W4', attendance: 86, target: 85 },
    { week: 'W5', attendance: 94, target: 85 },
    { week: 'W6', attendance: 96, target: 85 },
  ];

  const coursePerformance = [
    { name: 'CS-301', avgScore: 82, completion: 94 },
    { name: 'CS-302', avgScore: 76, completion: 88 },
    { name: 'CS-304', avgScore: 89, completion: 98 },
    { name: 'CS-401', avgScore: 71, completion: 82 },
  ];

  const engagementData = [
    { day: 'Mon', discussions: 12, submissions: 45 },
    { day: 'Tue', discussions: 18, submissions: 32 },
    { day: 'Wed', discussions: 25, submissions: 68 },
    { day: 'Thu', discussions: 14, submissions: 22 },
    { day: 'Fri', discussions: 32, submissions: 95 }, // Deadline day
  ];

  const gradeDistribution = [
    { grade: 'A', count: 42, fill: '#10B981' },
    { grade: 'B', count: 56, fill: '#3B82F6' },
    { grade: 'C', count: 28, fill: '#F59E0B' },
    { grade: 'D', count: 12, fill: '#EF4444' },
    { grade: 'F', count: 4, fill: '#DC2626' },
  ];

  // Helper for KPI styling
  const sparklineData = [10, 25, 15, 35, 30, 45, 40].map((v, i) => ({ val: v, i }));

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10 font-sans">
      
      {/* ── 1. HEADER & GLOBAL FILTERS ─────────────────────────────────── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart2 className="text-brand-dark1" /> Teacher Analytics Center
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Deep insights into student performance, engagement, and attendance.</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-auto">
            <select 
              value={timeRange} onChange={(e) => setTimeRange(e.target.value)}
              className="appearance-none w-full pl-4 pr-10 py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl font-semibold text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all cursor-pointer shadow-sm"
            >
              <option>This Term</option>
              <option>Last Term</option>
              <option>Academic Year</option>
            </select>
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none text-[10px]">▼</span>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-brand-dark1 text-white text-sm font-bold rounded-xl hover:bg-brand-dark2 transition-all shadow-md active:scale-95 whitespace-nowrap">
            Generate Report
          </button>
        </div>
      </div>

      {/* ── 2. HIGH-LEVEL KPI METRICS ──────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Enrolled', value: '142', sub: 'Across 4 active courses', icon: Users, color: 'text-brand-dark1', bg: 'bg-brand-dark1/10', sparkColor: '#8F00FC' },
          { label: 'Avg Attendance', value: '92%', sub: '+2.4% vs last term', icon: Calendar, color: 'text-green-600', bg: 'bg-green-50', sparkColor: '#10B981' },
          { label: 'Avg Course Score', value: '79.5', sub: 'Consistent B average', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50', sparkColor: '#3B82F6' },
          { label: 'Submissions Rate', value: '94%', sub: 'Based on 450 assignments', icon: FileText, color: 'text-orange-600', bg: 'bg-orange-50', sparkColor: '#F59E0B' },
        ].map((stat, idx) => (
          <motion.div
            key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-4">
               <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.bg} ${stat.color}`}>
                     <stat.icon size={20} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 leading-tight">{stat.value}</h3>
               </div>
               <div className="w-16 h-10 opacity-60">
                 <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={sparklineData}>
                     <Line type="monotone" dataKey="val" stroke={stat.sparkColor} strokeWidth={2} dot={false} isAnimationActive={false} />
                   </LineChart>
                 </ResponsiveContainer>
               </div>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className="text-[10px] font-semibold text-gray-500 mt-1">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* ── 3. DETAILED ANALYTICS MODULES ────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Module A: Course Performance Comparison */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                <Target size={16} className="text-blue-500" /> Course Performance
              </h2>
              <p className="text-[10px] text-gray-400 font-bold mt-1">Average Score vs Completion Rate</p>
            </div>
            <div className="flex gap-4 text-[10px] uppercase font-bold text-gray-500">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-brand-dark1" /> Avg Score</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-300" /> Completion</span>
            </div>
          </div>
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coursePerformance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} domain={[0, 100]} />
                <RechartsTooltip 
                  cursor={{ fill: '#F3F4F6', opacity: 0.4 }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Bar dataKey="avgScore" fill="#8F00FC" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="completion" fill="#93C5FD" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Module B: Student Engagement Flow */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                <Activity size={16} className="text-green-500" /> Engagement Flow
              </h2>
              <p className="text-[10px] text-gray-400 font-bold mt-1">Weekly Submissions & Discussions</p>
            </div>
            <div className="flex gap-4 text-[10px] uppercase font-bold text-gray-500">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-400" /> Discussions</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-400" /> Submissions</span>
            </div>
          </div>
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Area type="monotone" dataKey="submissions" stackId="1" stroke="#34D399" fill="#10B981" fillOpacity={0.2} />
                <Area type="monotone" dataKey="discussions" stackId="1" stroke="#FBBF24" fill="#F59E0B" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Module C: Overall Grade Distribution */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
           <div className="flex justify-between items-center mb-6">
             <div>
               <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                 <CheckCircle size={16} className="text-orange-500" /> Grade Distribution
               </h2>
               <p className="text-[10px] text-gray-400 font-bold mt-1">Combined across all courses</p>
             </div>
           </div>
           <div className="flex-1 flex items-center gap-6">
              <div className="flex-1 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gradeDistribution} layout="vertical" margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} />
                    <YAxis dataKey="grade" type="category" axisLine={false} tickLine={false} tick={{ fill: '#111827', fontSize: 14, fontWeight: 800 }} width={40} />
                    <RechartsTooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                      {gradeDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/3 space-y-3">
                <div className="bg-orange-50/50 border border-orange-100 rounded-xl p-4">
                  <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider mb-1">Needs Support</p>
                  <p className="text-2xl font-bold text-gray-900">{gradeDistribution[3].count + gradeDistribution[4].count}</p>
                  <p className="text-xs text-gray-500 font-medium mt-1">Students below C grade</p>
                </div>
                <div className="bg-green-50/50 border border-green-100 rounded-xl p-4">
                  <p className="text-[10px] font-bold text-green-600 uppercase tracking-wider mb-1">Excelling</p>
                  <p className="text-2xl font-bold text-gray-900">{gradeDistribution[0].count}</p>
                  <p className="text-xs text-gray-500 font-medium mt-1">A-grade students</p>
                </div>
              </div>
           </div>
        </div>

        {/* Module D: Weekly Attendance Trends */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp size={16} className="text-brand-dark1" /> Attendance Insights
              </h2>
              <p className="text-[10px] text-gray-400 font-bold mt-1">Weekly running average vs 85% Target</p>
            </div>
             <div className="flex gap-4 text-[10px] uppercase font-bold text-gray-500">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-brand-dark1" /> Actual</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-gray-300" /> Target</span>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} dy={10} />
                <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 10, fontWeight: 600 }} ticks={[60, 70, 80, 90, 100]} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  cursor={{fill: 'transparent'}}
                  formatter={(value: any) => [`${value}%`, undefined]}
                />
                <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="attendance" stroke="#8F00FC" strokeWidth={3} dot={{ r: 4, fill: '#8F00FC', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};

export default TeacherDashboard;
