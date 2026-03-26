import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  TrendingUp, Users, BookOpen, Clock, AlertTriangle,
  ChevronDown, Search, Filter, MessageSquare, Calendar,
  ArrowUpRight, ArrowDownRight, UserMinus, Star,
  Info, ExternalLink, Mail, User
} from 'lucide-react';

// --- MOCK DATA ---
const trendData = [
  { name: 'Week 1', avg: 75, median: 72, high: 95, low: 45 },
  { name: 'Week 2', avg: 78, median: 75, high: 98, low: 52 },
  { name: 'Week 3', avg: 72, median: 70, high: 92, low: 40 },
  { name: 'Week 4', avg: 80, median: 78, high: 96, low: 55 },
  { name: 'Week 5', avg: 85, median: 82, high: 99, low: 62 },
  { name: 'Week 6', avg: 82, median: 80, high: 97, low: 58 },
];

const assignmentData = [
  { name: 'Quiz 1', avg: 85, complexity: 'Easy' },
  { name: 'Lab 2', avg: 74, complexity: 'Medium' },
  { name: 'Project Alpha', avg: 91, complexity: 'Hard' },
  { name: 'Quiz 2', avg: 65, complexity: 'Hard' },
  { name: 'Lab 3', avg: 82, complexity: 'Medium' },
];

const gradeDistData = [
  { name: 'A Grade', value: 30, color: '#10B981' },
  { name: 'B Grade', value: 45, color: '#3B82F6' },
  { name: 'C Grade', value: 15, color: '#F59E0B' },
  { name: 'D/F Grade', value: 10, color: '#EF4444' },
];

