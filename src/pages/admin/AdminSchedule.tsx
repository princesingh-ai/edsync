import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Plus, AlertTriangle, Search,
  Download, Upload, Calendar, Clock, MapPin, User, Settings2, Trash2, Edit3, RotateCcw, Building2, Users, Wand2
} from 'lucide-react';

// ─── TYPES & DATA ─────────────────────────────────────────────────────────────

type ClassType = 'Lecture' | 'Lab' | 'Seminar' | 'Tutorial';

interface Session {
  id: string;
  courseId: string;
  courseName: string;
  type: ClassType;
  instructor: string;
  room: string;
  day: number; // 0=Mon, 1=Tue...
  startHour: number; // 8 to 17
  duration: number; // hours (e.g., 1, 1.5, 2)
  capacity: number;
  enrolled: number;
  department: string;
}

const TYPE_CONFIG = {
  Lecture: { bg: 'bg-violet-500/10', border: 'border-violet-500/30', text: 'text-violet-400', hover: 'hover:border-violet-500/60 hover:bg-violet-500/20' },
  Lab:     { bg: 'bg-sky-500/10',    border: 'border-sky-500/30',    text: 'text-sky-400',    hover: 'hover:border-sky-500/60 hover:bg-sky-500/20' },
  Seminar: { bg: 'bg-emerald-500/10',border: 'border-emerald-500/30',text: 'text-emerald-400',hover: 'hover:border-emerald-500/60 hover:bg-emerald-500/20' },
  Tutorial:{ bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', hover: 'hover:border-orange-500/60 hover:bg-orange-500/20' },
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const HOURS = Array.from({length: 10}, (_, i) => i + 8); // 8:00 to 17:00

const INITIAL_SESSIONS: Session[] = [
  { id: '1', courseId: 'CS301', courseName: 'Data Structures', type: 'Lecture', instructor: 'Dr. A. Patel', room: 'A-101', day: 0, startHour: 9, duration: 1.5, capacity: 60, enrolled: 58, department: 'Computer Science' },
  { id: '2', courseId: 'CS301L', courseName: 'Data Structures Lab', type: 'Lab', instructor: 'Ms. F. Malik', room: 'Lab-3', day: 1, startHour: 10.5, duration: 2, capacity: 30, enrolled: 28, department: 'Computer Science' },
  { id: '3', courseId: 'MTH201', courseName: 'Linear Algebra', type: 'Lecture', instructor: 'Prof. L. Wei', room: 'B-204', day: 2, startHour: 8, duration: 2, capacity: 100, enrolled: 95, department: 'Mathematics' },
  { id: '4', courseId: 'BUS101', courseName: 'Intro to Business', type: 'Seminar', instructor: 'Dr. C. Ramos', room: 'C-305', day: 2, startHour: 11, duration: 1.5, capacity: 40, enrolled: 35, department: 'Business' },
  { id: '5', courseId: 'ENG205', courseName: 'Thermodynamics', type: 'Tutorial', instructor: 'Mr. R. Kumar', room: 'B-204', day: 3, startHour: 14, duration: 1, capacity: 25, enrolled: 25, department: 'Engineering' },
  { id: '6', courseId: 'PHY101', courseName: 'Physics I', type: 'Lecture', instructor: 'Dr. A. Patel', room: 'A-101', day: 3, startHour: 14, duration: 1.5, capacity: 80, enrolled: 76, department: 'Physics' }, // Intentional conflict: Patel double-booked & B-204 room override if moved
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function detectConflicts(sessions: Session[]) {
  const conflicts: Array<{ id: string; type: string; msg: string; fix: string; relatedSessionId?: string }> = [];
  
  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      const s1 = sessions[i];
      const s2 = sessions[j];
      
      // Check if same day and overlapping time
      if (s1.day === s2.day) {
        const s1End = s1.startHour + s1.duration;
        const s2End = s2.startHour + s2.duration;
        if (s1.startHour < s2End && s1End > s2.startHour) {
          
          // Room Conflict
          if (s1.room === s2.room) {
            conflicts.push({
              id: `c-room-${s1.id}-${s2.id}`,
              type: 'Room Double-Booked',
              msg: `${s1.room} is double-booked by ${s1.courseId} and ${s2.courseId} at ${s1.startHour}:00.`,
              fix: `Move ${s2.courseId} to an available room or different time slot.`,
              relatedSessionId: s2.id
            });
          }
          
          // Teacher Conflict
          if (s1.instructor === s2.instructor) {
            conflicts.push({
              id: `c-prof-${s1.id}-${s2.id}`,
              type: 'Teacher Schedule Conflict',
              msg: `${s1.instructor} is scheduled to teach ${s1.courseId} and ${s2.courseId} simultaneously.`,
              fix: `Reassign one class to a different instructor or change the time.`,
              relatedSessionId: s1.id
            });
          }
        }
      }
    }
  }
  return conflicts;
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function AdminSchedule() {
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [draggedSession, setDraggedSession] = useState<Session | null>(null);
  const [week, setWeek] = useState(0); // Offset from current week

  const conflicts = detectConflicts(sessions);
  const conflictedSessionIds = new Set(conflicts.map(c => c.relatedSessionId).filter(Boolean));

  // Handle Drop Grid
  const handleDrop = (day: number, hour: number) => {
    if (!draggedSession) return;
    
    // Create new array with moved session
    const updated = sessions.map(s => {
      if (s.id === draggedSession.id) {
        return { ...s, day, startHour: hour };
      }
      return s;
    });
    
    setSessions(updated);
    if (selectedSession?.id === draggedSession.id) {
      setSelectedSession(updated.find(s => s.id === draggedSession.id) || null);
    }
    setDraggedSession(null);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-h-screen overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      
      {/* ─── 1. TOP CONTROL BAR ─── */}
      <div className="shrink-0 p-4 border-b flex flex-wrap items-center justify-between gap-3 z-20" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
        
        {/* Left: Filters & Search */}
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Week Navigation */}
          <div className="flex items-center gap-1 border rounded-xl overflow-hidden shadow-sm h-9" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
            <button onClick={() => setWeek(w => w - 1)} className="p-2 transition-colors hover:bg-black/5" style={{ color: 'var(--text-secondary)' }}>
              <ChevronLeft size={16} />
            </button>
            <div className="px-2 font-bold text-xs" style={{ color: 'var(--text-primary)' }}>Week {12 + week}</div>
            <button onClick={() => setWeek(w => w + 1)} className="p-2 transition-colors hover:bg-black/5" style={{ color: 'var(--text-secondary)' }}>
              <ChevronRight size={16} />
            </button>
          </div>

          {[
            { label: 'Department' },
            { label: 'Room' },
            { label: 'Teacher' },
            { label: 'Course' }
          ].map(f => (
            <select key={f.label} className="appearance-none h-9 pl-3 pr-8 rounded-xl text-xs font-bold border cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500/20" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
              <option value="">{f.label}</option>
            </select>
          ))}

          <div className="relative h-9 min-w-48 max-w-sm flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full h-full pl-9 pr-4 border rounded-xl text-xs focus:outline-none focus:border-violet-500/50 transition-colors font-medium"
              style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-2 h-9 px-3 text-xs font-bold border rounded-xl transition-colors hover:opacity-80" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
            <Wand2 size={14} className="text-violet-500" /> Auto-generate
          </button>
          <button className="flex items-center gap-2 h-9 px-3 text-xs font-bold border rounded-xl transition-colors hover:opacity-80" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
            <Upload size={14} /> Import
          </button>
          <button className="flex items-center gap-2 h-9 px-3 text-xs font-bold border rounded-xl transition-colors hover:opacity-80" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>
            <Download size={14} /> Export
          </button>
          <button className="flex items-center gap-2 h-9 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 transition-all hover:-translate-y-0.5"
            onClick={() => setSelectedSession(null)}
          >
            <Plus size={14} /> New Session
          </button>
        </div>
      </div>

      {/* ─── MAIN CONTENT SPLIT ─── */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        
        {/* ─── 2. TIMETABLE GRID (LEFT) ─── */}
        <div className="flex-1 overflow-auto custom-scrollbar relative" style={{ background: 'var(--bg-primary)' }}>
          <div className="min-w-[800px] pb-20">
            
            {/* Header Row (Days) */}
            <div className="sticky top-0 z-10 flex border-b shadow-sm" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <div className="w-16 shrink-0 border-r" style={{ borderColor: 'var(--border-color)' }} />
              {DAYS.map((day) => (
                <div key={day} className="flex-1 py-3 text-center border-r last:border-r-0" style={{ borderColor: 'var(--border-color)' }}>
                  <p className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>{day}</p>
                </div>
              ))}
            </div>

            {/* Grid Body */}
            <div className="relative flex">
              {/* Time Column (Y-axis) */}
              <div className="w-16 shrink-0 flex flex-col border-r" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
                {HOURS.map(hour => (
                  <div key={hour} className="h-20 border-b flex items-start justify-center pt-2" style={{ borderColor: 'var(--border-color)' }}>
                    <span className="text-[10px] font-bold" style={{ color: 'var(--text-secondary)' }}>{hour}:00</span>
                  </div>
                ))}
              </div>

              {/* Days Columns (Drop Targets) */}
              <div className="flex-1 flex relative">
                {DAYS.map((_, dayIdx) => (
                  <div key={dayIdx} className="flex-1 flex flex-col border-r last:border-r-0 relative" style={{ borderColor: 'var(--border-color)' }}>
                    {HOURS.map((hour) => (
                      <div 
                        key={`${dayIdx}-${hour}`} 
                        className="h-20 border-b hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative group"
                        style={{ borderColor: 'var(--border-color)' }}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(dayIdx, hour)}
                      >
                        {/* Empty slot quick-add button */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                          <button 
                            className="w-8 h-8 rounded-full border flex items-center justify-center shadow-sm pointer-events-auto hover:bg-violet-600/10 hover:border-violet-500/50 hover:text-violet-500 transition-all"
                            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                {/* Render Draggable Sessions Overlay */}
                {sessions.map(session => {
                  const conf = TYPE_CONFIG[session.type];
                  const topOffset = (session.startHour - HOURS[0]) * 80;
                  const height = session.duration * 80;
                  const isConflicted = conflictedSessionIds.has(session.id);
                  const isSelected = selectedSession?.id === session.id;

                  return (
                    <motion.div
                      key={session.id}
                      layoutId={session.id}
                      draggable
                      onDragStart={() => setDraggedSession(session)}
                      onDragEnd={() => setDraggedSession(null)}
                      onClick={() => setSelectedSession(session)}
                      className={`absolute left-0 right-0 mx-1 p-2 rounded-xl border ${conf.bg} ${conf.border} ${conf.hover} cursor-grab active:cursor-grabbing backdrop-blur-sm transition-shadow shadow-sm group ${isSelected ? 'ring-2 ring-violet-500 z-10 shadow-lg' : ''} ${isConflicted ? '!border-red-500/50 !bg-red-500/10' : ''}`}
                      style={{
                        top: `${topOffset + 4}px`,
                        height: `${height - 8}px`,
                        width: `calc(20% - 8px)`,
                        left: `calc(${session.day * 20}% + 4px)`,
                      }}
                    >
                      {isConflicted && (
                        <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full m-1.5 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse" title="Conflict matches" />
                      )}
                      
                      <div className="flex flex-col h-full opacity-100 group-active:opacity-70 transition-opacity">
                        <div className="flex justify-between items-start mb-1 gap-1">
                          <p className={`text-xs font-bold leading-tight truncate ${isConflicted ? 'text-red-500' : conf.text}`}>{session.courseId}</p>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md truncate shrink-0 ${isConflicted ? 'text-red-500' : conf.text}`} style={{ background: 'var(--bg-elevated)' }}>{session.type}</span>
                        </div>
                        
                        <p className="text-[10px] font-medium truncate w-[90%]" style={{ color: 'var(--text-primary)' }}>{session.courseName}</p>
                        
                        <div className="mt-auto space-y-0.5">
                          <p className="text-[10px] flex items-center gap-1 truncate opacity-70" style={{ color: 'var(--text-primary)' }}><User size={10} className="shrink-0" /> {session.instructor}</p>
                          <p className="text-[10px] flex items-center gap-1 truncate opacity-70" style={{ color: 'var(--text-primary)' }}><MapPin size={10} className="shrink-0" /> {session.room}</p>
                          <p className="text-[10px] flex items-center gap-1 truncate opacity-70" style={{ color: 'var(--text-primary)' }}><Clock size={10} className="shrink-0" /> {session.duration}h</p>
                          <p className="text-[10px] flex items-center gap-1 truncate opacity-70" style={{ color: 'var(--text-primary)' }}><Users size={10} className="shrink-0" /> {session.enrolled}/{session.capacity}</p>
                        </div>
                      </div>

                      {/* Hover Actions (Edit/Delete) */}
                      <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg border backdrop-blur-md shadow-xl" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-color)' }}>
                        <button className="p-1.5 rounded-md transition-colors hover:bg-black/10 text-[var(--text-secondary)]"><Edit3 size={12} /></button>
                        <button className="p-1.5 hover:text-red-500 hover:bg-red-500/10 rounded-md transition-colors text-[var(--text-secondary)]"><Trash2 size={12} /></button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ─── 3. RIGHT CONTEXTUAL SIDEBAR ─── */}
        <div className="w-80 shrink-0 border-l flex flex-col overflow-hidden z-20 shadow-[-10px_0_20px_rgba(0,0,0,0.05)]" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
          <div className="p-4 border-b flex items-center justify-between" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
            <h3 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Settings2 size={16} className="text-violet-500" /> Inspector
            </h3>
            {selectedSession && (
              <button onClick={() => setSelectedSession(null)} className="text-xs font-medium px-2 py-1 rounded-md transition-colors hover:bg-black/5 dark:hover:bg-white/5" style={{ color: 'var(--text-secondary)' }}>
                Clear Selection
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
            
            <AnimatePresence mode="wait">
              {/* STATE A: Session Selected */}
              {selectedSession ? (
                <motion.div
                  key="session-details"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Session Header */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${TYPE_CONFIG[selectedSession.type].bg} ${TYPE_CONFIG[selectedSession.type].text} border ${TYPE_CONFIG[selectedSession.type].border}`}>{selectedSession.type}</span>
                      <span className="px-2 py-1 rounded-md text-[10px] font-bold border" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{selectedSession.courseId}</span>
                    </div>
                    <h2 className="text-lg font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>{selectedSession.courseName}</h2>
                    <p className="text-xs text-violet-500 font-medium mt-1 flex items-center gap-1"><Building2 size={12}/> {selectedSession.department}</p>
                  </div>

                  {/* Info Cards */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border rounded-xl shadow-sm" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                      <div className="p-2 rounded-lg" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}><Clock size={16} /></div>
                      <div>
                        <p className="text-[10px] font-bold uppercase opacity-70" style={{ color: 'var(--text-secondary)' }}>Time & Day</p>
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{DAYS[selectedSession.day]}, {selectedSession.startHour}:00 – {selectedSession.startHour + selectedSession.duration}:00</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 border rounded-xl shadow-sm" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                      <div className="p-2 rounded-lg" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}><MapPin size={16} /></div>
                      <div>
                        <p className="text-[10px] font-bold uppercase opacity-70" style={{ color: 'var(--text-secondary)' }}>Location</p>
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{selectedSession.room}</p>
                      </div>
                      <button className="ml-auto text-xs text-violet-500 hover:text-violet-600 font-bold px-2 py-1 hover:bg-violet-500/10 rounded-lg transition-colors">Change</button>
                    </div>

                    <div className="flex items-center gap-3 p-3 border rounded-xl shadow-sm" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                      <div className="p-2 rounded-lg" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}><User size={16} /></div>
                      <div>
                        <p className="text-[10px] font-bold uppercase opacity-70" style={{ color: 'var(--text-secondary)' }}>Instructor</p>
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{selectedSession.instructor}</p>
                      </div>
                      <button className="ml-auto text-xs text-violet-500 hover:text-violet-600 font-bold px-2 py-1 hover:bg-violet-500/10 rounded-lg transition-colors">Change</button>
                    </div>
                  </div>

                  {/* Enrollment Status */}
                  <div>
                    <div className="flex justify-between items-end mb-1">
                      <p className="text-[11px] font-bold uppercase" style={{ color: 'var(--text-secondary)' }}>Enrollment</p>
                      <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}><span className={selectedSession.enrolled >= selectedSession.capacity ? 'text-red-500' : 'text-emerald-500'}>{selectedSession.enrolled}</span> / {selectedSession.capacity}</p>
                    </div>
                    <div className="h-2 w-full rounded-full overflow-hidden border" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-color)' }}>
                      <div 
                        className={`h-full rounded-full transition-all ${selectedSession.enrolled >= selectedSession.capacity ? 'bg-red-500' : 'bg-emerald-500'}`}
                        style={{ width: `${Math.min(100, (selectedSession.enrolled / selectedSession.capacity) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                    <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10 text-sm font-bold transition-colors">
                      <Trash2 size={16} /> Cancel Session
                    </button>
                  </div>

                </motion.div>
              ) : 
              /* STATE B: Default View (Conflicts & Stats) */
              (
                <motion.div
                  key="default-overview"
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  {/* Stats Overview */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl border shadow-sm flex flex-col items-center text-center" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                      <Calendar size={20} className="text-violet-500 mb-2" />
                      <p className="text-[10px] font-bold uppercase opacity-70" style={{ color: 'var(--text-secondary)' }}>Total Sessions</p>
                      <p className="text-2xl font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>{sessions.length}</p>
                    </div>
                    <div className="p-4 rounded-xl border shadow-sm flex flex-col items-center text-center" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                      <AlertTriangle size={20} className={conflicts.length > 0 ? "text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]" : "text-emerald-500"} />
                      <p className="text-[10px] font-bold uppercase opacity-70" style={{ color: 'var(--text-secondary)' }}>Conflicts</p>
                      <p className="text-2xl font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>{conflicts.length}</p>
                    </div>
                  </div>

                  {/* Conflict Panel */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase flex items-center gap-2 mb-2" style={{ color: 'var(--text-secondary)' }}>
                       Active Alerts
                       {conflicts.length > 0 && <span className="bg-red-500/10 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full text-[10px] border border-red-500/20">{conflicts.length}</span>}
                    </h4>
                    
                    {conflicts.length > 0 ? (
                      conflicts.map(conflict => (
                        <div key={conflict.id} className="p-3 border rounded-xl bg-red-500/5" style={{ borderColor: 'var(--border-subtle)' }}>
                          <div className="flex items-start gap-2 mb-2">
                            <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-xs font-bold text-red-500">{conflict.type}</p>
                              <p className="text-[11px] leading-tight mt-1 opacity-80" style={{ color: 'var(--text-primary)' }}>{conflict.msg}</p>
                            </div>
                          </div>
                          <div className="mt-3 pt-3 border-t flex flex-col gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
                            <p className="text-[10px] font-bold text-red-500 uppercase">Suggested Fix</p>
                            <p className="text-xs opacity-80" style={{ color: 'var(--text-primary)' }}>{conflict.fix}</p>
                            <button className="mt-1 w-full flex items-center justify-center gap-1.5 py-1.5 bg-red-500 text-white text-[11px] font-bold rounded-lg shadow-sm hover:bg-red-600 transition-colors">
                              Auto-Resolve <RotateCcw size={12}/>
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-8 px-4 text-center border border-dashed rounded-xl" style={{ borderColor: 'var(--border-color)', background: 'var(--bg-primary)' }}>
                        <CheckCircle2 size={32} className="text-emerald-500 mb-3 opacity-50" />
                        <p className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Schedule is clear!</p>
                        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>No conflicts detected in the current timetable view.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
      </div>
    </div>
  );
}

// Ensure icons used in empty state exist
import { CheckCircle2 } from 'lucide-react';
