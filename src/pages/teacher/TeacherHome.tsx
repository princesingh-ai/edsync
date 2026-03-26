import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, Users, Plus,
  ClipboardCheck, BookOpen, Clock, AlertCircle,
  FileText, CheckCircle, UploadCloud, MessageSquare,
  Check, Play, ChevronRight, Zap, TrendingUp,
  BarChart3, Megaphone, GraduationCap, ArrowRight,
  Star, X
} from 'lucide-react';
import toast from 'react-hot-toast';

// ── DATA ────────────────────────────────────────────────────────────────────

const TODAY_CLASSES = [
  {
    id: 1, time: '09:00 AM', end: '10:30 AM', course: 'CS-301 Advanced Algorithms',
    room: 'Room 304', type: 'Lecture', students: 52, status: 'completed', color: '#10B981',
  },
  {
    id: 2, time: '11:30 AM', end: '01:30 PM', course: 'CS-302 Data Structures',
    room: 'Lab 2', type: 'Lab', students: 45, status: 'next', color: '#7C3AED',
  },
  {
    id: 3, time: '02:00 PM', end: '03:00 PM', course: 'CS-304 Software Engineering',
    room: 'Online (Zoom)', type: 'Seminar', students: 38, status: 'upcoming', color: '#0EA5E9',
  },
];

const ACTION_REQUIRED = [
  { id: 1, icon: FileText,       title: '12 Assignments Pending',    sub: 'CS-301 Mid-term',          color: 'text-violet-600 bg-violet-50', action: 'Grade Now',  border: 'hover:border-violet-200', path: '/teacher/assignments' },
  { id: 2, icon: BookOpen,       title: '3 Re-evaluation Requests',  sub: 'CS-302 Final',             color: 'text-sky-600 bg-sky-50',       action: 'Review',     border: 'hover:border-sky-200',    path: '/teacher/requests' },
  { id: 3, icon: MessageSquare,  title: '8 Student Doubts',          sub: 'Across 3 courses',         color: 'text-emerald-600 bg-emerald-50', action: 'Reply',   border: 'hover:border-emerald-200', path: '/teacher/messages' },
  { id: 4, icon: Megaphone,      title: '1 Pending Announcement',    sub: 'CS-304 deadline reminder', color: 'text-amber-600 bg-amber-50',   action: 'Publish',    border: 'hover:border-amber-200',  path: '/teacher/announcements' },
];

const QUICK_TOOLS = [
  { icon: UploadCloud,   label: 'Materials',  path: '/teacher/materials',     color: 'text-violet-600 bg-violet-50 group-hover:bg-violet-100' },
  { icon: Megaphone,     label: 'Announce',   path: '/teacher/announcements', color: 'text-sky-600 bg-sky-50 group-hover:bg-sky-100'           },
  { icon: MessageSquare, label: 'Messages',   path: '/teacher/messages',      color: 'text-emerald-600 bg-emerald-50 group-hover:bg-emerald-100' },
  { icon: Users,         label: 'Students',   path: '/teacher/students',      color: 'text-amber-600 bg-amber-50 group-hover:bg-amber-100'      },
  { icon: Calendar,      label: 'Schedule',   path: '/teacher/schedule',      color: 'text-rose-600 bg-rose-50 group-hover:bg-rose-100'         },
  { icon: BarChart3,     label: 'Analytics',  path: '/teacher/analytics',     color: 'text-indigo-600 bg-indigo-50 group-hover:bg-indigo-100'   },
];

const STAT_CARDS = [
  { label: 'Total Students',   value: '135',   icon: GraduationCap, color: 'text-violet-600 bg-violet-50' },
  { label: 'Avg Attendance',   value: '87.4%', icon: TrendingUp,    color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Assignments Due',  value: '12',    icon: FileText,      color: 'text-amber-600 bg-amber-50'    },
  { label: 'Class Rating',     value: '4.8★',  icon: Star,          color: 'text-sky-600 bg-sky-50'        },
];

const statusMeta: Record<string, { label: string; bg: string; dot: string; textColor: string }> = {
  completed: { label: 'COMPLETED', bg: 'bg-gray-100',   dot: 'bg-gray-400',   textColor: 'text-gray-500'   },
  next:      { label: 'UP NEXT',   bg: 'bg-violet-100', dot: 'bg-violet-500', textColor: 'text-violet-700' },
  upcoming:  { label: 'UPCOMING',  bg: 'bg-sky-100',    dot: 'bg-sky-400',    textColor: 'text-sky-700'    },
};

// ── CARD wrapper ──────────────────────────────────────────────────────────
const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
    {children}
  </div>
);

