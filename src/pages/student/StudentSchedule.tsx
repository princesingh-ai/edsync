import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon, Clock, MapPin, Video, User,
  ChevronLeft, ChevronRight, Download, Bell, AlertCircle,
  BookOpen, Beaker, Monitor, Users, ExternalLink, AlertTriangle,
  Info, Zap
} from 'lucide-react';
import toast from 'react-hot-toast';
import {
  format, addDays, startOfWeek, endOfWeek, startOfMonth,
  endOfMonth, eachDayOfInterval, isSameMonth, isSameDay,
  addMonths, subMonths, isToday, parseISO, differenceInMinutes
} from 'date-fns';

// ─── Types ─────────────────────────────────────────────────────────────────────
type ViewMode = 'day' | 'week' | 'month' | 'timetable';
type ClassType = 'lecture' | 'lab' | 'seminar' | 'online' | 'exam' | 'deadline';

interface ScheduleEvent {
  id: number; title: string; type: ClassType;
  startTime: string; endTime: string;
  instructor?: string; location?: string; link?: string;
  day?: string; // for timetable: 'Mon'|'Tue'...
  slot?: string; // for timetable: '09:00'
  code?: string;
  topics?: string[];
  instructions?: string;
  assignments?: { id: number; title: string; due: string }[];
}

// ─── Timetable data ────────────────────────────────────────────────────────────
const timetableSlots = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'];
const timetableDays  = ['Mon','Tue','Wed','Thu','Fri'];

const timetableEvents: ScheduleEvent[] = [
  { id: 1,  title: 'Advanced Mathematics',   type: 'lecture', startTime:'09:00', endTime:'10:30', instructor:'Dr. Alan Turing',         location:'Room 301',   day:'Mon', slot:'09:00', code: 'MATH-301', topics: ['Linear Algebra', 'Eigenvectors', 'Matrix Transformations'], instructions: 'Bring your completed problem set 4.', assignments: [{id: 1, title: 'Problem Set 4', due: 'Tomorrow'}] },
  { id: 2,  title: 'Data Structures Lab',     type: 'lab',     startTime:'11:00', endTime:'12:30', instructor:'Prof. Grace Hopper',       location:'Lab 2',      day:'Tue', slot:'11:00', code: 'CS-202L', topics: ['Binary Trees', 'AVL Implementation'], instructions: 'Review the AVL rotation slides before lab.' },
  { id: 3,  title: 'Physics Seminar',          type: 'seminar', startTime:'14:00', endTime:'15:00', instructor:'Prof. Marie Curie',        location:'Zoom', link:'https://zoom.us/j/123456', day:'Wed', slot:'14:00', code: 'PHYS-400', topics: ['Quantum Mechanics Intro', 'Wave-Particle Duality'] },
  { id: 4,  title: 'Computer Architecture',   type: 'lecture', startTime:'09:00', endTime:'10:30', instructor:'Prof. Grace Hopper',       location:'Room 202',   day:'Thu', slot:'09:00', code: 'CS-301' },
  { id: 5,  title: 'Chemistry Lab',           type: 'lab',     startTime:'11:00', endTime:'13:00', instructor:'Dr. Rosalind Franklin',   location:'Chem Lab 1', day:'Fri', slot:'11:00', code: 'CHEM-205L' },
  { id: 6,  title: 'Web Development',         type: 'online',  startTime:'14:00', endTime:'15:30', instructor:'Dr. Tim Berners-Lee',     location:'Online',     link:'https://meet.google.com/abc', day:'Thu', slot:'14:00', code: 'CS-412' },
  { id: 7,  title: 'DSA Lecture',             type: 'lecture', startTime:'11:00', endTime:'12:30', instructor:'Dr. Alan Turing',         location:'Room 101',   day:'Mon', slot:'11:00', code: 'CS-202', topics: ['Graph Traversal', 'BFS vs DFS'], instructions: 'Prepare questions about Dijkstra algorithm.' },
  { id: 8,  title: 'English Workshop',        type: 'seminar', startTime:'09:00', endTime:'10:00', instructor:'Prof. Jane Austen',       location:'Room 410',   day:'Wed', slot:'09:00', code: 'ENG-101' },
];

