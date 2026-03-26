import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, PlayCircle, FileText, CheckCircle, Clock,
  Download, MessageCircle, User, Calendar, ExternalLink,
  Video, Folder, Book, LayoutDashboard, Bell, AlertTriangle,
  ChevronRight, Star, Zap, ArrowUpRight, Lock, Eye
} from 'lucide-react';
import toast from 'react-hot-toast';

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Resource { name: string; type: 'pdf' | 'ppt' | 'doc'; url: string; size?: string }
interface Lecture {
  id: string; title: string; date: string; duration: string; videoUrl: string;
  isWatched: boolean; isNew?: boolean; chapter: string; instructor: string;
  resources: Resource[];
}
interface Assignment {
  id: string; title: string; dueDate: string; status: 'pending' | 'submitted' | 'graded';
  points?: number; type?: string;
}
interface Module {
  title: string; lectures: number; assignments: number; completed: boolean; locked?: boolean;
}
interface Course {
  id: string; code: string; name: string; instructor: string; department: string;
  semester: string; credits: number; progress: number; description: string;
  objectives: string[]; modules: Module[]; lectures: Lecture[];
  assignments: Assignment[];
  announcements: { id: string; date: string; title: string; content: string; important?: boolean }[];
  nextClass?: { date: string; time: string; topic: string; link: string };
  stats: { totalLectures: number; watched: number; totalModules: number; completedModules: number };
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const courses: Course[] = [
  {
    id: 'cs301', code: 'CS301', name: 'Data Structures & Algorithms',
    instructor: 'Dr. Alan Turing', department: 'School of Engineering',
    semester: 'Fall 2024', credits: 3, progress: 65,
    description: 'An in-depth study of fundamental data structures — trees, graphs, heaps, and hash tables — combined with the design and analysis of efficient algorithms for real-world problem solving.',
    objectives: ['Implement core data structures', 'Analyze algorithm complexity', 'Solve graph problems', 'Apply dynamic programming'],
    modules: [
      { title: 'Introduction to DSA', lectures: 4, assignments: 1, completed: true },
      { title: 'Arrays & Linked Lists', lectures: 5, assignments: 2, completed: true },
      { title: 'Stacks & Queues', lectures: 3, assignments: 1, completed: true },
      { title: 'Trees & Graphs', lectures: 6, assignments: 2, completed: false },
      { title: 'Hashing & Heaps', lectures: 4, assignments: 1, completed: false, locked: true },
    ],
    lectures: [
      { id: 'l1', title: 'Introduction to Binary Trees', date: 'Oct 15, 2024', duration: '45 min', videoUrl: '#', isWatched: true, chapter: 'Trees & Graphs', instructor: 'Dr. Alan Turing', resources: [{ name: 'Binary_Trees.pdf', type: 'pdf', url: '#', size: '2.4 MB' }] },
      { id: 'l2', title: 'AVL Trees and Rotations', date: 'Oct 18, 2024', duration: '50 min', videoUrl: '#', isWatched: false, isNew: true, chapter: 'Trees & Graphs', instructor: 'Dr. Alan Turing', resources: [{ name: 'AVL_Slides.ppt', type: 'ppt', url: '#', size: '1.8 MB' }] },
      { id: 'l3', title: 'Graph Traversal (BFS & DFS)', date: 'Oct 21, 2024', duration: '55 min', videoUrl: '#', isWatched: false, chapter: 'Trees & Graphs', instructor: 'Dr. Alan Turing', resources: [] },
    ],
    assignments: [
      { id: 'a1', title: 'Implement BST in C++', dueDate: 'Oct 25, 2024', status: 'pending', points: 20, type: 'Lab' },
      { id: 'a2', title: 'Graph Traversal Report', dueDate: 'Nov 1, 2024', status: 'pending', points: 30, type: 'Report' },
      { id: 'a3', title: 'Linked List Problems', dueDate: 'Oct 10, 2024', status: 'submitted', points: 15, type: 'Assignment' },
    ],
    announcements: [
      { id: 'an1', date: 'Oct 20, 2024', title: 'Mid-term Syllabus Updated', content: 'The mid-term now covers modules 1–3. Materials section updated.', important: true },
      { id: 'an2', date: 'Oct 18, 2024', title: 'Lab Session Moved', content: 'This week\'s lab is shifted to Friday, Room 204.', important: false },
    ],
    nextClass: { date: 'Oct 22, 2024', time: '10:00 AM', topic: 'Dijkstra\'s Algorithm', link: 'https://zoom.us/j/123456' },
    stats: { totalLectures: 18, watched: 10, totalModules: 5, completedModules: 3 },
  },
  {
    id: 'cs302', code: 'CS302', name: 'Computer Architecture',
    instructor: 'Prof. Grace Hopper', department: 'School of Engineering',
    semester: 'Fall 2024', credits: 3, progress: 40,
    description: 'Understanding the inner workings of computer systems including pipelining, memory hierarchy, cache design, and instruction-level parallelism.',
    objectives: ['Understand CPU design', 'Analyse pipeline hazards', 'Study memory systems', 'Evaluate performance'],
    modules: [
      { title: 'Digital Logic', lectures: 4, assignments: 1, completed: true },
      { title: 'Instruction Set Architecture', lectures: 5, assignments: 1, completed: true },
      { title: 'Pipelining', lectures: 4, assignments: 2, completed: false },
      { title: 'Memory Systems', lectures: 5, assignments: 1, completed: false, locked: true },
    ],
    lectures: [
      { id: 'l1', title: 'MIPS Instruction Set', date: 'Oct 12, 2024', duration: '60 min', videoUrl: '#', isWatched: true, chapter: 'Instruction Set Architecture', instructor: 'Prof. Grace Hopper', resources: [] },
      { id: 'l2', title: 'Pipeline Stages', date: 'Oct 16, 2024', duration: '55 min', videoUrl: '#', isWatched: false, isNew: true, chapter: 'Pipelining', instructor: 'Prof. Grace Hopper', resources: [{ name: 'Pipeline_Diagrams.pdf', type: 'pdf', url: '#', size: '3.1 MB' }] },
    ],
    assignments: [
      { id: 'a1', title: 'Pipeline Simulation', dueDate: 'Nov 1, 2024', status: 'pending', points: 25, type: 'Lab' },
    ],
    announcements: [],
    nextClass: { date: 'Oct 23, 2024', time: '02:00 PM', topic: 'Cache Memory Design', link: 'https://zoom.us/j/789012' },
    stats: { totalLectures: 18, watched: 7, totalModules: 4, completedModules: 2 },
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────
const tabs = [
  { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
  { id: 'lectures' as const, label: 'Lectures', icon: Video },
  { id: 'materials' as const, label: 'Materials', icon: Folder },
  { id: 'assignments' as const, label: 'Assignments', icon: FileText },
];

const Ring = ({ pct, color = '#8F00FC', size = 48 }: { pct: number; color?: string; size?: number }) => {
  const r = 14; const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className="-rotate-90">
      <circle cx="18" cy="18" r={r} fill="none" stroke="#E5E7EB" strokeWidth="3.5" />
      <circle cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth="3.5"
        strokeDasharray={`${(pct / 100) * c} ${c}`} strokeLinecap="round" />
    </svg>
  );
};

// ─── Component ─────────────────────────────────────────────────────────────────
const StudentCourses: React.FC = () => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0].id);
  const [activeTab, setActiveTab] = useState<'overview' | 'lectures' | 'materials' | 'assignments'>('overview');