const TeacherAnalytics: React.FC = () => {
  const [course, setCourse] = useState('CS-401');
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  return (
    <div className="flex flex-col gap-8 pb-10 font-sans">

      {/* HEADER & GLOBAL FILTERS */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Academic Insights</h1>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-0.5">Performance Intelligence Center</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl border border-gray-100">
            <Filter size={14} className="text-gray-400" />
            <select
              value={course} onChange={(e) => setCourse(e.target.value)}
              className="bg-transparent text-xs font-black text-gray-700 outline-none"
            >
              <option value="CS-401">CS-401: Algorithms</option>
              <option value="CS-302">CS-302: Databases</option>
            </select>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-xl border border-gray-100">
            <Calendar size={14} className="text-gray-400" />
            <select
              value={timeRange} onChange={(e) => setTimeRange(e.target.value)}
              className="bg-transparent text-xs font-black text-gray-700 outline-none"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Current Semester</option>
            </select>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 bg-brand-dark1 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)] active:scale-[0.98] hover:-translate-y-[1px] hover:bg-brand-dark2">
            <ExternalLink size={14} /> Export Report
          </button>
        </div>
      </div>

      {/* SECTION 1: KEY PERFORMANCE METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Avg Class Score', value: '78%', delta: '+4.2%', trend: 'up', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Avg Attendance', value: '92%', delta: '-2.1%', trend: 'down', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Submission Rate', value: '85%', delta: 'Stable', trend: 'neutral', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Avg Study Time', value: '12h', delta: '+1.5h', trend: 'up', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:shadow-xl hover:translate-y-[-4px] hover:scale-[1.01] group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3.5 rounded-2xl ${stat.bg} ${stat.color} shadow-inner`}>
                <stat.icon size={22} />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg ${stat.trend === 'up' ? 'bg-green-100 text-green-700' :
                  stat.trend === 'down' ? 'bg-red-100 text-red-700' :
                    'bg-gray-100 text-gray-600'
                }`}>
                {stat.trend === 'up' && <ArrowUpRight size={12} />}
                {stat.trend === 'down' && <ArrowDownRight size={12} />}
                {stat.delta}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 leading-none">{stat.value}</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* SECTION 2 & 3: TRENDS & STUDENT INSIGHTS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Class Performance Trends */}
        <div className="xl:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative group">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">Grade Spectrum Analysis</h2>
              <p className="text-xs font-bold text-gray-400 mt-0.5">Visualizing the performance spread across cohorts</p>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              {[
                { label: 'High', color: '#10B981' },
                { label: 'Avg', color: '#60017C' },
                { label: 'Median', color: '#3B82F6' },
                { label: 'Low', color: '#EF4444' }
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                  <span className="text-[10px] font-black uppercase text-gray-400">{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.1} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
                  <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#60017C" stopOpacity={0.1} /><stop offset="95%" stopColor="#60017C" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: '700' }} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: '700' }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', padding: '15px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}
                  animationDuration={200}
                />
                <Area type="monotone" dataKey="high" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorHigh)" />
                <Area type="monotone" dataKey="avg" stroke="#60017C" strokeWidth={3} fillOpacity={1} fill="url(#colorAvg)" />
                <Line type="monotone" dataKey="median" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                <Line type="monotone" dataKey="low" stroke="#EF4444" strokeWidth={2} dot={true} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student Performance Mini-Lists */}
        <div className="flex flex-col gap-6">
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Star size={14} className="text-yellow-500" /> Top Performers</h3>
            <div className="space-y-4">
              {[
                { name: 'Alice Johnson', score: '95%', id: 'ST-001' },
                { name: 'Bob Smith', score: '93%', id: 'ST-002' },
              ].map(s => (
                <div key={s.id} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-green-50 text-green-600 flex items-center justify-center font-black text-xs">{s.name.charAt(0)}</div>
                    <div><p className="text-sm font-black text-gray-900">{s.name}</p><p className="text-[9px] font-bold text-gray-400">CGPA: 3.9</p></div>
                  </div>
                  <span className="text-sm font-black text-brand-dark1 px-2.5 py-1 bg-brand-dark1/5 rounded-lg">{s.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2"><UserMinus size={14} className="text-red-500" /> Needing Attention</h3>
            <div className="space-y-4">
              {[
                { name: 'Charlie Brown', score: '58%', attendance: '63%' },
                { name: 'Evan Wright', score: '61%', attendance: '70%' },
              ].map(s => (
                <div key={s.name} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-black text-xs">{s.name.charAt(0)}</div>
                    <div><p className="text-sm font-black text-gray-900">{s.name}</p><p className="text-[9px] font-bold text-gray-400">Score: {s.score} • Att: {s.attendance}</p></div>
                  </div>
                  <button className="p-2 bg-gray-50 text-gray-400 rounded-xl hover:text-brand-dark1 hover:bg-brand-dark1/5 transition-all"><Mail size={14} /></button>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-[10px] font-black text-gray-400 uppercase hover:text-brand-dark1 transition-all border-t border-dashed border-gray-100 pt-4">Expand Roster <ChevronDown size={14} className="inline ml-1" /></button>
          </div>
        </div>
      </div>

      {/* SECTION 4 & 5: ASSIGNMENT ANALYTICS & RISK ALERTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Assignment Performance Bar Chart */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">Assignment Analytics</h2>
              <p className="text-xs font-bold text-gray-400 mt-0.5">Average scores across recent tasks</p>
            </div>
            <BookOpen size={24} className="text-purple-200" />
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={assignmentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8f8f8" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: '800' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: '800' }} />
                <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                <Bar dataKey="avg" radius={[10, 10, 10, 10]} barSize={24}>
                  {assignmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.avg < 70 ? '#EF4444' : '#60017C'} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-gray-50 pt-6">
            <div className="text-center">
              <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Most Difficult</p>
              <p className="text-xs font-black text-red-600">Quiz 2 (65%)</p>
            </div>
            <div className="text-center border-x border-gray-50">
              <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Highest Score</p>
              <p className="text-xs font-black text-green-600">Project Alpha (91%)</p>
            </div>
            <div className="text-center">
              <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Late Submissions</p>
              <p className="text-xs font-black text-orange-600">12.5% Average</p>
            </div>
          </div>
        </div>

        {/* RISK & INTERVENTION ALERTS */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-red-100 bg-red-50/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10 rotate-12 transition-transform duration-700 hover:rotate-45"><AlertTriangle size={80} className="text-red-500" /></div>

          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 shadow-sm"><AlertTriangle size={20} /></div>
            <div>
              <h2 className="text-lg font-black text-gray-900 tracking-tight">Risk & Intervention</h2>
              <p className="text-xs font-bold text-red-500">3 students requires immediate attention</p>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            {[
              { name: 'Charlie Brown', reason: 'Score below 60% & Low Attendance', icon: User, color: 'text-red-600', bg: 'bg-red-50' },
              { name: 'Evan Wright', reason: '3 Missing Assignments in 14 days', icon: User, color: 'text-orange-600', bg: 'bg-orange-50' },
              { name: 'Sarah Miller', reason: 'Significant performance decline (-15%)', icon: User, color: 'text-yellow-600', bg: 'bg-yellow-50' }
            ].map((alert, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm gap-4 transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:shadow-xl hover:translate-y-[-2px] hover:scale-[1.01] hover:border-red-200">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${alert.bg} ${alert.color} flex items-center justify-center font-black text-sm transition-transform group-hover:scale-110`}>{alert.name.charAt(0)}</div>
                  <div>
                    <p className="text-sm font-black text-gray-900">{alert.name}</p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">{alert.reason}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex-1 md:flex-none px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-[120ms] active:scale-[0.98] hover:bg-gray-100 border border-gray-100">Meeting</button>
                  <button className="p-2.5 bg-brand-dark1 text-white rounded-xl shadow-md shadow-brand-dark1/20 transition-all duration-[120ms] active:scale-[0.98] hover:bg-brand-dark2"><Mail size={16} /></button>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 py-3.5 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-gray-900/10 hover:bg-black transition-all">
            Launch Intervention Wizard
          </button>
        </div>
      </div>

    </div>
  );
};

export default TeacherAnalytics;
