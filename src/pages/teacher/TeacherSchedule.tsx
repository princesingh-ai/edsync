import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Users, PlayCircle, FileText, 
  ChevronLeft, ChevronRight, BookOpen, 
  List, Info, X, Repeat, Trash2, 
  AlertTriangle, Check, Clock, MapPin
} from 'lucide-react';

// Configuration for Event Types & Styles (Soft professional SaaS palette)
const EVENT_STYLES: Record<string, { bg: string, border: string, text: string, marker: string, label: string }> = {
  lecture: { bg: 'bg-blue-50/50', border: 'border-blue-200', text: 'text-blue-700', marker: 'bg-blue-500', label: 'Lecture' },
  lab: { bg: 'bg-purple-50/50', border: 'border-purple-200', text: 'text-purple-700', marker: 'bg-purple-500', label: 'Lab' },
  office: { bg: 'bg-green-50/50', border: 'border-green-200', text: 'text-green-700', marker: 'bg-green-500', label: 'Office' },
  meeting: { bg: 'bg-orange-50/50', border: 'border-orange-200', text: 'text-orange-700', marker: 'bg-orange-500', label: 'Meeting' },
  exam: { bg: 'bg-red-50/50', border: 'border-red-200', text: 'text-red-700', marker: 'bg-red-500', label: 'Exam' },
  personal: { bg: 'bg-gray-50/50', border: 'border-gray-200', text: 'text-gray-600', marker: 'bg-gray-500', label: 'Personal' },
};

interface Event {
  id: string;
  title: string;
  type: string;
  course: string;
  day: string;
  start: string;
  end: string;
  duration: number;
  room: string;
  students: number;
  topic: string;
  description: string;
  materials: string[];
  cancelled?: boolean;
  recurring?: 'none' | 'daily' | 'weekly';
}

const INITIAL_EVENTS: Event[] = [
  { id: '1', title: 'CS-401 Lecture', type: 'lecture', course: 'Web Dev', day: 'Monday', start: '09:00', end: '11:00', duration: 2, room: 'Room 304', students: 45, topic: 'Advanced Algorithms', description: 'Deep dive into complexity theory.', materials: ['theory.pdf'] },
  { id: '2', title: 'Office Hours', type: 'office', course: 'General', day: 'Tuesday', start: '10:00', end: '11:00', duration: 1, room: 'Office 202', students: 5, topic: 'Student Q&A', description: 'Open slot for any academic queries.', materials: [] },
  { id: '3', title: 'Web Dev Lecture', type: 'lecture', course: 'Web Dev', day: 'Wednesday', start: '10:00', end: '12:00', duration: 2, room: 'Room 304', students: 60, topic: 'React Architecture', description: 'Patterns for scaling React apps.', materials: ['slides.pptx'] },
  { id: '4', title: 'Dept Meeting', type: 'meeting', course: 'Admin', day: 'Wednesday', start: '14:00', end: '15:30', duration: 1.5, room: 'Conf Room A', students: 12, topic: 'Standardization', description: 'Bi-weekly department sync.', materials: ['agenda.docx'] },
  { id: '5', title: 'CS-302 Lab', type: 'lab', course: 'Databases', day: 'Thursday', start: '11:00', end: '13:00', duration: 2, room: 'Lab 2', students: 28, topic: 'Optimization', description: 'Hands-on indexing exercise.', materials: ['script.sql'] },
  { id: '6', title: 'Exam Review', type: 'exam', course: 'Algorithms', day: 'Friday', start: '10:00', end: '12:00', duration: 2, room: 'Auditorium', students: 120, topic: 'Midterm Prep', description: 'Reviewing practice problems.', materials: [] },
];

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIME_SLOTS = Array.from({ length: 11 }, (_, i) => `${(i + 8).toString().padStart(2, '0')}:00`);

