import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Save, Users, UserCheck, UserX, Percent, 
  ChevronLeft, ChevronRight, Filter, MoreHorizontal, 
  CheckCircle2, XCircle, Clock, AlertCircle, Calendar,
  ArrowRight, Download, Keyboard, History, MousePointer2
} from 'lucide-react';
import { useData } from '../../context/DataContext';

// Status Configuration
const STATUS_MODES = [
  { id: 'Present', label: 'Present', color: 'bg-green-50 text-green-600 border-green-200 ring-green-100', icon: UserCheck, key: 'P' },
  { id: 'Absent', label: 'Absent', color: 'bg-red-50 text-red-600 border-red-200 ring-red-100', icon: UserX, key: 'A' },
  { id: 'Late', label: 'Late', color: 'bg-orange-50 text-orange-600 border-orange-200 ring-orange-100', icon: Clock, key: 'L' },
  { id: 'Excused', label: 'Excused', color: 'bg-blue-50 text-blue-600 border-blue-200 ring-blue-100', icon: AlertCircle, key: 'E' },
] as const;

type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused';

const TeacherAttendance: React.FC = () => {
  const { state, markAttendance } = useData();
  const [selectedDate, setSelectedDate] = useState('2024-11-05');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'absent' | 'low'>('all');
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  // Mock Students + Actual Profile for Syncing
  const [students, setStudents] = useState([
    { id: state.profile.id, name: state.profile.name, avatar: null, attendance: 92, status: 'Present', role: 'Student' },
    { id: 'STU-002', name: 'Bob Smith', avatar: null, attendance: 68, status: 'Absent', role: 'Student' },
    { id: 'STU-003', name: 'Charlie Brown', avatar: null, attendance: 85, status: 'Late', role: 'Student' },
    { id: 'STU-004', name: 'Diana Prince', avatar: null, attendance: 95, status: 'Present', role: 'Student' },
    { id: 'STU-005', name: 'Edward Norton', avatar: null, attendance: 72, status: 'Present', role: 'Student' },
    { id: 'STU-006', name: 'Fiona Gallagher', avatar: null, attendance: 91, status: 'Present', role: 'Student' },
    { id: 'STU-007', name: 'George Costanza', avatar: null, attendance: 45, status: 'Absent', role: 'Student' },
    { id: 'STU-008', name: 'Hannah Baker', avatar: null, attendance: 88, status: 'Present', role: 'Student' },
  ]);

  // Syncing with Global State (for the main student)
  useEffect(() => {
    const record = state.attendanceContext.records.find(r => r.date === selectedDate);
    if (record) {
      setStudents(prev => prev.map(s => s.id === state.profile.id ? { ...s, status: record.status } : s));
    }
  }, [state.attendanceContext.records, selectedDate, state.profile.id]);

  const updateStudentStatus = useCallback((id: string, status: AttendanceStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    if (id === state.profile.id) {
      markAttendance(selectedDate, status);
    }
  }, [state.profile.id, selectedDate, markAttendance]);

  // Keyboard Navigation Handling (P, A, L, E)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (focusedIndex === null) return;
      
      const key = e.key.toUpperCase();
      const statusObj = STATUS_MODES.find(s => s.key === key);
      
      if (statusObj) {
        updateStudentStatus(students[focusedIndex].id, statusObj.id as AttendanceStatus);
        // Auto-move to next student
        if (focusedIndex < students.length - 1) {
          setFocusedIndex(focusedIndex + 1);
        }
      } else if (e.key === 'ArrowDown') {
        setFocusedIndex(Math.min(students.length - 1, focusedIndex + 1));
      } else if (e.key === 'ArrowUp') {
        setFocusedIndex(Math.max(0, focusedIndex - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, students, updateStudentStatus]);

  // Analytics Calculation
  const stats = {
    total: students.length,
    present: students.filter(s => s.status === 'Present').length,
    absent: students.filter(s => s.status === 'Absent').length,
    late: students.filter(s => s.status === 'Late').length,
    rate: Math.round((students.filter(s => s.status === 'Present').length / students.length) * 100)
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = 
      activeFilter === 'all' ? true :
      activeFilter === 'absent' ? s.status === 'Absent' :
      activeFilter === 'low' ? s.attendance < 75 : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex flex-col gap-6 font-sans">
      
      {/* SECTION 1: ATTENDANCE HEADER */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div className="flex flex-col md:flex-row gap-4 w-full xl:w-auto">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Course</label>
            <select className="w-full md:w-56 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-bold rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all">
               <option>CS-401 Advanced Algorithms</option>
               <option>CS-302 Database Systems</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Session</label>
            <select className="w-full md:w-40 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-bold rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all">
               <option>Lecture 12</option>
               <option>Lab Session B</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Date</label>
            <input 
              type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full md:w-44 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-bold rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 w-full xl:w-auto">
           <button 
             onClick={() => setStudents(students.map(s => ({...s, status: 'Present'})))}
             className="flex-1 xl:flex-none px-4 py-3 bg-gray-50 text-gray-600 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-gray-100 transition-all border border-gray-100"
           >
             Mark All Present
           </button>
           <button className="flex-1 xl:flex-none px-5 py-3 bg-brand-dark1 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-brand-dark2 transition-all shadow-lg shadow-brand-dark1/20 flex items-center justify-center gap-2">
             <Save size={16} /> Save Changes
           </button>
        </div>
      </div>

      {/* SECTION 2: ANALYTICS KPI WIDGETS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', val: stats.total, icon: Users, color: 'text-gray-400' },
          { label: 'Present Today', val: stats.present, icon: CheckCircle2, color: 'text-green-500' },
          { label: 'Absent / Late', val: `${stats.absent} / ${stats.late}`, icon: XCircle, color: 'text-orange-500' },
          { label: 'Attendance Rate', val: `${stats.rate}%`, icon: Percent, color: 'text-brand-dark1' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 flex items-center gap-4 shadow-sm hover:shadow-md transition-all">
             <div className={`w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center ${kpi.color}`}>
                <kpi.icon size={22} />
             </div>
             <div>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{kpi.label}</p>
                <p className="text-xl font-black text-gray-900 leading-none">{kpi.val}</p>
             </div>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT AREA: LIST + SIDEBAR */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* SECTION 3: STUDENT ATTENDANCE LIST */}
        <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50/50">
             <div className="flex items-center gap-2">
                <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Attendance Roster</h2>
                <span className="bg-brand-dark1/10 text-brand-dark1 px-2 py-0.5 rounded-full text-[10px] font-black">{filteredStudents.length} Students</span>
             </div>
             
             <div className="flex items-center gap-3">
                <div className="flex bg-white p-1 rounded-xl border border-gray-200">
                   {(['all', 'absent', 'low'] as const).map(f => (
                     <button 
                       key={f} onClick={() => setActiveFilter(f)}
                       className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${activeFilter === f ? 'bg-brand-dark1 text-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                     >
                       {f}
                     </button>
                   ))}
                </div>
                <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                   <input 
                     type="text" placeholder="Search ID or Name..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                     className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-brand-dark1/10 outline-none w-48"
                   />
                </div>
             </div>
          </div>

          <div className="divide-y divide-gray-50 overflow-y-auto max-h-[600px] scrollbar-hide">
             {filteredStudents.map((student, idx) => {
                const isFocused = focusedIndex === idx;
                const isAtRisk = student.attendance < 75;
                
                return (
                  <motion.div 
                    key={student.id} 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    onClick={() => setFocusedIndex(idx)}
                    className={`group p-4 flex flex-col md:flex-row items-center justify-between gap-4 transition-all relative ${isFocused ? 'bg-brand-dark1/5' : 'hover:bg-gray-50'}`}
                  >
                    {isFocused && <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-dark1" />}
                    
                    <div className="flex items-center gap-4 flex-1">
                       <div className="w-11 h-11 rounded-2xl bg-gray-100 flex items-center justify-center font-black text-gray-500 relative shrink-0">
                          {student.name.charAt(0)}
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${student.status === 'Present' ? 'bg-green-500' : student.status === 'Absent' ? 'bg-red-500' : 'bg-orange-500'}`} />
                       </div>
                       
                       <div className="flex-1">
                          <div className="flex items-center gap-2">
                             <p className="font-black text-gray-900 group-hover:text-brand-dark1 transition-colors">{student.name}</p>
                             {isAtRisk && (
                               <span className="flex items-center gap-1 bg-red-50 text-red-600 px-2 py-0.5 rounded-md text-[8px] font-black uppercase border border-red-100 animate-pulse">
                                 <AlertCircle size={10} /> At Risk
                               </span>
                             )}
                          </div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">ID: {student.id} • {student.role}</p>
                       </div>

                       <div className="hidden xl:flex flex-col items-center px-6">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Overall</p>
                          <p className={`text-sm font-black ${isAtRisk ? 'text-red-500' : 'text-gray-900'}`}>{student.attendance}%</p>
                       </div>
                    </div>

                    {/* STATUS TOGGLE CHIPS */}
                    <div className="flex gap-2 shrink-0">
                       {STATUS_MODES.map((mode) => (
                         <button
                           key={mode.id}
                           onClick={(e) => {e.stopPropagation(); updateStudentStatus(student.id, mode.id as AttendanceStatus);}}
                           className={`flex flex-col items-center justify-center w-14 py-2 rounded-xl border transition-all ${
                             student.status === mode.id 
                               ? `${mode.color} shadow-sm ring-1`
                               : 'bg-white text-gray-300 border-gray-100 hover:border-gray-200'
                           }`}
                         >
                            <mode.icon size={16} className="mb-0.5" />
                            <span className="text-[8px] font-black uppercase tracking-tighter">{mode.label}</span>
                         </button>
                       ))}
                    </div>

                    <button className="p-2 text-gray-300 hover:text-brand-dark1 hover:bg-white rounded-xl transition-all">
                       <MoreHorizontal size={18} />
                    </button>
                  </motion.div>
                );
             })}
          </div>

          <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
             <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                <Keyboard size={14} />
                <span>Shortcuts Tip: Use <span className="text-gray-600 font-extrabold">P / A / L / E</span> to mark faster.</span>
             </div>
             <button className="flex items-center gap-1.5 text-[10px] font-black text-brand-dark1 uppercase tracking-widest hover:underline">
                <Download size={14} /> Export Report
             </button>
          </div>
        </div>

        {/* SECTION 4: ATTENDANCE HISTORY SIDEBAR */}
        <div className="w-full lg:w-72 space-y-6">
           {/* Session History Tracker */}
           <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                 <History size={18} className="text-brand-dark1" />
                 <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Session History</h3>
              </div>
              
              <div className="space-y-4">
                 {[
                   { date: 'Nov 4, 2024', rate: 93, label: 'Lecture 11', trend: 'up' },
                   { date: 'Nov 2, 2024', rate: 89, label: 'Lecture 10', trend: 'down' },
                   { date: 'Oct 31, 2024', rate: 95, label: 'Lab A', trend: 'up' },
                   { date: 'Oct 28, 2024', rate: 91, label: 'Lecture 09', trend: 'stable' },
                 ].map((session, i) => (
                   <div key={i} className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-transform">
                      <div className="flex items-center gap-3">
                         <div className={`w-2 h-2 rounded-full ${session.rate > 90 ? 'bg-green-500' : 'bg-orange-500'}`} />
                         <div>
                            <p className="text-[11px] font-black text-gray-900 leading-tight">{session.label}</p>
                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{session.date}</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-sm font-black text-gray-900">{session.rate}%</p>
                         <p className="text-[8px] font-black text-green-500 uppercase">Rate</p>
                      </div>
                   </div>
                 ))}
              </div>
              
              <button className="w-full mt-6 py-2.5 rounded-2xl border border-dashed border-gray-200 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:border-brand-dark1 hover:text-brand-dark1 transition-all">
                 View Full Tracker <ArrowRight size={14} className="inline ml-1" />
              </button>
           </div>

           {/* Quick Actions Help */}
           <div className="bg-brand-dark1 rounded-3xl p-6 text-white shadow-xl shadow-brand-dark1/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500"><MousePointer2 size={60} /></div>
              <h4 className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-1">Efficiency Pro-tip</h4>
              <p className="text-sm font-black leading-tight mb-4">You can mark the whole class in under 30s using bulk tools.</p>
              <button className="w-full py-2 bg-white text-brand-dark1 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:translate-y-[-2px] transition-all">
                 Run Smart Mark
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default TeacherAttendance;
