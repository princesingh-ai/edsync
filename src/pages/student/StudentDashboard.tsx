import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import {
  TrendingUp, CheckCircle, Award, ArrowUpRight,
  ArrowDownRight, BookOpen, Activity, Star, AlertTriangle
} from 'lucide-react';
import { useData } from '../../context/DataContext';

const COLORS = ['#8F00FC', '#6001A8', '#4f46e5', '#0ea5e9', '#10b981'];
const INSTRUCTORS = ['Dr. A. Smith', 'Prof. L. Ray', 'Dr. M. Kumar', 'Prof. R. Chen', 'Dr. J. Park'];

const weeklyStudy = [
  { day: 'Mon', hours: 3 }, { day: 'Tue', hours: 5 }, { day: 'Wed', hours: 4 },
  { day: 'Thu', hours: 6 }, { day: 'Fri', hours: 2 }, { day: 'Sat', hours: 4 }, { day: 'Sun', hours: 1 },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.32, delay },
});

// Tiny SVG ring helper
const Ring = ({ pct, color, size = 48 }: { pct: number; color: string; size?: number }) => {
  const r = 14;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className="-rotate-90">
      <circle cx="18" cy="18" r={r} fill="none" stroke="#E5E7EB" strokeWidth="3.5" />
      <circle cx="18" cy="18" r={r} fill="none" stroke={color}
        strokeWidth="3.5"
        strokeDasharray={`${(pct / 100) * circ} ${circ}`}
        strokeLinecap="round"
      />
    </svg>
  );
};

