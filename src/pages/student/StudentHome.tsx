import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
  AreaChart, Area, XAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import {
  Bell, Calendar, CheckCircle, TrendingUp, AlertTriangle,
  BookOpen, Video, FileText, Download, ChevronRight,
  MessageSquare, Zap, GraduationCap, MapPin, ArrowUpRight,
  Clock, Target, Flame, Star
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';

// ─── Static / semi-static page data ───────────────────────────────────────────
const todayClasses = [
  { id: 1, subject: 'Advanced Mathematics', start: '09:00', end: '10:30 AM', location: 'Room 301', professor: 'Dr. A. Smith', type: 'Lecture', online: false },
  { id: 2, subject: 'Computer Science Lab', start: '11:00', end: '12:30 PM', location: 'Lab 2', professor: 'Prof. L. Ray', type: 'Lab', online: false },
  { id: 3, subject: 'Physics Seminar', start: '14:00', end: '15:00 PM', location: 'Zoom', professor: 'Dr. Kumar', type: 'Online', online: true, link: 'https://zoom.us/j/123456' },
];

const upcomingDeadlines = [
  { id: 1, title: 'Calculus Problem Set', due: 'Today, 11:59 PM', subject: 'Math', urgency: 'high', type: 'Assignment' },
  { id: 2, title: 'Physics Mid-term Exam', due: 'Mar 10', subject: 'Science', urgency: 'medium', type: 'Exam' },
  { id: 3, title: 'CS Project Milestone', due: 'Mar 14', subject: 'CS', urgency: 'low', type: 'Project' },
];

const announcements = [
  { id: 1, title: 'Mid-term Schedule Released', date: '2h ago', content: 'Check the exam portal for updated dates.', tag: 'Academic' },
  { id: 2, title: 'Wi-Fi Maintenance Tonight', date: 'Today', content: 'Scheduled disruption 2 PM – 4 PM.', tag: 'Admin' },
  { id: 3, title: 'Guest Lecture: AI Trends', date: 'Yesterday', content: 'Register for the Friday session.', tag: 'Event' },
];

const nextEvents = [
  { id: 1, title: 'Coding Workshop', date: 'Mar 12', time: '10:00 AM', color: 'bg-purple-500' },
  { id: 2, title: 'Science Fair', date: 'Mar 20', time: '09:00 AM', color: 'bg-blue-500' },
];

const tagColors: Record<string, string> = {
  Academic: 'bg-blue-100 text-blue-700',
  Admin: 'bg-gray-100 text-gray-600',
  Event: 'bg-purple-100 text-purple-700',
};

const urgencyStyles: Record<string, { dot: string; badge: string; border: string }> = {
  high: { dot: 'bg-red-500', badge: 'bg-red-100 text-red-700', border: 'border-l-red-400' },
  medium: { dot: 'bg-orange-500', badge: 'bg-orange-100 text-orange-700', border: 'border-l-orange-400' },
  low: { dot: 'bg-green-500', badge: 'bg-green-100 text-green-700', border: 'border-l-green-400' },
};

const quickActions = [
  { label: 'Submit Work', icon: FileText, color: 'hover:bg-purple-50 hover:border-purple-200 hover:text-brand-dark1', path: '/student/assignments' },
  { label: 'My Results', icon: TrendingUp, color: 'hover:bg-green-50 hover:border-green-200 hover:text-green-700', path: '/student/results' },
  { label: 'Messages', icon: MessageSquare, color: 'hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700', path: '/student/messages' },
  { label: 'Materials', icon: Download, color: 'hover:bg-yellow-50 hover:border-yellow-200 hover:text-yellow-700', path: '/student/courses' },
  { label: 'Join Class', icon: Video, color: 'hover:bg-red-50 hover:border-red-200 hover:text-red-600', path: '/student/schedule' },
  { label: 'Calendar', icon: Calendar, color: 'hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600', path: '/student/schedule' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.32, delay },
});