const TeacherSchedule: React.FC = () => {
  // --- STATE ---
  const [view, setView] = useState<'day' | 'week' | 'month'>('day');
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [formData, setFormData] = useState<Partial<Event>>({
    type: 'lecture',
    day: 'Monday',
    start: '09:00',
    end: '10:00',
    duration: 1,
    recurring: 'none'
  });

  // --- CRUD ACTIONS ---
  const handleCreateEvent = (day?: string, time?: string) => {
    setModalMode('create');
    setFormData({
      title: '',
      type: 'lecture',
      course: '',
      day: day || 'Monday',
      start: time || '09:00',
      end: time ? `${(parseInt(time.split(':')[0]) + 1).toString().padStart(2, '0')}:00` : '10:00',
      duration: 1,
      room: '',
      students: 0,
      topic: '',
      description: '',
      materials: [],
      recurring: 'none'
    });
    setShowModal(true);
  };

  const handleEditEvent = (event: Event) => {
    setModalMode('edit');
    setFormData(event);
    setShowModal(true);
  };

  const handleSaveEvent = () => {
    const startHour = parseInt(formData.start?.split(':')[0] || '0');
    const endHour = parseInt(formData.end?.split(':')[0] || '0');
    const duration = endHour - startHour;

    if (modalMode === 'create') {
      const newEvent = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        duration: duration > 0 ? duration : 1
      } as Event;
      setEvents([...events, newEvent]);
    } else {
      setEvents(events.map(e => e.id === formData.id ? { ...formData, duration: duration > 0 ? duration : 1 } as Event : e));
    }
    setShowModal(false);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
    setSelectedEvent(null);
  };

  const handleToggleCancel = (id: string) => {
    setEvents(events.map(e => e.id === id ? { ...e, cancelled: !e.cancelled } : e));
    if (selectedEvent?.id === id) setSelectedEvent({ ...selectedEvent, cancelled: !selectedEvent.cancelled });
  };

  // --- RENDERING HELPERS ---

  const renderAgenda = () => (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
       <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest italic">Today's Academic Flow</h2>
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500" /> Lectures</span>
             <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500" /> Office Hours</span>
          </div>
       </div>

       {events.filter(e => e.day === 'Wednesday').length > 0 ? (
         events.filter(e => e.day === 'Wednesday').map(event => {
            const style = EVENT_STYLES[event.type] || EVENT_STYLES.personal;
            return (
              <motion.div 
                key={event.id} layoutId={event.id}
                onClick={() => setSelectedEvent(event)}
                className={`group flex items-start gap-6 p-4 bg-white border rounded-2xl transition-all cursor-pointer ${event.cancelled ? 'opacity-50 grayscale border-gray-100' : 'border-gray-100 hover:border-brand-dark1/30 hover:shadow-xl shadow-brand-dark1/5'}`}
              >
                <div className="w-16 pt-1 text-right flex flex-col shrink-0">
                  <span className="text-sm font-black text-gray-900">{event.start}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">{event.end}</span>
                </div>
                
                <div className="flex-1 border-l-4 pl-6 relative" style={{ borderColor: style.marker.replace('bg-', '#').replace('500', '') === '#blue' ? '#3b82f6' : style.marker.includes('purple') ? '#a855f7' : style.marker.includes('green') ? '#22c55e' : style.marker.includes('orange') ? '#f97316' : style.marker.includes('red') ? '#ef4444' : '#6b7280' }}>
                   <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest border ${style.bg} ${style.border} ${style.text}`}>
                        {event.cancelled ? 'Cancelled' : style.label}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400">• {event.room}</span>
                   </div>
                   <h3 className="text-base font-black text-gray-900 leading-tight group-hover:text-brand-dark1 transition-colors">{event.title}</h3>
                   <div className="flex items-center gap-4 mt-2 text-[10px] font-bold text-gray-500">
                      <span className="flex items-center gap-1.5"><Users size={12} className="opacity-60" /> {event.students} Students</span>
                      <span className="flex items-center gap-1.5"><BookOpen size={12} className="opacity-60" /> {event.course}</span>
                   </div>

                   <div className="absolute right-0 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      <button onClick={(e) => {e.stopPropagation(); handleEditEvent(event);}} className="p-2 text-gray-400 hover:text-brand-dark1 hover:bg-gray-50 rounded-xl" title="Edit"><Plus size={16} className="rotate-45"/></button>
                      <button className="px-3 py-1.5 bg-brand-dark1 text-white rounded-lg text-[9px] font-black uppercase tracking-widest shadow-md">Record</button>
                   </div>
                </div>
              </motion.div>
            );
         })
       ) : (
         <div className="h-40 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-3xl opacity-40 italic font-bold text-gray-400">
            No academic sessions today
         </div>
       )}

       <div className="pt-6 border-t border-gray-100">
           <button onClick={() => handleCreateEvent('Wednesday')} className="w-full py-4 border-2 border-dashed border-gray-100 rounded-3xl text-gray-300 font-black text-xs uppercase tracking-[0.2em] hover:border-brand-dark1/30 hover:bg-brand-dark1/5 hover:text-brand-dark1 transition-all">
             + Click to add session to Agenda
           </button>
       </div>
    </div>
  );

  const renderWeek = () => (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
       <div className="h-10 grid grid-cols-5 border-b border-gray-100 shrink-0 bg-gray-50/50">
          {DAYS_OF_WEEK.map((day, i) => (
            <div key={day} className="flex flex-col items-center justify-center border-r last:border-none border-gray-100">
               <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">{day.substring(0,3)}</span>
               <span className="text-[11px] font-black text-gray-900">1{i+2}</span>
            </div>
          ))}
       </div>
       <div className="flex-1 overflow-y-auto grid grid-cols-5 relative group/grid scrollbar-hide">
          {TIME_SLOTS.map((_, i) => <div key={i} className="h-16 border-b border-gray-100/50 w-full pointer-events-none" />)}
          <div className="absolute inset-0 grid grid-cols-5">
             {DAYS_OF_WEEK.map(day => (
               <div 
                 key={day} className="h-full border-r border-gray-100/40 last:border-none relative hover:bg-gray-50/30 transition-colors"
                 onClick={(e) => {
                   const y = e.nativeEvent.offsetY;
                   const hour = Math.floor(y / 64) + 8;
                   handleCreateEvent(day, `${hour.toString().padStart(2, '0')}:00`);
                 }}
               >
                 {events.filter(e => e.day === day).map(event => {
                    const startHour = parseInt(event.start.split(':')[0]);
                    const top = (startHour - 8) * 64;
                    const height = event.duration * 64;
                    const style = EVENT_STYLES[event.type] || EVENT_STYLES.personal;
                    return (
                      <div 
                        key={event.id} 
                        onClick={(e) => {e.stopPropagation(); setSelectedEvent(event);}}
                        className={`absolute left-0.5 right-0.5 rounded-lg border-l-[3px] p-2 cursor-pointer transition-all shadow-sm ${event.cancelled ? 'opacity-40 grayscale border-gray-200' : `${style.bg} ${style.border} ${style.text} hover:shadow-xl hover:scale-[1.02] z-10`}`}
                        style={{ top: `${top}px`, height: `${height - 2}px` }}
                      >
                         <div className="flex justify-between items-start mb-0.5">
                            <span className="text-[8px] font-black uppercase opacity-60">{style.label}</span>
                            <button onClick={(e) => {e.stopPropagation(); handleEditEvent(event);}} className="opacity-0 group-hover:opacity-100"><X size={10} className="rotate-45"/></button>
                         </div>
                         <h4 className="text-[10px] font-black truncate leading-none">{event.title}</h4>
                      </div>
                    );
                 })}
               </div>
             ))}
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex h-[calc(100vh-6.5rem)] overflow-hidden bg-white border border-gray-200 rounded-3xl relative font-sans">
      
      {/* CENTRAL HUB */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-14 shrink-0 bg-white border-b border-gray-200 px-6 flex items-center justify-between z-20">
           <div className="flex items-center gap-6">
              <div>
                 <h1 className="text-base font-black text-gray-900 leading-none">Schedule</h1>
                 <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Academic Planner</p>
              </div>
              <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 p-1 rounded-xl">
                 <button className="p-1 hover:bg-white hover:shadow-sm rounded-lg text-gray-400 transition-all"><ChevronLeft size={14}/></button>
                 <span className="text-[10px] font-black text-gray-800 uppercase tracking-tighter w-24 text-center">October 2024</span>
                 <button className="p-1 hover:bg-white hover:shadow-sm rounded-lg text-gray-400 transition-all"><ChevronRight size={14}/></button>
              </div>
           </div>

           <div className="flex items-center gap-4">
              <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200/50">
                {(['Day', 'Week', 'Month'] as const).map(v => (
                  <button 
                    key={v} onClick={() => setView(v.toLowerCase() as 'day' | 'week' | 'month')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${view === v.toLowerCase() ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    {v === 'Day' ? 'Agenda' : v}
                  </button>
                ))}
              </div>
              <div className="h-6 w-px bg-gray-200" />
              <button 
                onClick={() => handleCreateEvent()}
                className="flex items-center gap-2 px-4 py-2 bg-brand-dark1 text-white rounded-xl hover:bg-brand-dark2 transition-all font-black text-[10px] uppercase tracking-widest shadow-md shadow-brand-dark1/10 shadow-sm"
              >
                <Plus size={16} /> New Session
              </button>
           </div>
        </div>

        <AnimatePresence mode="wait">
           {view === 'day' ? renderAgenda() : view === 'week' ? renderWeek() : (
             <motion.div key="month" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 p-8 overflow-y-auto">
                <div className="grid grid-cols-7 gap-2">
                   {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="text-center text-[10px] font-black text-gray-300 uppercase tracking-widest mb-4">{d}</div>)}
                   {Array.from({ length: 35 }).map((_, i) => (
                     <div key={i} className="aspect-square border border-gray-50 bg-gray-50/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-all">
                        <span className="text-xs font-black text-gray-300 group-hover:text-gray-900">{i-1 > 0 && i-1 <= 31 ? i-1 : ''}</span>
                     </div>
                   ))}
                </div>
             </motion.div>
           )}
        </AnimatePresence>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-80 shrink-0 border-l border-gray-200 bg-white flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
         <div className="p-6 border-b border-gray-100 bg-gray-50/30">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">In Focus</h3>
            <div className="bg-brand-dark1 rounded-3xl p-4 text-white shadow-xl shadow-brand-dark1/20 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-20"><PlayCircle size={60} className="scale-125 translate-x-4 -translate-y-4" /></div>
               <p className="text-[9px] font-black text-white/60 uppercase tracking-widest mb-1">Upcoming in 30m</p>
               <h4 className="text-lg font-black leading-tight mb-2 underline underline-offset-4 decoration-white/20">CS-401 Lecture</h4>
               <div className="flex gap-4 text-[10px] font-bold opacity-80 mb-4">
                  <span className="flex items-center gap-1.5"><MapPin size={12} /> Room 304</span>
                  <span className="flex items-center gap-1.5"><Users size={12} /> 45 Students</span>
               </div>
               <div className="flex gap-2">
                  <button className="flex-1 py-3 bg-white text-brand-dark1 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-md hover:bg-gray-50 transition-all active:scale-95">Start Class</button>
                  <button className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/10"><FileText size={16}/></button>
               </div>
            </div>
         </div>

         <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
            <AnimatePresence>
               {selectedEvent ? (
                 <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-6">
                    <div className="flex justify-between items-start">
                       <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest border ${EVENT_STYLES[selectedEvent.type].bg} ${EVENT_STYLES[selectedEvent.type].text} ${EVENT_STYLES[selectedEvent.type].border}`}>
                          {selectedEvent.cancelled ? 'CANCELLED' : EVENT_STYLES[selectedEvent.type].label}
                       </span>
                       <div className="flex gap-1">
                          <button onClick={() => handleDeleteEvent(selectedEvent.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl"><Trash2 size={16}/></button>
                          <button onClick={() => handleEditEvent(selectedEvent)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl"><Plus size={16} className="rotate-45"/></button>
                       </div>
                    </div>

                    <div>
                       <h2 className="text-xl font-black text-gray-900 leading-tight">{selectedEvent.title}</h2>
                       <p className="text-[11px] font-bold text-gray-500 mt-1 uppercase tracking-widest">{selectedEvent.course}</p>
                    </div>

                    <div className="space-y-4 pt-2">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100"><Clock size={18} /></div>
                          <div>
                             <p className="text-[9px] font-black text-gray-400 uppercase">Schedule</p>
                             <p className="text-sm font-black text-gray-900">{selectedEvent.day}, {selectedEvent.start} - {selectedEvent.end}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100"><MapPin size={18} /></div>
                          <div>
                             <p className="text-[9px] font-black text-gray-400 uppercase">Location</p>
                             <p className="text-sm font-black text-gray-900">{selectedEvent.room}</p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Info size={14}/> Planning Notes</h4>
                       <p className="text-[10px] font-bold text-gray-700 leading-relaxed bg-brand-dark1/5 p-4 rounded-2xl border border-brand-dark1/10 italic">
                          "{selectedEvent.description || 'No notes provided.'}"
                       </p>
                    </div>

                    <button onClick={() => handleToggleCancel(selectedEvent.id)} className={`w-full py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${selectedEvent.cancelled ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-orange-50 text-orange-600 border border-orange-100'}`}>
                       {selectedEvent.cancelled ? 'Re-activate Session' : 'Cancel Session'}
                    </button>
                 </motion.div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center opacity-40 grayscale py-12">
                     <List size={40} className="mb-4 text-gray-300" />
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 underline underline-offset-8">Select Session</p>
                 </div>
               )}
            </AnimatePresence>
         </div>
      </div>

      {/* MODAL LAYER: Stable component inside render is okay if it's just a variable returning JSX, but better to keep it clean */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-gray-100 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
               <h2 className="text-xl font-black text-gray-900">{modalMode === 'create' ? 'Create New Session' : 'Edit Session'}</h2>
               <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-gray-600"><X size={20}/></button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto max-h-[70vh]">
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Event Title</label>
                  <input 
                    type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</label>
                    <select 
                       value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
                       className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800"
                    >
                       {Object.keys(EVENT_STYLES).map(k => <option key={k} value={k}>{EVENT_STYLES[k].label}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Course</label>
                    <input 
                      type="text" value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800"
                    />
                  </div>
               </div>

               <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Day</label>
                    <select 
                       value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})}
                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800"
                    >
                       {DAYS_OF_WEEK.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Start</label>
                    <select 
                       value={formData.start} onChange={e => setFormData({...formData, start: e.target.value})}
                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800"
                    >
                       {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">End</label>
                    <select 
                       value={formData.end} onChange={e => setFormData({...formData, end: e.target.value})}
                       className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800"
                    >
                       {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
               </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-4">
               {modalMode === 'edit' && (
                 <button 
                   onClick={() => handleDeleteEvent(formData.id!)}
                   className="px-6 py-3 bg-red-50 text-red-600 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-red-100 hover:bg-red-100 transition-all flex items-center gap-2"
                 >
                   <Trash2 size={16}/> Delete
                 </button>
               )}
               <div className="flex-1 flex gap-3">
                 <button onClick={() => setShowModal(false)} className="flex-1 py-3 bg-white text-gray-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-gray-200 hover:bg-gray-100 transition-all">Cancel</button>
                 <button 
                   onClick={handleSaveEvent}
                   disabled={!formData.title}
                   className="flex-[2] py-3 bg-brand-dark1 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-brand-dark1/20 hover:bg-brand-dark2 transition-all disabled:opacity-50"
                 >
                   Save Event
                 </button>
               </div>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
};

export default TeacherSchedule;
