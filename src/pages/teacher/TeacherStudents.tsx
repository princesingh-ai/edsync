import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, Users, 
  MessageSquare, AlertTriangle, 
  TrendingUp, Minus,
  MoreVertical, X, CheckCircle, Clock, Flag
} from 'lucide-react';
import { 
  XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import toast from 'react-hot-toast';

import { useData } from '../../context/DataContext';

const TeacherStudents: React.FC = () => {
  const { state: _state } = useData(); 
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('risk');

  // Rich mock data simulating a classroom of students
  const studentDataList = [
    { 
      id: 1, name: 'Alice Johnson', email: 'alice.j@university.edu', course: 'CS-401', 
      gradeStr: 'A', gradeScore: 94, attendance: 96, engagement: 'High', status: 'Active', riskLevel: 'low',
      avatar: 'https://i.pravatar.cc/150?img=1', lastActive: '2h ago', missingAssignments: 0,
      history: [ { w: 'W1', gpa: 3.8 }, { w: 'W2', gpa: 3.9 }, { w: 'W3', gpa: 3.8 }, { w: 'W4', gpa: 4.0 } ]
    },
    { 
      id: 2, name: 'Bob Smith', email: 'bob.s@university.edu', course: 'CS-302', 
      gradeStr: 'C+', gradeScore: 78, attendance: 72, engagement: 'Low', status: 'At Risk', riskLevel: 'high',
      avatar: 'https://i.pravatar.cc/150?img=11', lastActive: '3d ago', missingAssignments: 4,
      history: [ { w: 'W1', gpa: 2.8 }, { w: 'W2', gpa: 2.7 }, { w: 'W3', gpa: 2.4 }, { w: 'W4', gpa: 2.3 } ]
    },
    { 
      id: 3, name: 'Charlie Brown', email: 'charlie.b@university.edu', course: 'SE-201', 
      gradeStr: 'A-', gradeScore: 91, attendance: 92, engagement: 'Moderate', status: 'Active', riskLevel: 'low',
      avatar: 'https://i.pravatar.cc/150?img=3', lastActive: '5h ago', missingAssignments: 1,
      history: [ { w: 'W1', gpa: 3.5 }, { w: 'W2', gpa: 3.6 }, { w: 'W3', gpa: 3.8 }, { w: 'W4', gpa: 3.7 } ]
    },
    { 
      id: 4, name: 'Diana Prince', email: 'diana.p@university.edu', course: 'WD-101', 
      gradeStr: 'B', gradeScore: 84, attendance: 85, engagement: 'Moderate', status: 'Active', riskLevel: 'medium',
      avatar: 'https://i.pravatar.cc/150?img=4', lastActive: '1d ago', missingAssignments: 2,
      history: [ { w: 'W1', gpa: 3.2 }, { w: 'W2', gpa: 3.0 }, { w: 'W3', gpa: 3.0 }, { w: 'W4', gpa: 3.1 } ]
    },
    { 
      id: 5, name: 'Evan Wright', email: 'evan.w@university.edu', course: 'CS-401', 
      gradeStr: 'D', gradeScore: 65, attendance: 60, engagement: 'Low', status: 'Probation', riskLevel: 'critical',
      avatar: 'https://i.pravatar.cc/150?img=5', lastActive: '5d ago', missingAssignments: 7,
      history: [ { w: 'W1', gpa: 2.0 }, { w: 'W2', gpa: 1.8 }, { w: 'W3', gpa: 1.5 }, { w: 'W4', gpa: 1.2 } ]
    },
    { 
      id: 6, name: 'Fiona Gallagher', email: 'fiona.g@university.edu', course: 'CS-302', 
      gradeStr: 'B+', gradeScore: 88, attendance: 88, engagement: 'High', status: 'Active', riskLevel: 'low',
      avatar: 'https://i.pravatar.cc/150?img=9', lastActive: '1h ago', missingAssignments: 0,
      history: [ { w: 'W1', gpa: 3.4 }, { w: 'W2', gpa: 3.3 }, { w: 'W3', gpa: 3.5 }, { w: 'W4', gpa: 3.4 } ]
    },
    { 
      id: 7, name: 'George Halpert', email: 'george.h@university.edu', course: 'SE-201', 
      gradeStr: 'C-', gradeScore: 71, attendance: 82, engagement: 'Low', status: 'Warning', riskLevel: 'high',
      avatar: 'https://i.pravatar.cc/150?img=12', lastActive: '2d ago', missingAssignments: 3,
      history: [ { w: 'W1', gpa: 2.6 }, { w: 'W2', gpa: 2.5 }, { w: 'W3', gpa: 2.2 }, { w: 'W4', gpa: 2.0 } ]
    },
  ];

  // Filtering & Sorting
  const filteredStudents = studentDataList.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (sortOption === 'risk') {
    const riskWeight: Record<string, number> = { 'critical': 4, 'high': 3, 'medium': 2, 'low': 1 };
    filteredStudents.sort((a, b) => riskWeight[b.riskLevel] - riskWeight[a.riskLevel]);
  } else if (sortOption === 'name') {
    filteredStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === 'grade-high') {
    filteredStudents.sort((a, b) => b.gradeScore - a.gradeScore);
  } else if (sortOption === 'attendance-low') {
    filteredStudents.sort((a, b) => a.attendance - b.attendance);
  }

  // Visual Helpers
  const getGradeStyle = (score: number) => {
    if (score >= 90) return { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', bar: 'bg-green-500' };
    if (score >= 80) return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', bar: 'bg-blue-500' };
    if (score >= 70) return { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200', bar: 'bg-yellow-500' };
    return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', bar: 'bg-red-500' };
  };

  const getAttendanceStyle = (pct: number) => {
    if (pct >= 90) return { text: 'text-green-600', icon: CheckCircle };
    if (pct >= 80) return { text: 'text-yellow-600', icon: Minus };
    return { text: 'text-red-600', icon: AlertTriangle };
  };

  const getEngagementBadge = (eng: string) => {
    if (eng === 'High') return <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100 uppercase tracking-widest">High</span>
    if (eng === 'Moderate') return <span className="px-2 py-0.5 rounded-full bg-gray-50 text-gray-700 text-[10px] font-bold border border-gray-200 uppercase tracking-widest">Moderate</span>
    return <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold border border-red-100 uppercase tracking-widest">Low</span>
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Active') return <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500"><div className="w-2 h-2 rounded-full bg-green-500" /> Active</span>
    if (status === 'Warning') return <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500"><div className="w-2 h-2 rounded-full bg-yellow-500" /> Warning</span>
    if (status === 'Probation') return <span className="flex items-center gap-1.5 text-xs font-bold text-red-600"><div className="w-2 h-2 rounded-full bg-red-600" /> Probation</span>
    return <span className="flex items-center gap-1.5 text-xs font-bold text-red-500"><div className="w-2 h-2 rounded-full bg-red-400" /> At Risk</span>
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] overflow-hidden font-sans border border-gray-100 bg-white rounded-2xl shadow-sm relative">
      
      {/* ── MAIN CONTENT AREA ──────────────────────────────────────────── */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${selectedStudent ? 'pr-96 xl:pr-[450px]' : ''}`}>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          
          {/* 1. Header & Toolbar */}
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Users className="text-brand-dark1" /> Student Monitor
              </h1>
              <p className="text-sm text-gray-500 mt-1 font-medium">Manage students, track performance, and monitor engagement.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
              <div className="relative w-full md:w-64 group">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-brand-dark1 transition-colors duration-200" size={16} />
                <input 
                  type="text" placeholder="Search name, email, or course..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all duration-200 shadow-sm"
                />
              </div>
              <div className="relative flex-1 sm:flex-none">
                <select 
                  value={sortOption} onChange={(e) => setSortOption(e.target.value)}
                  className="appearance-none w-full pl-4 pr-9 py-2 bg-white border border-gray-200 rounded-xl font-bold text-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all duration-200 cursor-pointer shadow-sm hover:bg-gray-50"
                >
                  <option value="risk">Sort by Risk Level</option>
                  <option value="grade-high">Highest Grade</option>
                  <option value="attendance-low">Lowest Attendance</option>
                  <option value="name">Sort by Name</option>
                </select>
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[10px]">▼</span>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl transition-all duration-[120ms] active:scale-[0.98] hover:bg-gray-50 text-gray-600 font-bold text-sm shadow-sm">
                <Filter size={16} /> Filter
              </button>
            </div>
          </div>

          {/* 2. KPI Analytics Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Students', value: '45', icon: Users, color: 'text-brand-dark1', bg: 'bg-brand-dark1/10' },
              { label: 'Class Average', value: 'B+', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Students At Risk', value: '2', icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
              { label: 'Critical / Probation', value: '1', icon: Flag, color: 'text-red-600', bg: 'bg-red-50' },
            ].map((kpi, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4 transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:shadow-xl hover:translate-y-[-4px] hover:scale-[1.01]"
              >
                 <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${kpi.color} ${kpi.bg}`}>
                   <kpi.icon size={20} />
                 </div>
                 <div>
                   <p className="text-2xl font-black text-gray-900 leading-tight">{kpi.value}</p>
                   <p className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">{kpi.label}</p>
                 </div>
              </motion.div>
            ))}
          </div>

          {/* 3. Advanced Student Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest">Student</th>
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest">Course</th>
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest">Grade</th>
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest">Attendance</th>
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest">Engagement</th>
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                    <th className="px-5 py-3.5 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredStudents.map((student) => {
                    const gradeStyle = getGradeStyle(student.gradeScore);
                    const attStyle = getAttendanceStyle(student.attendance);
                    const AttIcon = attStyle.icon;
                    const isSelected = selectedStudent?.id === student.id;

                    return (
                      <motion.tr 
                        key={student.id}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        onClick={() => setSelectedStudent(student)}
                        className={`transition-colors duration-200 cursor-pointer group ${isSelected ? 'bg-brand-dark1/5' : 'hover:bg-gray-50/80'}`}
                      >
                        {/* Avatar & Info */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                            <div>
                              <p className="font-bold text-gray-900">{student.name}</p>
                              <p className="text-xs text-gray-500 font-medium">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        
                        {/* Course */}
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-[10px] font-black tracking-widest uppercase border border-gray-200">{student.course}</span>
                        </td>
                        
                        {/* Grade */}
                        <td className="px-5 py-4">
                          <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border ${gradeStyle.bg} ${gradeStyle.border}`}>
                            <span className={`text-sm font-black ${gradeStyle.text}`}>{student.gradeStr}</span>
                            <span className={`text-[10px] font-bold ${gradeStyle.text} opacity-80`}>({student.gradeScore}%)</span>
                          </div>
                        </td>

                        {/* Attendance */}
                        <td className="px-5 py-4">
                          <div className={`flex items-center gap-1.5 font-bold ${attStyle.text}`}>
                             <AttIcon size={14} /> {student.attendance}%
                          </div>
                        </td>

                        {/* Engagement */}
                        <td className="px-5 py-4">
                          {getEngagementBadge(student.engagement)}
                        </td>

                        {/* Status */}
                        <td className="px-5 py-4">
                           {getStatusBadge(student.status)}
                        </td>

                        {/* Quick Actions */}
                        <td className="px-5 py-4 text-right">
                          <div className="flex justify-end gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              className="p-2 bg-white border border-gray-200 hover:bg-gray-50 hover:text-brand-dark1 rounded-lg text-gray-400 transition-colors shadow-sm" 
                              title="Message" 
                              onClick={(e) => { 
                                e.stopPropagation();
                                toast.promise(
                                  new Promise(resolve => setTimeout(resolve, 600)),
                                  {
                                    loading: 'Opening message draft...',
                                    success: `Drafting message to ${student.name.split(' ')[0]}`,
                                    error: 'Failed to open message box'
                                  }
                                )
                              }}
                            >
                              <MessageSquare size={16} />
                            </button>
                            <button 
                              className="p-2 bg-white border border-gray-200 hover:bg-gray-50 hover:text-brand-dark1 rounded-lg text-gray-400 transition-colors shadow-sm" 
                              title="More Options" 
                              onClick={(e) => { e.stopPropagation(); }}
                            >
                              <MoreVertical size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredStudents.length === 0 && (
                <div className="py-20 text-center">
                   <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                   <h3 className="text-sm font-bold text-gray-900">No students found</h3>
                </div>
              )}
            </div>
            
            <div className="px-5 py-3 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
              <p className="text-xs font-bold text-gray-500">Showing {filteredStudents.length} students</p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 text-xs font-bold hover:bg-gray-50 shadow-sm disabled:opacity-50">Prev</button>
                <button className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 text-xs font-bold hover:bg-gray-50 shadow-sm disabled:opacity-50">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 4. STUDENT DETAIL DRAWER ───────────────────────────────────── */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 bottom-0 w-96 xl:w-[450px] bg-white border-l border-gray-200 shadow-2xl z-30 flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
               <div className="flex items-center gap-4">
                 <img src={selectedStudent.avatar} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-sm" />
                 <div>
                   <h2 className="text-xl font-black text-gray-900">{selectedStudent.name}</h2>
                   <p className="text-xs font-semibold text-gray-500 mb-1">{selectedStudent.email}</p>
                   <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-700 text-[10px] font-bold uppercase tracking-widest">{selectedStudent.course}</span>
                 </div>
               </div>
               <button 
                 onClick={() => setSelectedStudent(null)}
                 className="p-2 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600 transition-colors bg-white shadow-sm border border-gray-100"
               >
                 <X size={18} />
               </button>
            </div>

            {/* Drawer Content Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
              
              {/* Quick Status Bar */}
              <div className="flex gap-4 p-4 rounded-2xl bg-brand-dark1/5 border border-brand-dark1/10 text-brand-dark1">
                <div className="flex-1 text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Grade</p>
                  <p className="text-2xl font-black leading-none">{selectedStudent.gradeStr}</p>
                </div>
                <div className="w-px bg-brand-dark1/10" />
                <div className="flex-1 text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Attendance</p>
                  <p className="text-2xl font-black leading-none">{selectedStudent.attendance}%</p>
                </div>
              </div>

              {/* Performance Chart */}
              <div className="space-y-3">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><TrendingUp size={14}/> GPA Trend</h3>
                <div className="h-40 w-full p-4 rounded-2xl border border-gray-100 bg-white">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={selectedStudent.history}>
                      <defs>
                        <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8F00FC" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8F00FC" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="w" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#9ca3af'}} />
                      <YAxis domain={[0, 4]} axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#9ca3af'}} />
                      <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                      <Area type="monotone" dataKey="gpa" stroke="#8F00FC" strokeWidth={3} fill="url(#colorGpa)" activeDot={{r: 6}} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Engagement & Activity */}
              <div className="space-y-3">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2"><Clock size={14}/> Engagement</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl border border-gray-100 bg-gray-50">
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Last Active</p>
                    <p className="text-sm font-bold text-gray-900 mt-0.5">{selectedStudent.lastActive}</p>
                  </div>
                  <div className={`p-3 rounded-xl border ${selectedStudent.missingAssignments > 0 ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
                    <p className={`text-[10px] font-bold uppercase ${selectedStudent.missingAssignments > 0 ? 'text-red-500' : 'text-green-600'}`}>Missing Work</p>
                    <p className={`text-sm font-bold mt-0.5 ${selectedStudent.missingAssignments > 0 ? 'text-red-700' : 'text-green-700'}`}>{selectedStudent.missingAssignments} Assignments</p>
                  </div>
                </div>
              </div>

              {/* Warning Context */}
              {selectedStudent.riskLevel === 'high' || selectedStudent.riskLevel === 'critical' ? (
                <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex gap-3 text-red-700">
                  <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-1">Risk Alert</h4>
                    <p className="text-sm font-medium opacity-90 leading-snug">
                      This student has missed consecutive assignments and attendance is dropping. A direct check-in is highly recommended.
                    </p>
                  </div>
                </div>
              ) : null}

            </div>

            {/* Quick Actions Footer (Sticky) */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 flex gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
               <button 
                 onClick={() => {
                   toast.promise(
                     new Promise(resolve => setTimeout(resolve, 600)),
                     {
                       loading: 'Opening direct message...',
                       success: 'Message compose opened!',
                       error: 'Error'
                     }
                   );
                 }}
                 className="flex-1 flex justify-center items-center gap-2 py-3 bg-brand-dark1 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-[120ms] active:scale-[0.98] hover:bg-brand-dark2 shadow-md"
               >
                 <MessageSquare size={16} /> Message
               </button>
               <button 
                 onClick={() => {
                   toast.promise(
                     new Promise(resolve => setTimeout(resolve, 1000)),
                     {
                       loading: 'Flagging student record...',
                       success: 'Student flagged for review.',
                       error: 'Failed to flag.'
                     }
                   );
                 }}
                 className="flex items-center gap-2 px-4 py-3 bg-white transition-all duration-[120ms] active:scale-[0.98] hover:bg-gray-50 border border-gray-200 text-gray-600 font-bold uppercase tracking-wider text-xs rounded-xl shadow-sm"
               >
                 <Flag size={16} /> Flag
               </button>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TeacherStudents;
