import React from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, TrendingDown, Users, BookOpen, GraduationCap, Star } from 'lucide-react';

const enrollmentMonths = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
const enrollmentData = [820, 890, 950, 980, 1020, 1100, 1180];
const max = Math.max(...enrollmentData);

const deptSuccess = [
  { dept: 'Computer Science', rate: 89, color: '#7C3AED' },
  { dept: 'Engineering', rate: 82, color: '#0EA5E9' },
  { dept: 'Mathematics', rate: 85, color: '#F59E0B' },
  { dept: 'Business Admin', rate: 91, color: '#10B981' },
  { dept: 'Social Sciences', rate: 78, color: '#EC4899' },
];

const teacherPerf = [
  { name: 'Ms. Fatima Malik', dept: 'Business', rating: 4.9, students: 350 },
  { name: 'Dr. Susan Lee', dept: 'CS', rating: 4.7, students: 410 },
  { name: 'Dr. Ahmed Patel', dept: 'CS', rating: 4.8, students: 229 },
  { name: 'Prof. Li Wei', dept: 'Math', rating: 4.6, students: 190 },
];

const engagementData = [72, 68, 85, 78, 92, 88, 95, 80, 87, 90, 94, 97];
const engLabels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed','Thu','Fri'];

const AdminAnalytics: React.FC = () => (
  <div className="p-6 max-w-[1400px] mx-auto space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-white">Reports & Analytics</h2>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Deep insights into platform performance</p>
      </div>
      <div className="flex items-center gap-2">
        {['PDF', 'CSV', 'Excel'].map(f => (
          <button key={f} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 hover:bg-white/5 transition-colors"
            style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <Download size={12} /> {f}
          </button>
        ))}
      </div>
    </div>

    {/* KPI Row */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: 'Total Enrolled', value: '1,180', change: '+8.2%', up: true, icon: Users, color: 'text-violet-400 bg-violet-500/10' },
        { label: 'Course Success Rate', value: '85.6%', change: '+1.4%', up: true, icon: BookOpen, color: 'text-emerald-400 bg-emerald-500/10' },
        { label: 'Student Engagement', value: '87.3%', change: '+3.1%', up: true, icon: GraduationCap, color: 'text-sky-400 bg-sky-500/10' },
        { label: 'Dropout Rate', value: '3.2%', change: '-0.5%', up: false, icon: TrendingDown, color: 'text-amber-400 bg-amber-500/10' },
      ].map((k, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
          className="rounded-2xl p-4" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${k.color}`}>
            <k.icon size={16} />
          </div>
          <p className="text-[22px] font-bold text-white leading-none mb-1">{k.value}</p>
          <p className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>{k.label}</p>
          <div className={`flex items-center gap-1 text-[11px] font-bold ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
            {k.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {k.change} vs last month
          </div>
        </motion.div>
      ))}
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Enrollment Trend */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="rounded-2xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h3 className="text-sm font-bold text-white mb-1">Enrollment Trend</h3>
        <p className="text-xs mb-5" style={{ color: 'var(--text-secondary)' }}>Academic year 2023–2024</p>
        <div className="flex items-end gap-3 h-40">
          {enrollmentData.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group/bar">
              <span className="text-[10px] text-white opacity-0 group-hover/bar:opacity-100 transition-opacity">{v}</span>
              <motion.div initial={{ height: 0 }} animate={{ height: `${(v / max) * 100}%` }}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.07 }}
                className="w-full rounded-t-lg"
                style={{ background: i === 6 ? 'linear-gradient(180deg, #7C3AED, #4F46E5)' : 'var(--border-color)', minHeight: 4 }} />
              <span className="text-[10px]" style={{ color: 'var(--text-dim)' }}>{enrollmentMonths[i]}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Course Success Rates */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="rounded-2xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h3 className="text-sm font-bold text-white mb-1">Course Success Rates by Department</h3>
        <p className="text-xs mb-5" style={{ color: 'var(--text-secondary)' }}>Percentage of students passing with ≥60%</p>
        <div className="space-y-4">
          {deptSuccess.map((d, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-white">{d.dept}</span>
                <span className="text-xs font-bold" style={{ color: d.color }}>{d.rate}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${d.rate}%` }}
                  transition={{ duration: 0.7, delay: 0.35 + i * 0.08 }}
                  className="h-full rounded-full" style={{ background: d.color }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Teacher Performance */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        className="rounded-2xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <h3 className="text-sm font-bold text-white mb-5">Top Performing Teachers</h3>
        <div className="space-y-3">
          {teacherPerf.map((t, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors" style={{ border: '1px solid var(--border-color)' }}>
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{t.dept} · {t.students} students</p>
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-bold text-white">{t.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Student Engagement Sparkline */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="rounded-2xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-bold text-white">Student Engagement</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>2-week platform activity trend</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">87.3%</p>
            <p className="text-[11px] text-emerald-400 flex items-center gap-0.5"><TrendingUp size={10} /> 3.1%</p>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-28">
          {engagementData.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group/e">
              <motion.div initial={{ height: 0 }} animate={{ height: `${v}%` }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.04 }}
                className="w-full rounded-sm"
                style={{ background: v > 90 ? '#10B981' : v > 80 ? '#7C3AED' : '#F59E0B', opacity: 0.8, minHeight: 3 }} />
              <span className="text-[8px]" style={{ color: 'var(--text-dim)' }}>{engLabels[i]}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

export default AdminAnalytics;