  const course = courses.find(c => c.id === selectedCourseId) ?? courses[0];
  const allResources = course.lectures.flatMap(l => l.resources);
  const submittedCount = course.assignments.filter(a => a.status !== 'pending').length;
  const assignmentRate = Math.round((submittedCount / course.assignments.length) * 100) || 0;
  const lectureRate = Math.round((course.stats.watched / course.stats.totalLectures) * 100);

  return (
    <div className="flex flex-col gap-5 pb-8">

      {/* ── COURSE HEADER / CONTROL PANEL ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-brand-dark1 via-[#3d0077] to-brand-dark2 text-white rounded-2xl shadow-xl shadow-brand-dark1/20 overflow-hidden"
      >
        {/* Top strip */}
        <div className="relative px-6 pt-6 pb-5">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          <div className="absolute -top-8 -right-8 w-44 h-44 bg-white/5 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Left — course identity */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold tracking-widest text-white/50 uppercase">{course.department}</span>
                <span className="text-[10px] font-bold bg-white/20 text-white/90 px-2 py-0.5 rounded-full">{course.code}</span>
                <span className="text-[10px] font-bold bg-green-400/20 text-green-300 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <h1 className="text-xl font-bold leading-tight">{course.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-1.5">
                <div className="flex items-center gap-1.5 text-white/70 text-xs">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold shrink-0">
                    {course.instructor.charAt(0)}
                  </div>
                  {course.instructor}
                </div>
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="text-white/60 text-xs">{course.semester}</span>
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="text-white/60 text-xs">{course.credits} Credits</span>
              </div>
            </div>

            {/* Right — course switcher + ring */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative">
                <Ring pct={course.progress} color="#a78bfa" size={56} />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">{course.progress}%</span>
              </div>
              <select
                className="px-3 py-2 bg-white/15 border border-white/20 rounded-xl text-xs font-semibold text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
                value={selectedCourseId}
                onChange={e => { setSelectedCourseId(e.target.value); setActiveTab('overview'); }}
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id} className="bg-brand-dark1 text-white">{c.code} — {c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Statistics strip */}
        <div className="bg-black/20 border-t border-white/10 px-6 py-3 grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-white/10">
          {[
            { label: 'Lectures Watched', value: `${course.stats.watched}/${course.stats.totalLectures}`, icon: Video, pct: lectureRate },
            { label: 'Modules Done', value: `${course.stats.completedModules}/${course.stats.totalModules}`, icon: CheckCircle, pct: Math.round((course.stats.completedModules / course.stats.totalModules) * 100) },
            { label: 'Assignments', value: `${submittedCount}/${course.assignments.length}`, icon: FileText, pct: assignmentRate },
            { label: 'Course Progress', value: `${course.progress}%`, icon: Star, pct: course.progress },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-1 first:pl-0 last:pr-0">
              <div className="p-1.5 bg-white/10 rounded-lg shrink-0">
                <s.icon size={13} className="text-white/70" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold text-white/40 uppercase tracking-wider truncate">{s.label}</p>
                <p className="text-sm font-bold text-white">{s.value}</p>
                <div className="h-0.5 w-full bg-white/10 rounded mt-1 overflow-hidden">
                  <div className="h-full bg-purple-300/70 rounded transition-all" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── MAIN CONTENT + SIDEBAR ─────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-5">

        {/* ── MAIN CONTENT AREA ── */}
        <div className="flex-1 min-w-0 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">

          {/* Icon Tabs */}
          <div className="flex border-b border-gray-100 overflow-x-auto shrink-0">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-3.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-brand-dark1 bg-brand-dark1/4'
                    : 'text-gray-400 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="tabLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-dark1 rounded-t"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait">
              <motion.div key={selectedCourseId + activeTab}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
                className="space-y-5"
              >

                {/* ── OVERVIEW TAB ── */}
                {activeTab === 'overview' && (
                  <>
                    {/* Description + metadata row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2 bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-5">
                        <h3 className="font-bold text-brand-dark1 mb-2 flex items-center gap-2 text-sm">
                          <BookOpen size={15} /> Course Description
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{course.description}</p>
                        <div className="mt-4 pt-4 border-t border-purple-100">
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Learning Objectives</p>
                          <div className="grid grid-cols-2 gap-1.5">
                            {course.objectives.map((obj, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                                <CheckCircle size={12} className="text-green-500 shrink-0 mt-0.5" /> {obj}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {[
                          { label: 'Credits', value: `${course.credits} Credits`, icon: Star, color: 'bg-purple-100 text-purple-700' },
                          { label: 'Total Modules', value: `${course.stats.totalModules} Modules`, icon: Book, color: 'bg-blue-100 text-blue-700' },
                          { label: 'Total Lectures', value: `${course.stats.totalLectures} Hours`, icon: Clock, color: 'bg-green-100 text-green-700' },
                          { label: 'Semester', value: course.semester, icon: Calendar, color: 'bg-orange-100 text-orange-700' },
                        ].map((m, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <span className={`p-2 rounded-lg text-xs font-bold ${m.color}`}>
                              <m.icon size={14} />
                            </span>
                            <div>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">{m.label}</p>
                              <p className="text-sm font-bold text-gray-800">{m.value}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Progress summary analytics row */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Completion', pct: course.progress, color: '#8F00FC', sub: 'Course overall' },
                        { label: 'Lectures Watched', pct: lectureRate, color: '#3b82f6', sub: `${course.stats.watched} of ${course.stats.totalLectures}` },
                        { label: 'Assignments Done', pct: assignmentRate, color: '#10b981', sub: `${submittedCount} of ${course.assignments.length}` },
                      ].map((p, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                          <div className="relative shrink-0">
                            <Ring pct={p.pct} color={p.color} size={44} />
                            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">{p.pct}%</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-800">{p.label}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{p.sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Course Modules */}
                    <div>
                      <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <Book size={14} className="text-brand-dark1" /> Course Modules
                      </h3>
                      <div className="space-y-2">
                        {course.modules.map((mod, i) => (
                          <div key={i}
                            className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-200 group cursor-pointer ${
                              mod.locked ? 'bg-gray-50/60 border-gray-100 opacity-60' :
                              mod.completed ? 'bg-green-50/50 border-green-100 hover:border-green-200' :
                              'bg-white border-gray-100 hover:border-brand-dark1/30 hover:shadow-sm'
                            }`}
                          >
                            <div className={`w-8 h-8 shrink-0 rounded-xl flex items-center justify-center text-xs font-bold ${
                              mod.locked ? 'bg-gray-200 text-gray-400' :
                              mod.completed ? 'bg-green-500 text-white' :
                              'bg-brand-dark1/10 text-brand-dark1'
                            }`}>
                              {mod.locked ? <Lock size={12} /> : mod.completed ? <CheckCircle size={14} /> : i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-semibold truncate ${mod.locked ? 'text-gray-400' : 'text-gray-800'}`}>{mod.title}</p>
                              <p className="text-[10px] text-gray-400 mt-0.5">{mod.lectures} lectures · {mod.assignments} assignments</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {mod.completed && <span className="text-[10px] font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Done</span>}
                              {!mod.locked && !mod.completed && <span className="text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">In Progress</span>}
                              {mod.locked && <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Locked</span>}
                              <ChevronRight size={14} className="text-gray-300 group-hover:text-brand-dark1 transition-colors" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* ── LECTURES TAB ── */}
                {activeTab === 'lectures' && (
                  <div className="space-y-3">
                    {course.lectures.map((lec, idx) => (
                      <motion.div key={lec.id}
                        initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="group flex flex-col sm:flex-row gap-4 p-4 border border-gray-100 rounded-2xl hover:shadow-md hover:border-brand-dark1/20 transition-all duration-200 bg-white"
                      >
                        {/* Thumbnail */}
                        <div className="relative sm:w-44 w-full h-28 bg-gradient-to-br from-brand-dark1/80 to-brand-dark2/70 rounded-xl flex items-center justify-center overflow-hidden shrink-0 cursor-pointer group/thumb">
                          <Video size={28} className="text-white/50" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                              <PlayCircle size={22} className="text-brand-dark1 ml-0.5" />
                            </div>
                          </div>
                          <span className="absolute bottom-2 right-2 text-[10px] font-bold bg-black/60 text-white px-1.5 py-0.5 rounded">
                            {lec.duration}
                          </span>
                          {lec.isNew && (
                            <span className="absolute top-2 left-2 text-[9px] font-bold bg-green-500 text-white px-1.5 py-0.5 rounded-full">NEW</span>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-1.5">
                              <div>
                                <p className="text-[10px] font-bold text-brand-dark1/60 uppercase tracking-wider">{lec.chapter}</p>
                                <h3 className="font-bold text-gray-800 text-sm mt-0.5 leading-tight">{lec.title}</h3>
                              </div>
                              {lec.isWatched ? (
                                <span className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                                  <Eye size={10} /> Watched
                                </span>
                              ) : lec.isNew ? (
                                <span className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                                  <Zap size={10} /> New
                                </span>
                              ) : (
                                <span className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                                  <Clock size={10} /> Pending
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-3">
                              <span className="flex items-center gap-1"><User size={11} /> {lec.instructor}</span>
                              <span className="flex items-center gap-1"><Calendar size={11} /> {lec.date}</span>
                              <span className="flex items-center gap-1"><Clock size={11} /> {lec.duration}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-dark1 text-white text-xs font-bold rounded-xl hover:bg-brand-dark2 transition-colors shadow-sm">
                              <PlayCircle size={12} /> Watch Recording
                            </button>
                            {lec.resources.length > 0 && (
                              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-50 transition-colors">
                                <Download size={12} /> Materials ({lec.resources.length})
                              </button>
                            )}
                            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-50 transition-colors">
                              <FileText size={12} /> Notes
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* ── MATERIALS TAB ── */}
                {activeTab === 'materials' && (
                  <div>
                    {allResources.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="p-5 bg-gray-50 rounded-2xl mb-4">
                          <Folder size={36} className="text-gray-300" />
                        </div>
                        <p className="font-semibold text-gray-500">No materials uploaded yet</p>
                        <p className="text-xs text-gray-400 mt-1">Check back after the next lecture</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {allResources.map((res, idx) => (
                          <div key={idx}
                            className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl bg-white hover:shadow-sm hover:border-brand-dark1/20 transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`p-3 rounded-xl ${
                                res.type === 'pdf' ? 'bg-red-50 text-red-500' :
                                res.type === 'ppt' ? 'bg-orange-50 text-orange-500' :
                                'bg-blue-50 text-blue-500'
                              }`}>
                                <FileText size={18} />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-sm">{res.name}</p>
                                <p className="text-xs text-gray-400">{res.type?.toUpperCase()} · {res.size ?? 'N/A'}</p>
                              </div>
                            </div>
                            <button className="p-2 text-gray-300 group-hover:text-brand-dark1 group-hover:bg-purple-50 rounded-xl transition-all">
                              <Download size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ── ASSIGNMENTS TAB ── */}
                {activeTab === 'assignments' && (
                  <div className="space-y-3">
                    {/* Summary */}
                    <div className="grid grid-cols-3 gap-3 mb-1">
                      {[
                        { label: 'Total', val: course.assignments.length, color: 'text-gray-800', bg: 'bg-gray-50' },
                        { label: 'Pending', val: course.assignments.filter(a => a.status === 'pending').length, color: 'text-orange-600', bg: 'bg-orange-50' },
                        { label: 'Submitted', val: submittedCount, color: 'text-green-600', bg: 'bg-green-50' },
                      ].map((s, i) => (
                        <div key={i} className={`${s.bg} rounded-xl p-3 text-center border border-gray-100`}>
                          <p className={`text-xl font-bold ${s.color}`}>{s.val}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                        </div>
                      ))}
                    </div>

                    {course.assignments.map((a, idx) => (
                      <motion.div key={a.id}
                        initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl bg-white hover:shadow-sm hover:border-brand-dark1/20 transition-all group"
                      >
                        <div className={`p-3 rounded-xl shrink-0 ${
                          a.status === 'graded' ? 'bg-green-100 text-green-700' :
                          a.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          <FileText size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-gray-800 text-sm">{a.title}</h4>
                            {a.type && <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{a.type}</span>}
                          </div>
                          <div className="flex items-center gap-3 mt-0.5">
                            <p className="text-xs text-gray-400">Due: {a.dueDate}</p>
                            {a.points && <p className="text-xs text-gray-400">{a.points} pts</p>}
                          </div>
                        </div>
                        {a.status === 'pending' ? (
                          <button className="shrink-0 px-4 py-2 bg-brand-dark1 text-white text-xs font-bold rounded-xl hover:bg-brand-dark2 transition-colors shadow-sm">
                            Submit
                          </button>
                        ) : a.status === 'submitted' ? (
                          <span className="shrink-0 flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100">
                            <CheckCircle size={12} /> Submitted
                          </span>
                        ) : (
                          <span className="shrink-0 flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 px-3 py-1.5 rounded-xl border border-green-100">
                            <Star size={12} /> Graded
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── SIDEBAR ── */}
        <div className="w-full lg:w-72 flex flex-col gap-4 shrink-0">

          {/* Next Live Class */}
          {course.nextClass && (
            <div className="bg-gradient-to-br from-brand-dark1 to-brand-dark2 text-white rounded-2xl p-5 shadow-lg relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              <div className="relative z-10">
                <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3">Upcoming Live Session</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 bg-white/15 rounded-xl backdrop-blur-sm">
                    <Video size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-base">{course.nextClass.time}</p>
                    <p className="text-white/60 text-xs">{course.nextClass.date}</p>
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl px-3 py-2 mb-4 border border-white/10">
                  <p className="text-[10px] text-white/50 font-bold uppercase">Topic</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{course.nextClass.topic}</p>
                  <p className="text-[10px] text-white/40 mt-0.5">{course.instructor}</p>
                </div>
                <a href={course.nextClass.link} target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-white text-brand-dark1 font-bold rounded-xl hover:bg-gray-50 active:scale-95 transition-all text-sm shadow-sm"
                >
                  <ExternalLink size={14} /> Join Meeting
                </a>
              </div>
            </div>
          )}

          {/* Learning Insights */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3.5 border-b border-gray-50">
              <h3 className="text-xs font-bold text-gray-800 flex items-center gap-2">
                <ArrowUpRight size={13} className="text-brand-dark1" /> Learning Insights
              </h3>
            </div>
            <div className="p-4 space-y-3">
              {[
                { label: 'Course Progress', pct: course.progress, color: '#8F00FC' },
                { label: 'Lecture Completion', pct: lectureRate, color: '#3b82f6' },
                { label: 'Assignment Rate', pct: assignmentRate, color: '#10b981' },
              ].map((ins, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600 font-medium">{ins.label}</span>
                    <span className="font-bold text-gray-800">{ins.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${ins.pct}%`, backgroundColor: ins.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-50">
              <h3 className="text-xs font-bold text-gray-800 flex items-center gap-2">
                <Bell size={13} className="text-brand-dark1" /> Announcements
              </h3>
              {course.announcements.length > 0 && (
                <span className="text-[10px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">{course.announcements.length}</span>
              )}
            </div>
            {course.announcements.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-6 px-4">No announcements yet</p>
            ) : (
              <div className="divide-y divide-gray-50">
                {course.announcements.map(ann => (
                  <div key={ann.id}
                    className={`px-4 py-3.5 border-l-2 ${ann.important ? 'border-l-orange-400 bg-orange-50/20' : 'border-l-gray-200'} hover:bg-gray-50/50 transition-colors`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-0.5">
                      <h4 className="text-xs font-bold text-gray-800 leading-tight">{ann.title}</h4>
                      {ann.important && <AlertTriangle size={11} className="text-orange-500 shrink-0 mt-0.5" />}
                    </div>
                    <p className="text-[11px] text-gray-500 leading-relaxed">{ann.content}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{ann.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Discussion */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-white rounded-xl shadow-sm text-blue-600">
                <MessageCircle size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-800">Discussion Forum</h3>
                <p className="text-[10px] text-gray-500">12 active threads · 3 unanswered</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-3 mb-3 border border-blue-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Latest Question</p>
              <p className="text-xs text-gray-700 leading-snug">How does AVL tree rebalancing work during deletion?</p>
              <p className="text-[10px] text-gray-400 mt-1">Posted 2h ago</p>
            </div>
            <button 
              onClick={() => {
                toast.promise(
                  new Promise(resolve => setTimeout(resolve, 1000)),
                  {
                    loading: 'Posting question...',
                    success: 'Question posted successfully!',
                    error: 'Failed to post question.'
                  }
                );
              }}
              className="w-full py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:scale-95 transition-all text-xs shadow-sm"
            >
              Ask a Question
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentCourses;
