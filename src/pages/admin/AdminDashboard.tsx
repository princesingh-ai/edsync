import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap, UserCheck, BookOpen, FileText, TrendingUp, Activity,
  ArrowUpRight, ArrowDownRight, Users, Circle, AlertTriangle,
  CheckCircle2, Clock, BookMarked, BarChart2
} from 'lucide-react';

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.3 } }),
};

const stats = [
  { label: 'Total Students', value: '3,420', trend: '+4%', up: true, icon: GraduationCap, color: 'from-violet-600 to-violet-800', light: 'bg-violet-500/10 text-violet-400' },
  { label: 'Total Teachers', value: '186', trend: '+2%', up: true, icon: UserCheck, color: 'from-indigo-600 to-indigo-800', light: 'bg-indigo-500/10 text-indigo-400' },
  { label: 'Active Courses', value: '94', trend: '+7%', up: true, icon: BookOpen, color: 'from-sky-600 to-sky-800', light: 'bg-sky-500/10 text-sky-400' },
  { label: 'Assignments Pending', value: '312', trend: '-8%', up: false, icon: FileText, color: 'from-amber-600 to-amber-800', light: 'bg-amber-500/10 text-amber-400' },
  { label: 'Avg Attendance', value: '87.4%', trend: '+1.2%', up: true, icon: TrendingUp, color: 'from-emerald-600 to-emerald-800', light: 'bg-emerald-500/10 text-emerald-400' },
  { label: 'Platform Activity', value: '97.8%', trend: '+0.3%', up: true, icon: Activity, color: 'from-pink-600 to-pink-800', light: 'bg-pink-500/10 text-pink-400' },
];

const activityFeed = [
  { icon: UserCheck, color: 'text-violet-400', bg: 'bg-violet-500/10', text: 'Teacher Mr. Ahmed uploaded new lecture material for CS301', time: '2 min ago' },
  { icon: FileText, color: 'text-green-400', bg: 'bg-green-500/10', text: 'Student Sara Khan submitted assignment "Data Structures Lab 5"', time: '8 min ago' },
  { icon: BookOpen, color: 'text-sky-400', bg: 'bg-sky-500/10', text: 'Course "Machine Learning Fundamentals" schedule was updated', time: '22 min ago' },
  { icon: Users, color: 'text-amber-400', bg: 'bg-amber-500/10', text: 'New faculty member Dr. Patel added to Computer Science dept.', time: '1 hr ago' },
  { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10', text: 'System detected schedule conflict for Room 204 on Thursday', time: '2 hr ago' },
  { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', text: 'Monthly system backup completed successfully', time: '5 hr ago' },
  { icon: BookMarked, color: 'text-indigo-400', bg: 'bg-indigo-500/10', text: '48 students enrolled in new "AI Ethics" elective course', time: '6 hr ago' },
];

const courseActivity = [
  { name: 'Data Structures', progress: 82, students: 142 },
  { name: 'Linear Algebra', progress: 67, students: 98 },
  { name: 'Web Engineering', progress: 91, students: 156 },
  { name: 'Machine Learning', progress: 54, students: 87 },
  { name: 'Database Systems', progress: 76, students: 120 },
];

const enrollmentData = [28, 45, 38, 62, 55, 78, 72, 89, 95, 102, 110, 120];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const AdminDashboard: React.FC = () => {
  const maxEnroll = Math.max(...enrollmentData);

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold text-white">Institution Overview</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Real-time snapshot of your institution's activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={CARD_VARIANTS}
            className="rounded-2xl p-4 group hover:scale-[1.02] transition-transform cursor-default"
            style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${s.light}`}>
              <s.icon size={18} />
            </div>
            <p className="text-2xl font-bold text-white leading-none mb-1">{s.value}</p>
            <p className="text-[11px] font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
            <div className={`flex items-center gap-1 text-[11px] font-bold ${s.up ? 'text-emerald-400' : 'text-red-400'}`}>
              {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
              {s.trend} this month
            </div>
          </motion.div>
        ))}
      </div>

      {/* Middle Row: Chart + Activity Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* Enrollment Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="xl:col-span-3 rounded-2xl p-6"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-white">Student Enrollment Growth</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Monthly new enrollments — 2024</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-violet-400" style={{ background: '#2A1F4A' }}>
              <TrendingUp size={12} />
              +28.4% YoY
            </div>
          </div>
          <div className="flex items-end gap-2 h-36">
            {enrollmentData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group/bar">
                <div
                  className="w-full rounded-t-md transition-all duration-500 group-hover/bar:opacity-100 opacity-80 cursor-pointer"
                  style={{
                    height: `${(val / maxEnroll) * 100}%`,
                    background: i === 11 ? 'linear-gradient(180deg, #7C3AED, #4F46E5)' : 'var(--border-color)',
                    minHeight: 4
                  }}
                />
                <span className="text-[9px]" style={{ color: 'var(--text-dim)' }}>{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="xl:col-span-2 rounded-2xl p-5"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">Recent Activity</h3>
            <span className="text-xs font-medium text-violet-400 cursor-pointer hover:text-violet-300">View all</span>
          </div>
          <div className="space-y-3 overflow-y-auto max-h-64" style={{ scrollbarWidth: 'none' }}>
            {activityFeed.map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${item.bg}`}>
                  <item.icon size={13} className={item.color} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium leading-snug" style={{ color: 'var(--text-muted)' }}>{item.text}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock size={10} style={{ color: 'var(--text-secondary)' }} />
                    <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Course Activity + Attendance Trend */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Course Activity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="rounded-2xl p-6"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold text-white">Top Course Activity</h3>
            <BarChart2 size={15} style={{ color: 'var(--text-secondary)' }} />
          </div>
          <div className="space-y-4">
            {courseActivity.map((c, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-white">{c.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{c.students} students</span>
                    <span className="text-xs font-bold text-violet-400">{c.progress}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${c.progress}%` }}
                    transition={{ duration: 0.8, delay: 0.6 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #7C3AED, #4F46E5)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Attendance Trend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="rounded-2xl p-6"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold text-white">Attendance Overview</h3>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <Circle size={8} className="fill-emerald-400" />
              87.4% avg
            </div>
          </div>
          <div className="space-y-3">
            {[
              { dept: 'Computer Science', pct: 91, count: 1240 },
              { dept: 'Business Admin', pct: 85, count: 890 },
              { dept: 'Engineering', pct: 88, count: 1050 },
              { dept: 'Social Sciences', pct: 82, count: 628 },
              { dept: 'Mathematics', pct: 90, count: 410 },
            ].map((d, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-32 shrink-0">
                  <p className="text-xs font-medium truncate" style={{ color: 'var(--text-muted)' }}>{d.dept}</p>
                  <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{d.count.toLocaleString()} students</p>
                </div>
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${d.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: d.pct >= 90 ? 'linear-gradient(90deg,#10B981,#059669)' : d.pct >= 85 ? 'linear-gradient(90deg,#7C3AED,#4F46E5)' : 'linear-gradient(90deg,#F59E0B,#D97706)' }}
                  />
                </div>
                <span className="text-xs font-bold w-10 text-right" style={{ color: 'var(--text-muted)' }}>{d.pct}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