// live events for today (demo)
const todayEvents: ScheduleEvent[] = [
  { id: 1, title:'Advanced Mathematics', type:'lecture', startTime: new Date(new Date().setHours(9,0,0,0)).toISOString(), endTime: new Date(new Date().setHours(10,30,0,0)).toISOString(), instructor:'Dr. Alan Turing', location:'Room 301', day:'Mon', slot:'09:00', code: 'MATH-301', topics: ['Linear Algebra', 'Eigenvectors', 'Matrix Transformations'], instructions: 'Bring your completed problem set 4.', assignments: [{id: 1, title: 'Problem Set 4', due: 'Tomorrow'}] },
  { id: 7, title:'DSA Lecture',          type:'lecture', startTime: new Date(new Date().setHours(11,0,0,0)).toISOString(), endTime: new Date(new Date().setHours(12,30,0,0)).toISOString(), instructor:'Dr. Alan Turing', location:'Room 101', day:'Mon', slot:'11:00', code: 'CS-202', topics: ['Graph Traversal', 'BFS vs DFS'], instructions: 'Prepare questions about Dijkstra algorithm.' },
  { id: 3, title:'Physics Seminar',      type:'seminar', startTime: new Date(new Date().setHours(14,0,0,0)).toISOString(), endTime: new Date(new Date().setHours(15,0,0,0)).toISOString(),  instructor:'Prof. Marie Curie', location:'Zoom', link:'https://zoom.us/j/123456', day:'Mon', slot:'14:00', code: 'PHYS-400', topics: ['Quantum Mechanics Intro', 'Wave-Particle Duality'] },
];

const calendarEvents: ScheduleEvent[] = [
  ...todayEvents,
  { id: 10, title:'Physics Mid-term', type:'exam',     startTime: addDays(new Date(), 2).toISOString(), endTime: addDays(new Date(), 2).toISOString(), location:'Exam Hall A' },
  { id: 11, title:'Project Deadline', type:'deadline', startTime: addDays(new Date(), 1).toISOString(), endTime: addDays(new Date(), 1).toISOString() },
];