// ─── Component ─────────────────────────────────────────────────────────────────
const StudentHome: React.FC = () => {
  const { state } = useData();
  const navigate = useNavigate();

  const now = new Date();
  const greetHour = now.getHours();
  const greeting = greetHour < 12 ? 'Good Morning' : greetHour < 17 ? 'Good Afternoon' : 'Good Evening';
  const greetEmoji = greetHour < 12 ? '☀️' : greetHour < 17 ? '🌤️' : '🌙';

  const currentGpa = state.performanceTrends[state.performanceTrends.length - 1].gpa;
  const previousGpa = state.performanceTrends.length > 1
    ? state.performanceTrends[state.performanceTrends.length - 2].gpa
    : currentGpa;
  const gpaTrend = parseFloat((currentGpa - previousGpa).toFixed(1));
  const gpaData = state.performanceTrends.map(t => ({ name: t.month, gpa: t.gpa }));

  const completedCount = state.assignments.filter(a => a.status === 'Completed').length;
  const assignmentRate = Math.round((completedCount / state.assignments.length) * 100) || 0;
  const pendingTasks = state.assignments.filter(a => a.status === 'Pending');
  const earnedCredits = state.grades.length * 3;

  const courseProgressData = state.grades.map((g, i) => {
    const colors = ['#8F00FC', '#6001A8', '#4f46e5', '#0ea5e9', '#10b981'];
    const instructors = ['Dr. A. Smith', 'Prof. L. Ray', 'Dr. M. Kumar', 'Prof. R. Chen', 'Dr. J. Park'];
    return { name: g.course, score: g.total, grade: g.grade, color: colors[i % colors.length], instructor: instructors[i] ?? 'Prof. Staff' };
  });

  return (
    <div className="space-y-5 pb-10">

      {/* ── HERO BANNER ─────────────────────────────────────────────────────── */}
      <motion.div {...fadeUp(0)}
        className="relative overflow-hidden rounded-2xl text-white px-6 py-6 shadow-sm border border-white/10"
        style={{ background: 'linear-gradient(135deg, #3B0764 0%, #6D28D9 100%)' }}
      >
        <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-white/5 blur-3xl pointer-events-none mix-blend-overlay" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-white/5 blur-3xl pointer-events-none mix-blend-overlay" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-5">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {state.profile.name.charAt(0)}
            </div>
            <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-400 border-2 border-white rounded-full" />
          </div>

          {/* Name + info */}
          <div className="flex-1 min-w-0">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">{greeting} {greetEmoji}</p>
            <h1 className="text-xl font-bold mt-0.5">{state.profile.name}</h1>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="flex items-center gap-1 text-white/70 text-xs">
                <GraduationCap size={12} /> {state.profile.program}
              </span>
              <span className="w-1 h-1 bg-white/30 rounded-full" />
              <span className="flex items-center gap-1 text-white/70 text-xs">
                <Calendar size={12} /> {state.profile.semester}
              </span>
            </div>
            {/* Semester progress */}
            <div className="mt-3 max-w-xs">
              <div className="flex justify-between text-[10px] text-white/50 mb-1">
                <span>Semester Progress</span><span>68% complete</span>
              </div>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-[68%] bg-gradient-to-r from-white/70 to-white/30 rounded-full" />
              </div>
            </div>
          </div>

          {/* Right: date + quick KPIs */}
          <div className="shrink-0 text-right hidden md:flex flex-col items-end gap-3">
            <div>
              <p className="text-xl font-bold">{format(now, 'h:mm a')}</p>
              <p className="text-white/60 text-xs">{format(now, 'EEEE, MMM do')}</p>
            </div>
            <div className="flex gap-2">
              {[
                { label: 'GPA', value: currentGpa },
                { label: 'Attend', value: `${state.attendanceContext.overallRate}%` },
              ].map((k, i) => (
                <div key={i} className="bg-white/10 border border-white/15 backdrop-blur-sm rounded-xl px-3 py-2 text-center min-w-[70px]">
                  <p className="text-[9px] font-bold text-white/50 uppercase tracking-wider">{k.label}</p>
                  <p className="text-base font-bold text-white">{k.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Next class strip */}
        <div className="relative z-10 mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <Clock size={13} className="text-yellow-300 shrink-0" />
            <span>Next: <strong className="text-white">{todayClasses[0].subject}</strong> at {todayClasses[0].start} AM · {todayClasses[0].location} · {todayClasses[0].professor}</span>
          </div>
          <span className="flex items-center gap-1.5 bg-red-500/20 border border-red-400/30 text-red-200 text-[10px] font-bold px-2.5 py-1 rounded-full">
            <AlertTriangle size={10} /> {pendingTasks.length} Tasks Pending
          </span>
        </div>
      </motion.div>

      {/* ── DAILY OVERVIEW KPI ROW ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'GPA', value: currentGpa.toString(), sub: `${gpaTrend >= 0 ? '+' : ''}${gpaTrend} trend`, icon: TrendingUp, bg: 'bg-purple-100', ic: 'text-purple-600', trend: gpaTrend >= 0 },
          { label: 'Attendance', value: `${state.attendanceContext.overallRate}%`, sub: `${state.attendanceContext.totalAbsences} absences`, icon: CheckCircle, bg: 'bg-green-100', ic: 'text-green-600', trend: true },
          { label: 'Tasks Due', value: `${pendingTasks.length}`, sub: `${completedCount} completed`, icon: Target, bg: 'bg-orange-100', ic: 'text-orange-600', trend: false },
          { label: 'Credits', value: `${earnedCredits}`, sub: 'This semester', icon: Flame, bg: 'bg-blue-100', ic: 'text-blue-600', trend: true },
        ].map((s, i) => (
          <motion.div key={i} {...fadeUp(i * 0.05)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{s.label}</p>
              <div className={`p-1.5 rounded-lg ${s.bg} group-hover:scale-110 transition-transform`}>
                <s.icon size={13} className={s.ic} />
              </div>
            </div>
            <p className="text-xl font-bold text-gray-800 mt-1.5">{s.value}</p>
            <div className="flex items-center gap-1 mt-0.5">
              {s.trend && <ArrowUpRight size={10} className="text-green-500" />}
              <p className="text-[10px] text-gray-400">{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── MAIN GRID ────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* ── LEFT (main content) ── */}
        <div className="xl:col-span-2 space-y-5">

          {/* Today's Schedule */}
          <motion.div {...fadeUp(0.1)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Calendar size={15} className="text-brand-dark1" /> Today's Schedule
                <span className="ml-1 text-[10px] font-semibold bg-brand-dark1/10 text-brand-dark1 px-2 py-0.5 rounded-full">
                  {todayClasses.length} classes
                </span>
              </h2>
              <button 
                onClick={() => navigate('/student/schedule')}
                className="text-xs font-bold text-brand-dark1 flex items-center gap-1 hover:underline"
              >
                Full Timetable <ChevronRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {todayClasses.map((cls, i) => (
                <div key={cls.id}
                  className={`flex items-center gap-4 px-5 py-3.5 hover:bg-gray-100/40 transition-colors group ${i === 0 ? 'bg-brand-dark1/5 dark:bg-[#7C3AED]/10' : ''}`}
                >
                  {/* Time */}
                  <div className="shrink-0 w-12 text-center">
                    <p className="text-sm font-bold text-gray-800">{cls.start}</p>
                    <p className="text-[10px] text-gray-400">{cls.end}</p>
                  </div>
                  <div className={`w-1 h-10 rounded-full shrink-0 ${cls.type === 'Online' ? 'bg-green-400' : cls.type === 'Lab' ? 'bg-blue-400' : 'bg-brand-dark1'} opacity-70`} />
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-gray-800 truncate">{cls.subject}</h4>
                      {i === 0 && <span className="shrink-0 text-[9px] font-bold bg-brand-dark1 text-white px-1.5 py-0.5 rounded-full">NEXT</span>}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      <MapPin size={10} className="inline mr-0.5" />{cls.location} · {cls.professor}
                    </p>
                  </div>
                  {/* Badge */}
                  <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-lg ${
                    cls.type === 'Online' ? 'bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400' :
                    cls.type === 'Lab' ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' :
                    'bg-purple-50 text-purple-700 dark:bg-[#7C3AED]/10 dark:text-[#7C3AED]'
                  }`}>{cls.type}</span>
                  {/* Action */}
                  {cls.online ? (
                    <a href={cls.link} target="_blank" rel="noreferrer"
                      className="shrink-0 flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 shadow-sm transition-colors"
                    >
                      <Video size={11} /> Join
                    </a>
                  ) : (
                    <button className="shrink-0 p-1.5 text-gray-300 group-hover:text-brand-dark1 transition-colors">
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Course Progress (from DataContext) */}
          <motion.div {...fadeUp(0.15)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <BookOpen size={15} className="text-brand-dark1" /> Continue Learning
              </h2>
              <button 
                onClick={() => navigate('/student/courses')}
                className="text-xs font-bold text-brand-dark1 flex items-center gap-1 hover:underline"
              >
                All Courses <ChevronRight size={12} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              {courseProgressData.map((c, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-100/40 cursor-pointer group transition-colors">
                  {/* Circle ring */}
                  <div className="relative shrink-0 w-11 h-11">
                    <svg viewBox="0 0 36 36" className="w-11 h-11 -rotate-90">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#E5E7EB" strokeWidth="3" />
                      <circle cx="18" cy="18" r="15" fill="none" stroke={c.color}
                        strokeWidth="3"
                        strokeDasharray={`${(c.score / 100) * 94.25} 94.25`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-gray-700">{c.score}%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm text-gray-800 truncate">{c.name}</h4>
                      <span className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded ${c.grade.startsWith('A') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{c.grade}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{c.instructor}</p>
                    <div className="h-1 flex-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c.score}%`, backgroundColor: c.color }} />
                    </div>
                  </div>
                  <button onClick={() => navigate('/student/courses')} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-brand-dark1 text-white rounded-lg">
                    <ChevronRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* GPA Mini Chart */}
          <motion.div {...fadeUp(0.2)} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp size={14} className="text-brand-dark1" /> GPA Trend
              </h2>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold flex items-center gap-1 ${gpaTrend >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                  <ArrowUpRight size={12} /> {gpaTrend >= 0 ? '+' : ''}{gpaTrend} this month
                </span>
                <span className="text-sm font-bold text-brand-dark1 bg-brand-dark1/10 px-3 py-1 rounded-xl">GPA {currentGpa}</span>
              </div>
            </div>
            <div className="h-[100px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gpaData} margin={{ top: 4, right: 4, left: -40, bottom: 0 }}>
                  <defs>
                    <linearGradient id="homeGpaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8F00FC" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#8F00FC" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', fontSize: '11px' }} />
                  <Area type="monotone" dataKey="gpa" stroke="#8F00FC" strokeWidth={2.5} fill="url(#homeGpaGrad)" dot={{ fill: '#8F00FC', r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

        </div>

        {/* ── RIGHT COLUMN (Sidebar) ── */}
        <div className="space-y-5">

          {/* Quick Actions */}
          <motion.div {...fadeUp(0.1)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Zap size={14} className="text-yellow-500" /> Quick Actions
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-0 divide-x divide-y divide-gray-100">
              {quickActions.map((a, i) => (
                <button key={i}
                  onClick={() => navigate(a.path)}
                  className={`flex flex-col items-center gap-1.5 py-3.5 text-gray-500 hover:bg-gray-100/40 border border-transparent transition-all duration-200 text-[10px] font-semibold dark:hover:bg-[var(--surface-raised)]`}
                >
                  <a.icon size={17} className="text-gray-400 dark:text-[var(--text-secondary)] group-hover:text-brand-dark1 dark:group-hover:text-[var(--text-primary)]" />
                  <span className="text-gray-500 dark:text-[var(--text-secondary)] group-hover:text-gray-800 dark:group-hover:text-[var(--text-primary)]">{a.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Deadlines */}
          <motion.div {...fadeUp(0.15)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <AlertTriangle size={14} className="text-orange-500" /> Deadlines
              </h2>
              <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                {upcomingDeadlines.filter(d => d.urgency === 'high').length} urgent
              </span>
            </div>
            <div className="divide-y divide-gray-100">
              {upcomingDeadlines.map(d => {
                const s = urgencyStyles[d.urgency];
                return (
                  <div key={d.id} className={`flex items-start gap-3 px-5 py-3.5 border-l-2 ${s.border} hover:bg-gray-100/40 transition-colors group`}>
                    <div className={`mt-1.5 w-2 h-2 shrink-0 rounded-full ${s.dot}`} />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-800 leading-tight">{d.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{d.subject} · {d.type}</p>
                      <span className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded mt-1 ${s.badge}`}>Due {d.due}</span>
                    </div>
                    <button onClick={() => navigate('/student/assignments')} className="shrink-0 text-gray-300 group-hover:text-brand-dark1 transition-colors mt-1">
                      <ChevronRight size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="px-5 py-3 border-t border-gray-50">
              <button 
                onClick={() => navigate('/student/assignments')}
                className="w-full text-xs font-bold text-brand-dark1 bg-purple-50 hover:bg-purple-100 rounded-lg py-1.5 transition-colors"
              >
                View All Tasks →
              </button>
            </div>
          </motion.div>

          {/* Assignment Completion */}
          <motion.div {...fadeUp(0.18)} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <CheckCircle size={14} className="text-brand-dark1" /> Task Progress
              </h2>
              <span className="text-xs font-bold text-brand-dark1">{assignmentRate}%</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0">
                <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                  <circle cx="18" cy="18" r="13" fill="none" stroke="#E5E7EB" strokeWidth="4" />
                  <circle cx="18" cy="18" r="13" fill="none" stroke="#8F00FC"
                    strokeWidth="4"
                    strokeDasharray={`${(assignmentRate / 100) * 81.68} 81.68`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-800">{assignmentRate}%</span>
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{completedCount}<span className="text-sm text-gray-400">/{state.assignments.length}</span></p>
                <p className="text-xs text-gray-400">Completed</p>
                <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full inline-flex items-center gap-1 mt-1">
                  <ArrowUpRight size={9} /> On Track
                </span>
              </div>
            </div>
          </motion.div>

          {/* Notices */}
          <motion.div {...fadeUp(0.2)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Bell size={14} className="text-brand-dark1" /> Notices
              </h2>
              <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">3 New</span>
            </div>
            <div className="divide-y divide-gray-100">
              {announcements.map(ann => (
                <div key={ann.id} className="px-5 py-3.5 hover:bg-gray-100/40 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-gray-800 leading-tight">{ann.title}</h4>
                    <span className={`shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded ${tagColors[ann.tag]}`}>{ann.tag}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{ann.content}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{ann.date}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div {...fadeUp(0.22)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <Star size={14} className="text-yellow-500" /> Upcoming Events
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {nextEvents.map(e => (
                <div key={e.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-100/40 transition-colors group cursor-pointer">
                  <div className={`${e.color} w-10 h-10 rounded-xl flex flex-col items-center justify-center text-white shrink-0 shadow-sm`}>
                    <span className="text-[9px] font-semibold opacity-80">{e.date.split(' ')[0]}</span>
                    <span className="text-base font-bold leading-tight">{e.date.split(' ')[1]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800">{e.title}</h4>
                    <p className="text-xs text-gray-400">{e.time}</p>
                  </div>
                  <button onClick={() => navigate('/student/schedule')} className="shrink-0 bg-transparent border-0 p-0 m-0 cursor-pointer">
                    <ChevronRight size={14} className="text-gray-300 group-hover:text-brand-dark1 transition-colors" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default StudentHome;