const StudentDashboard: React.FC = () => {
  const { state } = useData();

  // ── derived analytics ──────────────────────────────────────────────────────
  const currentGpa = state.performanceTrends[state.performanceTrends.length - 1].gpa;
  const previousGpa = state.performanceTrends.length > 1
    ? state.performanceTrends[state.performanceTrends.length - 2].gpa : currentGpa;
  const gpaDelta = parseFloat((currentGpa - previousGpa).toFixed(2));

  const gpaData = state.performanceTrends.map(t => ({ name: t.month, gpa: t.gpa, avg: t.avg ?? 3.2 }));

  const subjectData = state.grades.map((g, i) => ({
    name: g.course,
    score: g.total,
    grade: g.grade,
    midterm: g.midTerm,
    final: g.final,
    fill: COLORS[i % COLORS.length],
    instructor: INSTRUCTORS[i] ?? 'Prof. Staff',
  }));

  const completedCount = state.assignments.filter(a => a.status === 'Completed').length;
  const pendingCount = state.assignments.filter(a => a.status === 'Pending').length;
  const totalCount = state.assignments.length;
  const assignmentRate = Math.round((completedCount / totalCount) * 100) || 0;
  const earnedCredits = state.grades.length * 3;
  const avgGrade = Math.round(state.grades.reduce((s, g) => s + g.total, 0) / state.grades.length) || 0;

  const pieData = [
    { name: 'Completed', value: completedCount, fill: '#8F00FC' },
    { name: 'Pending', value: pendingCount, fill: '#E5E7EB' },
  ];

  // Strengths = grade ≥ 85, needs attention = < 75
  const strong = subjectData.filter(s => s.score >= 85).sort((a, b) => b.score - a.score);
  const weak = subjectData.filter(s => s.score < 75).sort((a, b) => a.score - b.score);
  const avgScore = avgGrade;

  return (
    <div className="space-y-5 pb-10">

      {/* ── SECTION HEADER ─────────────────────────────────────────────────── */}
      <motion.div {...fadeUp(0)} className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Academic Analytics</h1>
          <p className="text-sm text-gray-400 mt-0.5">Your complete performance overview · {state.profile.semester}</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-brand-dark1/10 text-brand-dark1 rounded-xl">
          <Activity size={13} /> Live Data
        </span>
      </motion.div>

      {/* ── KPI ROW ────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Current GPA', value: currentGpa.toString(),
            sub: `${gpaDelta >= 0 ? '+' : ''}${gpaDelta} vs last month`,
            icon: TrendingUp, bg: 'bg-purple-100', ic: 'text-purple-600',
            up: gpaDelta >= 0,
          },
          {
            label: 'Attendance', value: `${state.attendanceContext.overallRate}%`,
            sub: `${state.attendanceContext.totalAbsences} absences this term`,
            icon: CheckCircle, bg: 'bg-green-100', ic: 'text-green-600',
            up: state.attendanceContext.overallRate >= 85,
          },
          {
            label: 'Avg Grade', value: `${avgScore}%`,
            sub: `Across ${state.grades.length} subjects`,
            icon: Award, bg: 'bg-blue-100', ic: 'text-blue-600',
            up: avgScore >= 75,
          },
          {
            label: 'Credits Earned', value: earnedCredits.toString(),
            sub: `${assignmentRate}% assignments done`,
            icon: Star, bg: 'bg-orange-100', ic: 'text-orange-600',
            up: true,
          },
        ].map((s, i) => (
          <motion.div key={i} {...fadeUp(i * 0.05)}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{s.label}</p>
              <div className={`p-1.5 rounded-lg ${s.bg} group-hover:scale-110 transition-transform`}>
                <s.icon size={13} className={s.ic} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 mt-1.5">{s.value}</p>
            <div className="flex items-center gap-1 mt-0.5">
              {s.up
                ? <ArrowUpRight size={11} className="text-green-500" />
                : <ArrowDownRight size={11} className="text-red-400" />}
              <p className={`text-[10px] font-medium ${s.up ? 'text-green-600' : 'text-red-500'}`}>{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── ROW 2: GPA Trend + Subject Scores ─────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5">

        {/* GPA Trend (wider) */}
        <motion.div {...fadeUp(0.1)} className="md:col-span-3 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-gray-800">GPA Performance Trend</h2>
              <p className="text-xs text-gray-400 mt-0.5">Monthly GPA vs class average</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-semibold text-gray-400">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-brand-dark1 rounded inline-block" /> Your GPA</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-gray-300 rounded inline-block border-dashed" /> Class Avg</span>
            </div>
          </div>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gpaData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                <defs>
                  <linearGradient id="gpaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8F00FC" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#8F00FC" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis domain={[2.5, 4.5]} tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '11px' }}
                  formatter={(val: any, name: any) => [val, name === 'gpa' ? 'Your GPA' : 'Class Avg']}
                />
                <Area type="monotone" dataKey="gpa" stroke="#8F00FC" strokeWidth={2.5} fill="url(#gpaFill)" dot={{ fill: '#8F00FC', r: 3.5, strokeWidth: 0 }} activeDot={{ r: 5 }} />
                <Area type="monotone" dataKey="avg" stroke="#D1D5DB" strokeWidth={1.5} fill="none" strokeDasharray="5 4" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
            <span className="text-xs text-gray-500">Current GPA: <strong className="text-brand-dark1">{currentGpa}</strong></span>
            <span className={`flex items-center gap-1 text-xs font-bold ${gpaDelta >= 0 ? 'text-green-600' : 'text-red-500'}`}>
              {gpaDelta >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {gpaDelta >= 0 ? '+' : ''}{gpaDelta} this month
            </span>
          </div>
        </motion.div>

        {/* Subject Score Bar (narrower) */}
        <motion.div {...fadeUp(0.12)} className="md:col-span-2 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-4">
            <h2 className="text-sm font-bold text-gray-800">Subject Scores</h2>
            <p className="text-xs text-gray-400 mt-0.5">Final scores by subject</p>
          </div>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} margin={{ top: 4, right: 4, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 9, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '11px' }}
                  cursor={{ fill: 'rgba(0,0,0,0.03)' }}
                />
                <Bar dataKey="score" radius={[5, 5, 0, 0]}>
                  {subjectData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
            <span className="text-xs text-gray-500">Average</span>
            <span className="text-xs font-bold text-gray-800">{avgScore}%</span>
          </div>
        </motion.div>
      </div>

      {/* ── ROW 3: Course Performance Grid ────────────────────────────────── */}
      <motion.div {...fadeUp(0.14)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <BookOpen size={15} className="text-brand-dark1" /> Course Performance
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">Midterm, final, and overall per subject</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 divide-x divide-y divide-gray-50">
          {subjectData.map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-2 px-4 py-5 hover:bg-gray-50/60 transition-colors">
              {/* Ring */}
              <div className="relative">
                <Ring pct={c.score} color={c.fill} size={52} />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">{c.score}%</span>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-gray-800 leading-tight">{c.name}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{c.instructor}</p>
              </div>
              {/* Grade badge */}
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                c.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                c.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>{c.grade}</span>
              {/* Midterm / Final breakdown */}
              <div className="w-full space-y-1.5 mt-1">
                {[{ label: 'Midterm', val: c.midterm, max: 40 }, { label: 'Final', val: c.final, max: 60 }].map(b => (
                  <div key={b.label}>
                    <div className="flex justify-between text-[9px] text-gray-400 mb-0.5">
                      <span>{b.label}</span><span>{b.val}/{b.max}</span>
                    </div>
                    <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${(b.val / b.max) * 100}%`, backgroundColor: c.fill }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── ROW 4: Attendance + Assignment + Weekly study ──────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* Attendance breakdown */}
        <motion.div {...fadeUp(0.16)} className="md:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50">
            <h2 className="text-sm font-bold text-gray-800">Attendance by Subject</h2>
            <p className="text-xs text-gray-400 mt-0.5">Overall: {state.attendanceContext.overallRate}%</p>
          </div>
          <div className="divide-y divide-gray-50">
            {state.attendanceContext.subjectBreakdown.map((sub, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/60 transition-colors">
                <span className="text-xs font-semibold text-gray-700 w-16 truncate shrink-0">{sub.subject}</span>
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${
                    sub.status === 'Excellent' ? 'bg-green-500' :
                    sub.status === 'Good' ? 'bg-blue-500' :
                    sub.status === 'Warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} style={{ width: `${sub.percentage}%` }} />
                </div>
                <span className="text-xs font-bold text-gray-700 w-8 text-right shrink-0">{sub.percentage}%</span>
              </div>
            ))}
          </div>
          {/* Monthly attendance donut summary */}
          <div className="px-5 py-4 border-t border-gray-50 flex items-center gap-4">
            <div className="relative shrink-0">
              <Ring pct={state.attendanceContext.overallRate} color="#8F00FC" size={52} />
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">{state.attendanceContext.overallRate}%</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700">{state.attendanceContext.daysPresent} days present</p>
              <p className="text-xs text-gray-400">{state.attendanceContext.totalAbsences} absences</p>
              <span className={`text-[10px] font-bold mt-1 inline-block px-2 py-0.5 rounded-full ${
                state.attendanceContext.overallRate >= 90 ? 'bg-green-100 text-green-700' :
                state.attendanceContext.overallRate >= 75 ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {state.attendanceContext.overallRate >= 90 ? 'Excellent' : state.attendanceContext.overallRate >= 75 ? 'Satisfactory' : 'At Risk'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Assignment completion */}
        <motion.div {...fadeUp(0.18)} className="md:col-span-1 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-4">
            <h2 className="text-sm font-bold text-gray-800">Assignment Completion</h2>
            <p className="text-xs text-gray-400 mt-0.5">Submitted vs pending vs overdue</p>
          </div>
          {/* Pie */}
          <div className="flex items-center gap-4">
            <div className="relative shrink-0 h-[100px] w-[100px]">
              <PieChart width={100} height={100}>
                <Pie data={pieData} cx={45} cy={45} innerRadius={30} outerRadius={45} dataKey="value" strokeWidth={0} paddingAngle={3}>
                  {pieData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                </Pie>
              </PieChart>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-base font-bold text-gray-800">{assignmentRate}%</span>
              </div>
            </div>
            <div className="space-y-2 flex-1">
              {[
                { label: 'Completed', val: completedCount, color: 'bg-brand-dark1' },
                { label: 'Pending', val: pendingCount, color: 'bg-gray-200' },
              ].map(r => (
                <div key={r.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${r.color}`} />
                    <span className="text-xs text-gray-600">{r.label}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-800">{r.val}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-50">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Total</span>
                  <span className="text-xs font-bold text-gray-800">{totalCount}</span>
                </div>
              </div>
            </div>
          </div>
          {/* submission bars */}
          <div className="mt-4 space-y-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">By Subject</p>
            {state.grades.slice(0, 4).map((g, i) => {
              const submitted = state.assignments.filter(a => a.subject === g.course && a.status === 'Completed').length;
              const total = state.assignments.filter(a => a.subject === g.course).length || 1;
              return (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500 w-16 truncate">{g.course}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-brand-dark1" style={{ width: `${(submitted / total) * 100}%` }} />
                  </div>
                  <span className="text-[10px] text-gray-500 w-6 text-right">{submitted}/{total}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Weekly study activity */}
        <motion.div {...fadeUp(0.2)} className="md:col-span-1 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-4">
            <h2 className="text-sm font-bold text-gray-800">Weekly Study Activity</h2>
            <p className="text-xs text-gray-400 mt-0.5">Hours studied per day</p>
          </div>
          <div className="flex items-end gap-2 h-[100px]">
            {weeklyStudy.map((d, i) => {
              const max = Math.max(...weeklyStudy.map(x => x.hours));
              const isToday = i === 3;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className={`text-[9px] font-bold ${isToday ? 'text-brand-dark1' : 'text-gray-300'}`}>{d.hours}h</span>
                  <div className="w-full flex flex-col justify-end" style={{ height: '64px' }}>
                    <div
                      className={`w-full rounded-t-md transition-all ${isToday ? 'bg-brand-dark1' : 'bg-gray-200 hover:bg-brand-dark1/30'}`}
                      style={{ height: `${(d.hours / max) * 100}%` }}
                    />
                  </div>
                  <span className={`text-[9px] ${isToday ? 'text-brand-dark1 font-bold' : 'text-gray-400'}`}>{d.day}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 space-y-2">
            {[
              { label: 'This week', val: `${weeklyStudy.reduce((s, d) => s + d.hours, 0)}h total` },
              { label: 'Daily avg', val: `${(weeklyStudy.reduce((s, d) => s + d.hours, 0) / 7).toFixed(1)}h` },
              { label: 'vs last week', val: '+12%', green: true },
            ].map(r => (
              <div key={r.label} className="flex justify-between">
                <span className="text-xs text-gray-500">{r.label}</span>
                <span className={`text-xs font-bold ${r.green ? 'text-green-600' : 'text-gray-800'}`}>{r.val}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── ROW 5: Strengths / Weaknesses Insight Panel ───────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Strengths */}
        <motion.div {...fadeUp(0.22)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center gap-2">
            <div className="p-1.5 bg-green-100 rounded-lg"><Star size={13} className="text-green-600" /></div>
            <div>
              <h2 className="text-sm font-bold text-gray-800">Academic Strengths</h2>
              <p className="text-xs text-gray-400">Subjects scoring ≥ 85%</p>
            </div>
          </div>
          {strong.length === 0 ? (
            <div className="px-5 py-6 text-center text-xs text-gray-400">Keep working — push scores above 85% to unlock strengths!</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {strong.map((s, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-green-50/30 transition-colors">
                  <div className="relative shrink-0 w-10 h-10">
                    <Ring pct={s.score} color="#10b981" size={40} />
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-gray-700">{s.score}%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800">{s.name}</h4>
                    <p className="text-xs text-gray-400">{s.instructor}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-green-600">{s.grade}</span>
                    <p className="text-[10px] text-gray-400">{s.score > 90 ? 'Outstanding' : 'Strong'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {strong.length > 0 && (
            <div className="px-5 py-3 border-t border-gray-50 bg-green-50/30">
              <p className="text-xs text-green-700 font-medium">🎉 Great performance in {strong.length} subject{strong.length > 1 ? 's' : ''}! Keep it up.</p>
            </div>
          )}
        </motion.div>

        {/* Needs Attention */}
        <motion.div {...fadeUp(0.24)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center gap-2">
            <div className="p-1.5 bg-orange-100 rounded-lg"><AlertTriangle size={13} className="text-orange-600" /></div>
            <div>
              <h2 className="text-sm font-bold text-gray-800">Needs Improvement</h2>
              <p className="text-xs text-gray-400">Subjects scoring &lt; 75%</p>
            </div>
          </div>
          {weak.length === 0 ? (
            <div className="px-5 py-6 text-center text-xs text-gray-400">All subjects are above 75% — excellent work! ✅</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {weak.map((s, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-orange-50/30 transition-colors">
                  <div className="relative shrink-0 w-10 h-10">
                    <Ring pct={s.score} color={s.score < 60 ? '#ef4444' : '#f97316'} size={40} />
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-gray-700">{s.score}%</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800">{s.name}</h4>
                    <p className="text-xs text-gray-400">{s.instructor}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-sm font-bold ${s.score < 60 ? 'text-red-600' : 'text-orange-600'}`}>{s.grade}</span>
                    <p className="text-[10px] text-gray-400">{s.score < 60 ? 'Critical' : 'Needs Focus'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {weak.length > 0 && (
            <div className="px-5 py-3 border-t border-gray-50 bg-orange-50/30">
              <p className="text-xs text-orange-700 font-medium">💡 Consider extra study time or booking a teacher session for these subjects.</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* ── ROW 6: Score Comparison Table ─────────────────────────────────── */}
      <motion.div {...fadeUp(0.26)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50">
          <h2 className="text-sm font-bold text-gray-800">Detailed Score Breakdown</h2>
          <p className="text-xs text-gray-400 mt-0.5">Midterm, final, assignment, and cumulative scores</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-50">
                <th className="px-5 py-3">Subject</th>
                <th className="px-4 py-3">Instructor</th>
                <th className="px-4 py-3 text-center">Midterm<br /><span className="text-[9px] normal-case font-normal">/40</span></th>
                <th className="px-4 py-3 text-center">Final<br /><span className="text-[9px] normal-case font-normal">/60</span></th>
                <th className="px-4 py-3 text-center">Total<br /><span className="text-[9px] normal-case font-normal">/100</span></th>
                <th className="px-4 py-3 text-center">Grade</th>
                <th className="px-5 py-3">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {subjectData.map((s, i) => (
                <tr key={i} className="hover:bg-gray-50/60 transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.fill }} />
                      <span className="font-semibold text-gray-800">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-400 text-xs">{s.instructor}</td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="font-semibold text-gray-800">{s.midterm}</span>
                    <span className="text-gray-400 text-xs">/40</span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="font-semibold text-gray-800">{s.final}</span>
                    <span className="text-gray-400 text-xs">/60</span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className="font-bold text-gray-900">{s.score}</span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      s.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                      s.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>{s.grade}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-[80px]">
                        <div className="h-full rounded-full" style={{ width: `${s.score}%`, backgroundColor: s.fill }} />
                      </div>
                      <span className="text-xs text-gray-500">{s.score}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t-2 border-gray-100 bg-gray-50/50">
              <tr>
                <td className="px-5 py-3 font-bold text-gray-700 text-xs uppercase tracking-wider" colSpan={2}>Average</td>
                <td className="px-4 py-3 text-center font-bold text-gray-800">{Math.round(state.grades.reduce((s, g) => s + g.midTerm, 0) / state.grades.length)}</td>
                <td className="px-4 py-3 text-center font-bold text-gray-800">{Math.round(state.grades.reduce((s, g) => s + g.final, 0) / state.grades.length)}</td>
                <td className="px-4 py-3 text-center font-bold text-brand-dark1">{avgScore}</td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs font-bold bg-brand-dark1/10 text-brand-dark1 px-2 py-0.5 rounded-full">GPA {currentGpa}</span>
                </td>
                <td className="px-5 py-3" />
              </tr>
            </tfoot>
          </table>
        </div>
      </motion.div>

    </div>
  );
};

export default StudentDashboard;