const reminders = [
  { id: 1, label: 'Calculus Assignment due tomorrow', sub: 'Problem Set 3 — 50 pts', level: 'urgent'  as const, icon: AlertTriangle },
  { id: 2, label: 'Physics Mid-term in 2 days',       sub: 'Exam Hall A, 9:00 AM',  level: 'critical' as const, icon: AlertCircle },
  { id: 3, label: 'Mid-term schedule released',       sub: 'Check your exam dates',  level: 'info'    as const, icon: Info },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────
const typeConfig: Record<ClassType, { bg: string; text: string; border: string; accent: string; icon: React.ElementType; label: string }> = {
  lecture:  { bg:'bg-blue-50',   text:'text-blue-700',   border:'border-blue-200',  accent:'bg-blue-500',   icon: BookOpen, label:'Lecture'  },
  lab:      { bg:'bg-green-50',  text:'text-green-700',  border:'border-green-200', accent:'bg-green-500',  icon: Beaker,   label:'Lab'      },
  seminar:  { bg:'bg-purple-50', text:'text-purple-700', border:'border-purple-200',accent:'bg-purple-500', icon: Users,    label:'Seminar'  },
  online:   { bg:'bg-teal-50',   text:'text-teal-700',   border:'border-teal-200',  accent:'bg-teal-500',   icon: Monitor,  label:'Online'   },
  exam:     { bg:'bg-red-50',    text:'text-red-700',    border:'border-red-200',   accent:'bg-red-500',    icon: AlertCircle, label:'Exam'  },
  deadline: { bg:'bg-orange-50', text:'text-orange-700', border:'border-orange-200',accent:'bg-orange-500', icon: Clock,    label:'Deadline' },
};

const reminderConfig = {
  urgent:   { bg:'bg-orange-50', border:'border-orange-100', text:'text-orange-700', dot:'bg-orange-400' },
  critical: { bg:'bg-red-50',    border:'border-red-100',    text:'text-red-700',    dot:'bg-red-400'    },
  info:     { bg:'bg-blue-50',   border:'border-blue-100',   text:'text-blue-700',   dot:'bg-blue-400'   },
};

function getCountdown(isoTime: string) {
  const mins = differenceInMinutes(parseISO(isoTime), new Date());
  if (mins < 0) return 'In progress';
  if (mins < 60) return `Starts in ${mins}m`;
  return `Starts in ${Math.floor(mins / 60)}h ${mins % 60}m`;
}

// ─── Component ─────────────────────────────────────────────────────────────────
const StudentSchedule: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('timetable');
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);
  // force re-render every minute for countdowns
  useEffect(() => {
    const id = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const upNext = todayEvents.find(e => differenceInMinutes(parseISO(e.startTime), new Date()) > -90);

  const daysInView = () => {
    if (viewMode === 'month') return eachDayOfInterval({ start: startOfWeek(startOfMonth(currentDate)), end: endOfWeek(endOfMonth(currentDate)) });
    if (viewMode === 'week')  return eachDayOfInterval({ start: startOfWeek(currentDate, { weekStartsOn: 1 }), end: endOfWeek(currentDate, { weekStartsOn: 1 }) });
    return [currentDate];
  };

  const navigate = (dir: 1 | -1) => {
    if (viewMode === 'month') setCurrentDate(dir > 0 ? addMonths(currentDate, 1) : subMonths(currentDate, 1));
    else if (viewMode === 'week') setCurrentDate(addDays(currentDate, dir * 7));
    else setCurrentDate(addDays(currentDate, dir));
  };

  const getEventsForDay = (date: Date) => calendarEvents.filter(e => isSameDay(parseISO(e.startTime), date));

  const getTimetableEvent = (day: string, slot: string) =>
    timetableEvents.find(e => e.day === day && e.slot === slot);

  const headerLabel = viewMode === 'month'
    ? format(currentDate, 'MMMM yyyy')
    : viewMode === 'week'
    ? `${format(startOfWeek(currentDate, { weekStartsOn: 1 }), 'MMM d')} – ${format(endOfWeek(currentDate, { weekStartsOn: 1 }), 'MMM d, yyyy')}`
    : format(currentDate, 'EEEE, MMMM d, yyyy');

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-90px)]">

      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 flex flex-wrap items-center gap-3 justify-between">
        <div>
          <h1 className="text-base font-bold text-gray-800">Schedule</h1>
          <p className="text-xs text-gray-400">Your weekly academic timetable</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* View switcher */}
          <div className="flex bg-gray-100 p-0.5 rounded-xl">
            {(['day','week','month','timetable'] as ViewMode[]).map(m => (
              <button key={m} onClick={() => setViewMode(m)}
                className={`px-3 py-1.5 rounded-[10px] text-xs font-bold transition-all duration-150 capitalize ${
                  viewMode === m ? 'bg-white text-brand-dark1 shadow-sm' : 'text-gray-400 hover:text-gray-700'
                }`}
              >{m}</button>
            ))}
          </div>

          {/* Nav (hidden in timetable mode) */}
          {viewMode !== 'timetable' && (
            <div className="flex items-center gap-1">
              <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"><ChevronLeft size={16} /></button>
              <span className="text-xs font-semibold text-gray-700 px-1 whitespace-nowrap">{headerLabel}</span>
              <button onClick={() => navigate(1)}  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"><ChevronRight size={16} /></button>
              <button onClick={() => setCurrentDate(new Date())} className="px-2.5 py-1.5 text-xs font-bold text-brand-dark1 bg-brand-dark1/10 rounded-lg hover:bg-brand-dark1/15 transition-colors ml-1">Today</button>
            </div>
          )}

          <button 
            onClick={() => {
              toast.promise(
                new Promise(resolve => setTimeout(resolve, 1500)),
                {
                  loading: 'Exporting timetable...',
                  success: 'Timetable exported successfully!',
                  error: 'Failed to export timetable.'
                }
              );
            }}
            className="p-2 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-brand-dark1 transition-colors"
          >
            <Download size={15} />
          </button>
          <button className="p-2 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-brand-dark1 transition-colors relative">
            <Bell size={15} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
          </button>
        </div>
      </div>

      {/* ── MAIN SPLIT ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 overflow-hidden min-h-0">

        {/* ── LEFT: CALENDAR / TIMETABLE ── */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-0">
          <AnimatePresence mode="wait">
            <motion.div key={viewMode}
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}
              className="flex-1 overflow-auto min-h-0"
            >

              {/* ── TIMETABLE VIEW ── */}
              {viewMode === 'timetable' && (
                <div className="overflow-x-auto h-full">
                  <table className="w-full min-w-[640px] border-collapse">
                    <thead className="sticky top-0 z-10 bg-white border-b border-gray-100">
                      <tr>
                        <th className="py-3 px-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest w-20">Time</th>
                        {timetableDays.map(d => (
                          <th key={d} className="py-3 px-2 text-center text-[10px] font-bold text-gray-500 uppercase tracking-widest border-l border-gray-50">
                            <span className="block">{d}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {timetableSlots.map((slot, si) => (
                        <tr key={slot} className={si % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}>
                          <td className="py-2 px-3 text-xs font-bold text-gray-300 border-b border-gray-50 align-top whitespace-nowrap">{slot}</td>
                          {timetableDays.map(day => {
                            const ev = getTimetableEvent(day, slot);
                            const cfg = ev ? typeConfig[ev.type] : null;
                            const TypeIcon = cfg?.icon;
                            return (
                              <td key={day} className="p-1.5 border-b border-gray-50 border-l border-gray-50 h-16 align-top">
                                {ev && cfg && TypeIcon && (
                                  <motion.div
                                    whileHover={{ scale: 1.02, y: -1 }}
                                    onClick={() => {
                                      const clickedEvent = { ...ev, startTime: new Date(new Date().setHours(parseInt(ev.startTime), 0, 0, 0)).toISOString(), endTime: new Date(new Date().setHours(parseInt(ev.endTime), 0, 0, 0)).toISOString() };
                                      setSelectedEvent(clickedEvent);
                                      const detailsPanel = document.getElementById('class-details-panel');
                                      if (detailsPanel) detailsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                    }}
                                    className={`h-full rounded-xl border cursor-pointer shadow-sm transition-all overflow-hidden ${cfg.bg} ${cfg.border} group`}
                                  >
                                    <div className={`h-1 w-full ${cfg.accent}`} />
                                    <div className="px-2 py-1">
                                      <div className="flex items-start gap-1">
                                        <TypeIcon size={10} className={`${cfg.text} shrink-0 mt-0.5`} />
                                        <p className={`text-[10px] font-bold leading-tight ${cfg.text} line-clamp-2`}>{ev.title}</p>
                                      </div>
                                      {ev.location && (
                                        <p className="text-[9px] text-gray-400 mt-0.5 flex items-center gap-0.5">
                                          <MapPin size={8} /> {ev.location}
                                        </p>
                                      )}
                                    </div>
                                  </motion.div>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* ── MONTH VIEW ── */}
              {viewMode === 'month' && (
                <div className="p-4 h-full">
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                      <div key={d} className="text-center text-[10px] font-bold text-gray-400 uppercase py-1">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {daysInView().map((day, i) => {
                      const evts = getEventsForDay(day);
                      return (
                        <div key={i} className={`min-h-[72px] p-1.5 rounded-xl border transition-all ${
                          !isSameMonth(day, currentDate) ? 'bg-gray-50 border-transparent' :
                          isToday(day) ? 'bg-brand-dark1/5 border-brand-dark1/20' : 'bg-white border-gray-100 hover:border-gray-200'
                        }`}>
                          <div className={`text-xs font-bold mb-1 w-6 h-6 flex items-center justify-center rounded-full ${isToday(day) ? 'bg-brand-dark1 text-white' : isSameMonth(day, currentDate) ? 'text-gray-700' : 'text-gray-300'}`}>
                            {format(day, 'd')}
                          </div>
                          <div className="space-y-0.5">
                            {evts.slice(0, 2).map(e => {
                              const c = typeConfig[e.type];
                              return (
                                <div key={e.id} onClick={() => setSelectedEvent(e)}
                                  className={`text-[9px] px-1.5 py-0.5 rounded-md truncate font-bold cursor-pointer ${c.bg} ${c.text}`}
                                >{e.title}</div>
                              );
                            })}
                            {evts.length > 2 && <div className="text-[9px] text-gray-400 px-1">+{evts.length - 2} more</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ── WEEK / DAY VIEW ── */}
              {(viewMode === 'week' || viewMode === 'day') && (
                <div className="p-4 space-y-3">
                  {daysInView().map((day, i) => {
                    const evts = getEventsForDay(day);
                    return (
                      <div key={i} className={`flex gap-4 p-3 rounded-2xl border ${isToday(day) ? 'bg-brand-dark1/3 border-brand-dark1/15' : 'bg-gray-50/40 border-gray-100'}`}>
                        <div className="w-12 text-center shrink-0">
                          <p className="text-[10px] font-bold text-gray-400 uppercase">{format(day, 'EEE')}</p>
                          <div className={`text-xl font-bold mt-0.5 w-9 h-9 flex items-center justify-center rounded-xl mx-auto ${isToday(day) ? 'bg-brand-dark1 text-white' : 'text-gray-700'}`}>
                            {format(day, 'd')}
                          </div>
                        </div>
                        <div className="flex-1 space-y-2">
                          {evts.length === 0
                            ? <p className="text-xs text-gray-300 italic py-2">No events</p>
                            : evts.map(e => {
                              const cfg = typeConfig[e.type];
                              const TypeIcon = cfg.icon;
                              return (
                                <motion.div key={e.id} whileHover={{ x: 2 }}
                                  onClick={() => setSelectedEvent(e)}
                                  className={`flex items-center gap-3 p-3 rounded-xl border-l-2 cursor-pointer hover:shadow-sm transition-all bg-white ${cfg.border}`}
                                >
                                  <div className={`p-2 rounded-lg shrink-0 ${cfg.bg}`}>
                                    <TypeIcon size={14} className={cfg.text} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <h4 className="font-bold text-gray-800 text-sm truncate">{e.title}</h4>
                                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-400">
                                      <span className="flex items-center gap-1"><Clock size={10} /> {format(parseISO(e.startTime), 'h:mm a')} – {format(parseISO(e.endTime), 'h:mm a')}</span>
                                      {e.location && <span className="flex items-center gap-1"><MapPin size={10} /> {e.location}</span>}
                                    </div>
                                  </div>
                                  {e.link && (
                                    <a href={e.link} target="_blank" rel="noreferrer" onClick={ev => ev.stopPropagation()}
                                      className="p-2 bg-brand-dark1 text-white rounded-xl hover:bg-brand-dark2 transition-colors shrink-0">
                                      <Video size={13} />
                                    </a>
                                  )}
                                </motion.div>
                              );
                            })
                          }
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="w-full lg:w-72 xl:w-80 flex flex-col gap-3 shrink-0 overflow-y-auto custom-scrollbar">

          {/* Up Next */}
          {upNext && (
            <div className="bg-gradient-to-br from-brand-dark1 to-brand-dark2 text-white rounded-2xl p-5 relative overflow-hidden shadow-lg shadow-brand-dark1/20 shrink-0">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/5 rounded-full blur-2xl" />
              <div className="relative z-10 break-words">
                <div className="flex items-center gap-2 mb-3">
                  <Zap size={14} className="text-yellow-300 shrink-0" />
                  <p className="text-[11px] font-bold text-white/70 uppercase tracking-widest shrink-0">Up Next</p>
                </div>
                <h2 className="text-lg font-bold leading-snug mb-1 line-clamp-2">{upNext.title}</h2>
                {upNext.instructor && <p className="text-[13px] font-medium text-white/70 mb-4">{upNext.instructor}</p>}
                
                <div className="flex gap-3 mb-5">
                  <div className="flex-1 bg-white/10 rounded-xl px-4 py-2.5 min-w-0">
                    <p className="text-[10px] text-white/50 uppercase font-bold mb-0.5 truncate shrink-0">Time</p>
                    <p className="text-sm font-bold truncate shrink-0">{format(parseISO(upNext.startTime), 'h:mm a')}</p>
                  </div>
                  <div className="flex-1 bg-white/10 rounded-xl px-4 py-2.5 min-w-0">
                    <p className="text-[10px] text-white/50 uppercase font-bold mb-0.5 truncate shrink-0">Starts in</p>
                    <p className="text-sm font-bold truncate shrink-0">{getCountdown(upNext.startTime).replace('Starts in ', '')}</p>
                  </div>
                </div>

                {upNext.location && (
                  <div className="flex items-center gap-2 text-sm font-medium text-white/80 mb-5 max-w-full">
                    <MapPin size={14} className="shrink-0 text-white/50" />
                    <span className="truncate min-w-0">{upNext.location}</span>
                  </div>
                )}

                {upNext.link ? (
                  <a href={upNext.link} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-white text-brand-dark1 font-bold rounded-xl hover:bg-gray-50 active:scale-[0.98] transition-all text-sm shadow-sm"
                  >
                    <Video size={16} /> Join Class Now
                  </a>
                ) : (
                  <button onClick={() => setSelectedEvent(upNext)} className="flex items-center justify-center gap-2 w-full py-3 bg-white text-brand-dark1 font-bold rounded-xl hover:bg-gray-50 active:scale-[0.98] transition-all text-sm shadow-sm">
                    <BookOpen size={16} /> View Details
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Selected event detail */}
          <div id="class-details-panel" className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden shrink-0 transition-all">
            <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <CalendarIcon size={16} className="text-brand-dark1" /> Class Details
              </h3>
              {selectedEvent && (
                <button onClick={() => setSelectedEvent(null)} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100">
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
            <AnimatePresence mode="wait">
              {selectedEvent ? (
                <motion.div key={selectedEvent.id}
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="p-5 space-y-6"
                >
                  {(() => {
                    const cfg = typeConfig[selectedEvent.type];
                    const TypeIcon = cfg.icon;
                    return (
                      <>
                        {/* Header Info */}
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl bg-white/60 shrink-0 border ${cfg.border} shadow-sm`}>
                            <TypeIcon size={24} className={cfg.text} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-gray-900 text-lg leading-tight mb-1">{selectedEvent.title}</h4>
                            <div className="flex flex-wrap items-center gap-2">
                              {selectedEvent.code && <span className="text-[11px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">{selectedEvent.code}</span>}
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${cfg.bg} ${cfg.text}`}>{cfg.label}</span>
                            </div>
                          </div>
                        </div>

                        {/* Class Info Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {selectedEvent.instructor && (
                            <div className="flex items-start gap-3 text-sm">
                              <User size={16} className="text-gray-400 shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <p className="font-bold text-gray-400 text-[11px] uppercase tracking-wider mb-0.5">Instructor</p>
                                <p className="font-semibold text-gray-800 truncate">{selectedEvent.instructor}</p>
                              </div>
                            </div>
                          )}
                          <div className="flex items-start gap-3 text-sm">
                            <Clock size={16} className="text-gray-400 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <p className="font-bold text-gray-400 text-[11px] uppercase tracking-wider mb-0.5">Time</p>
                              <p className="font-semibold text-gray-800 truncate">
                                {format(parseISO(selectedEvent.startTime), 'h:mm a')} – {format(parseISO(selectedEvent.endTime), 'h:mm a')}
                              </p>
                            </div>
                          </div>
                          {selectedEvent.location && (
                            <div className="flex items-start gap-3 text-sm sm:col-span-2">
                              <MapPin size={16} className="text-gray-400 shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <p className="font-bold text-gray-400 text-[11px] uppercase tracking-wider mb-0.5">Location</p>
                                <p className="font-semibold text-gray-800 break-words">{selectedEvent.location}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Today's Topics */}
                        {selectedEvent.topics && selectedEvent.topics.length > 0 && (
                          <div className="pt-4 border-t border-gray-100">
                            <h5 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                              <BookOpen size={14} className="text-brand-dark1" /> Today's Topics
                            </h5>
                            <ul className="space-y-2">
                              {selectedEvent.topics.map((topic, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                  <div className="w-1.5 h-1.5 rounded-full bg-brand-dark1 shrink-0" />
                                  <span className="break-words min-w-0">{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Today's Instructions */}
                        <div className="pt-4 border-t border-gray-100">
                          <h5 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                            <Info size={14} className="text-orange-500" /> Today's Instructions
                          </h5>
                          {selectedEvent.instructions ? (
                            <div className="bg-orange-50/50 border border-orange-100/50 p-4 rounded-xl text-sm font-medium text-gray-800 break-words leading-relaxed">
                              {selectedEvent.instructions}
                            </div>
                          ) : (
                            <p className="text-sm font-medium text-gray-400 italic">No instructions from the instructor.</p>
                          )}
                        </div>

                        {/* Assignments Due */}
                        {selectedEvent.assignments && selectedEvent.assignments.length > 0 && (
                          <div className="pt-4 border-t border-gray-100">
                            <h5 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                              <AlertCircle size={14} className="text-red-500" /> Pending Assignments
                            </h5>
                            <div className="space-y-2">
                              {selectedEvent.assignments.map(a => (
                                <div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-red-50/50 border border-red-100 rounded-xl">
                                  <span className="text-sm font-semibold text-gray-800 break-words">{a.title}</span>
                                  <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded-md shrink-0 self-start sm:self-auto">Due {a.due}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {selectedEvent.link && (
                          <a href={selectedEvent.link} target="_blank" rel="noreferrer"
                            className="flex items-center justify-center gap-2 w-full py-3.5 bg-brand-dark1 text-white font-bold rounded-xl hover:bg-brand-dark2 active:scale-[0.98] transition-all text-sm mt-4 shadow-sm"
                          >
                            <ExternalLink size={16} /> Join Online Meeting
                          </a>
                        )}
                      </>
                    );
                  })()}
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 px-6 text-center"
                >
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <CalendarIcon size={28} className="text-gray-300" />
                  </div>
                  <p className="text-sm font-bold text-gray-600 mb-1">No Class Selected</p>
                  <p className="text-xs text-gray-400 font-medium">Select a class from the schedule to view detailed topics, instructions, and assignments.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Reminders */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-700 flex items-center gap-2">
                <Bell size={13} className="text-brand-dark1" /> Reminders
              </h3>
              <span className="text-[10px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">{reminders.length}</span>
            </div>
            <div className="divide-y divide-gray-50">
              {reminders.map(r => {
                const rc = reminderConfig[r.level];
                const RIcon = r.icon;
                return (
                  <div key={r.id} className={`flex items-start gap-3 px-4 py-3 ${rc.bg} border-l-2 ${rc.border.replace('border', 'border-l')}`}>
                    <RIcon size={13} className={`${rc.text} shrink-0 mt-0.5`} />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-800 leading-tight">{r.label}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{r.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's class list */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50">
              <h3 className="text-xs font-bold text-gray-700 flex items-center gap-2">
                <Clock size={13} className="text-brand-dark1" /> Today's Classes
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {todayEvents.map((e, i) => {
                const cfg = typeConfig[e.type];
                const isPast = differenceInMinutes(parseISO(e.endTime), new Date()) < 0;
                return (
                  <div key={e.id} onClick={() => setSelectedEvent(e)}
                    className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-50 transition-colors ${isPast ? 'opacity-50' : ''}`}
                  >
                    <div className={`w-1.5 h-8 rounded-full shrink-0 ${cfg.accent}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-800 truncate">{e.title}</p>
                      <p className="text-[10px] text-gray-400">{format(parseISO(e.startTime), 'h:mm a')} – {format(parseISO(e.endTime), 'h:mm a')}</p>
                    </div>
                    {isPast
                      ? <span className="text-[9px] font-bold text-gray-300 bg-gray-100 px-1.5 py-0.5 rounded-full shrink-0">Done</span>
                      : <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${cfg.bg} ${cfg.text}`}>{i === 0 ? 'Next' : 'Later'}</span>
                    }
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentSchedule;