const SectionHeader: React.FC<{ icon: React.ElementType; iconCls: string; title: string; badge?: { label: string; cls: string } }> =
  ({ icon: Icon, iconCls, title, badge }) => (
    <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
      <h2 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
        <Icon size={15} className={iconCls} /> {title}
      </h2>
      {badge && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${badge.cls}`}>{badge.label}</span>}
    </div>
  );

// ── COMPONENT ──────────────────────────────────────────────────────────────
const TeacherHome: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Grade CS-301 Midterm Papers',   done: false, priority: 'high',   due: 'Today'    },
    { id: 2, text: 'Post week 4 reading materials', done: true,  priority: 'medium', due: 'Done'     },
    { id: 3, text: 'Finalize project rubric',       done: false, priority: 'high',   due: 'Tomorrow' },
    { id: 4, text: 'Reply to parent emails',        done: false, priority: 'low',    due: 'Fri'      },
    { id: 5, text: 'Update CS-304 lecture slides',  done: false, priority: 'medium', due: 'Wed'      },
  ]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask]         = useState('');

  const toggleTask = (id: number) => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks(ts => [...ts, { id: Date.now(), text: newTask.trim(), done: false, priority: 'medium', due: 'Soon' }]);
    setNewTask(''); setShowAddTask(false);
  };

  const nextClass = TODAY_CLASSES.find(c => c.status === 'next');
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const priorityStyle = (p: string) =>
    p === 'high'   ? 'bg-red-50 text-red-600 border-red-100'
    : p === 'medium' ? 'bg-orange-50 text-orange-600 border-orange-100'
    : 'bg-gray-100 text-gray-400 border-gray-100';

  const fadeIn = (delay = 0) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2, delay, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  });

  return (
    <div className="space-y-4 max-w-7xl mx-auto pb-10">

      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <motion.div {...fadeIn(0)}
        className="relative overflow-hidden rounded-xl px-6 py-5 shadow-sm border border-white/10"
        style={{ background: 'linear-gradient(135deg, #3B0764 0%, #6D28D9 100%)' }}
      >
        {/* subtle texture circles */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5 blur-2xl opacity-50 mix-blend-overlay" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/5 blur-2xl opacity-50 mix-blend-overlay" />

        <div className="relative z-10 flex flex-col lg:flex-row gap-5 items-start lg:items-center justify-between">
          {/* Left */}
          <div>
            <p className="text-purple-300 text-xs font-semibold mb-0.5 tracking-wide">
              {greeting} &nbsp;·&nbsp;
              {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
            <h1 className="text-2xl font-extrabold text-white leading-tight mb-3 tracking-tight">
              Prof. Anderson 👋
            </h1>

            {nextClass ? (
              <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 max-w-sm">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Clock size={15} className="text-purple-200" />
                </div>
                <div>
                  <p className="text-purple-300 text-[10px] font-bold uppercase tracking-widest">Next Class · {nextClass.time}</p>
                  <p className="text-white font-bold text-sm leading-tight">{nextClass.course}</p>
                  <p className="text-purple-200 text-[11px] mt-0.5">{nextClass.room} · {nextClass.students} students</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15">
                <CheckCircle size={14} className="text-emerald-300" />
                <span className="text-white font-semibold text-sm">All classes done for today!</span>
              </div>
            )}
          </div>

          {/* Right: actions */}
          <div className="flex flex-row lg:flex-col gap-2 shrink-0">
            <button 
              onClick={() => {
                toast.promise(
                  new Promise(resolve => setTimeout(resolve, 800)),
                  {
                    loading: 'Initializing classroom environment...',
                    success: 'Classroom started!',
                    error: 'Failed to start class.'
                  }
                ).then(() => navigate('/teacher/schedule'));
              }} 
              className="flex items-center gap-2 px-4 py-2 bg-white text-purple-800 font-bold text-xs rounded-lg shadow hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
            >
              <Play size={13} className="fill-purple-800" /> Start Class
            </button>
            <button onClick={() => navigate('/teacher/materials')} className="flex items-center gap-2 px-4 py-2 bg-white/12 text-white font-bold text-xs rounded-lg border border-white/20 hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-150">
              <BookOpen size={13} /> Open Materials
            </button>
            <button onClick={() => navigate('/teacher/attendance')} className="flex items-center gap-2 px-4 py-2 bg-white/12 text-white font-bold text-xs rounded-lg border border-white/20 hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-150">
              <ClipboardCheck size={13} /> Mark Attendance
            </button>
          </div>
        </div>
      </motion.div>

      {/* ── 2. STAT STRIP ─────────────────────────────────────────────── */}
      <motion.div {...fadeIn(0.04)} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STAT_CARDS.map((s, i) => (
          <motion.div key={i} {...fadeIn(0.05 + i * 0.03)}
            className="bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-3 flex items-center gap-3 hover:shadow-md transition-shadow duration-150"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${s.color}`}>
              <s.icon size={17} />
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-900 leading-none">{s.value}</p>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── 3. MAIN GRID ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* LEFT — 2/3 */}
        <div className="xl:col-span-2 space-y-4">

          {/* TODAY'S CLASSES */}
          <motion.div {...fadeIn(0.1)}>
            <Card>
              <SectionHeader
                icon={Calendar} iconCls="text-violet-600" title="Today's Teaching Plan"
                badge={{ label: `${TODAY_CLASSES.length} classes`, cls: 'bg-violet-50 text-violet-700 border-violet-100' }}
              />
              <div className="divide-y divide-gray-100">
                {TODAY_CLASSES.map(cls => {
                  const meta = statusMeta[cls.status];
                  const isNext = cls.status === 'next';
                  const isDone = cls.status === 'completed';
                  return (
                    <div key={cls.id}
                      className={`relative px-5 py-3.5 flex flex-col sm:flex-row gap-3 sm:items-center transition-colors duration-150
                        ${isNext ? 'bg-brand-dark1/5 dark:bg-[#7C3AED]/10' : isDone ? '' : 'hover:bg-gray-100/40'}`}
                    >
                      {isNext && <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-violet-500 rounded-r" />}

                      {/* Time */}
                      <div className="w-24 shrink-0">
                        <p className={`font-bold text-xs ${isDone ? 'text-gray-400' : 'text-gray-800'}`}>{cls.time}</p>
                        <p className="text-[10px] text-gray-400">{cls.end}</p>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <h3 className={`font-semibold text-sm ${isDone ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                            {cls.course}
                          </h3>
                          <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full ${meta.bg} ${meta.textColor}`}>
                            <span className={`w-1 h-1 rounded-full ${meta.dot}`} />{meta.label}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2.5 text-[11px] text-gray-400 font-medium">
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: cls.color }} />{cls.type}
                          </span>
                          <span className="flex items-center gap-1"><BookOpen size={10} />{cls.room}</span>
                          <span className="flex items-center gap-1"><Users size={10} />{cls.students} students</span>
                        </div>
                      </div>

                      {/* CTA */}
                      {!isDone && (
                        <button
                          onClick={() => navigate('/teacher/schedule')}
                          className={`shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 hover:-translate-y-0.5
                            ${isNext ? 'text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-white/5 dark:text-[var(--text-primary)] dark:hover:bg-[var(--surface-raised)]'}`}
                          style={isNext ? { background: 'linear-gradient(135deg, #6D28D9, #4F46E5)' } : {}}
                        >
                          {cls.room.includes('Online') ? <><Play size={11} /> Start</> : <><Zap size={11} /> Open</>}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          </motion.div>

          {/* ACTION REQUIRED */}
          <motion.div {...fadeIn(0.15)}>
            <Card>
              <SectionHeader
                icon={AlertCircle} iconCls="text-red-500" title="Action Required"
                badge={{ label: '4 items', cls: 'bg-red-50 text-red-600 border-red-100' }}
              />
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {ACTION_REQUIRED.map(item => (
                  <div key={item.id}
                    className={`group flex gap-3 p-3.5 rounded-xl border border-gray-100 cursor-pointer
                      hover:-translate-y-0.5 hover:shadow-sm transition-all duration-150 ${item.border}`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                      <item.icon size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-gray-900 leading-snug group-hover:text-violet-700 transition-colors">{item.title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5 truncate">{item.sub}</p>
                      <button onClick={() => navigate(item.path)} className="mt-1 flex items-center gap-0.5 text-[10px] font-bold text-violet-600 hover:text-violet-800 transition-colors">
                        {item.action} <ArrowRight size={9} className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="space-y-4">

          {/* QUICK ACTIONS */}
          <motion.div {...fadeIn(0.12)}>
            <Card className="p-4">
              <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Actions</h2>
              <div className="flex flex-col gap-1.5">
                {[
                  { icon: ClipboardCheck, label: 'Mark Attendance',  sub: 'CS-302 Lab 2 — Next', primary: true, path: '/teacher/attendance' },
                  { icon: UploadCloud,    label: 'Upload Material',  sub: 'Add to any course', path: '/teacher/materials' },
                  { icon: FileText,       label: 'Create Assignment',sub: 'New task for students', path: '/teacher/assignments' },
                  { icon: MessageSquare,  label: 'Message Class',    sub: 'Broadcast to class', path: '/teacher/messages' },
                  { icon: Play,           label: 'Start Session',    sub: 'Launch virtual room', path: '/teacher/schedule' },
                ].map((a, i) => (
                  <button key={i}
                    onClick={() => navigate(a.path)}
                    className={`group flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-left transition-all duration-150 hover:-translate-y-0.5
                      ${a.primary ? 'text-white shadow-sm hover:shadow' : 'bg-gray-50 dark:bg-transparent dark:hover:bg-[var(--surface-raised)] hover:bg-violet-50'}`}
                    style={a.primary ? { background: 'linear-gradient(135deg, #6D28D9, #4F46E5)' } : {}}
                  >
                    <div className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${a.primary ? 'bg-white/20' : 'bg-white dark:bg-white/5 border border-gray-100 dark:border-[var(--border-subtle)]'}`}>
                      <a.icon size={13} className={a.primary ? 'text-white' : 'text-violet-600 dark:text-[var(--text-secondary)] group-hover:dark:text-[var(--text-primary)]'} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs font-bold ${a.primary ? 'text-white' : 'text-gray-800 dark:text-[var(--text-primary)]'}`}>{a.label}</p>
                      <p className={`text-[10px] font-medium ${a.primary ? 'text-purple-200' : 'text-gray-400 dark:text-[var(--text-secondary)]'}`}>{a.sub}</p>
                    </div>
                    <ChevronRight size={12} className={`ml-auto opacity-40 shrink-0 group-hover:translate-x-0.5 transition-transform ${a.primary ? 'text-white' : 'text-gray-400 dark:text-[var(--text-secondary)]'}`} />
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* TO-DO */}
          <motion.div {...fadeIn(0.17)}>
            <Card>
              <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-emerald-500" /> Daily Tasks
                </h2>
                <button onClick={() => setShowAddTask(v => !v)}
                  className="p-1 rounded-lg text-violet-600 hover:bg-violet-50 transition-colors">
                  {showAddTask ? <X size={14} /> : <Plus size={14} />}
                </button>
              </div>

              <AnimatePresence>
                {showAddTask && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="px-4 pt-2.5 pb-2 flex gap-2">
                      <input autoFocus value={newTask} onChange={e => setNewTask(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTask()}
                        placeholder="Add a task..."
                        className="flex-1 text-xs px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 outline-none focus:border-violet-400 text-gray-800 placeholder-gray-400"
                      />
                      <button onClick={addTask} className="px-3 py-1.5 rounded-lg text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg,#6D28D9,#4F46E5)' }}>Add</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="p-3 space-y-1.5 max-h-64 overflow-y-auto">
                {tasks.map(t => (
                  <div key={t.id} onClick={() => toggleTask(t.id)}
                    className={`flex items-start gap-2.5 px-3 py-2.5 rounded-lg border cursor-pointer transition-all duration-150
                      ${t.done ? 'bg-gray-50 dark:bg-white/5 border-gray-100 opacity-55 text-gray-400' : 'bg-white border-gray-100 hover:border-violet-200 hover:shadow-sm'}`}
                  >
                    <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors
                      ${t.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300'}`}>
                      {t.done && <Check size={9} strokeWidth={3} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-semibold leading-snug ${t.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>{t.text}</p>
                      {!t.done && (
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${priorityStyle(t.priority)}`}>{t.priority}</span>
                          <span className="text-[9px] text-gray-400 font-medium">{t.due}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* QUICK TOOLS */}
          <motion.div {...fadeIn(0.22)}>
            <Card className="p-4">
              <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Tools</h2>
              <div className="grid grid-cols-3 gap-2">
                {QUICK_TOOLS.map((tool, i) => (
                  <button key={i} onClick={() => navigate(tool.path)}
                    className="group flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl bg-gray-50 dark:bg-transparent dark:hover:bg-[var(--surface-raised)] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-150"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all group-hover:scale-105 ${tool.color} dark:bg-white/5 dark:text-[var(--text-secondary)] group-hover:dark:text-[var(--text-primary)]`}>
                      <tool.icon size={15} />
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 dark:text-[var(--text-secondary)] group-hover:text-gray-900 group-hover:dark:text-[var(--text-primary)] transition-colors">{tool.label}</span>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default TeacherHome;
