import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Save, Download, Upload, 
  BarChart2, Users, TrendingUp, CheckCircle, Award
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell
} from 'recharts';
import { useData } from '../../context/DataContext';

const TeacherResults: React.FC = () => {
  const { state, updateGrade } = useData();
  const [selectedCourse, setSelectedCourse] = useState('Math');

  const handleGradeChange = (
    course: string, 
    type: 'midTerm' | 'final' | 'assignments', 
    value: string
  ) => {
    const val = parseInt(value) || 0;
    updateGrade(course, type, val);
  };

  // Build the list of students for the selected course
  // Mock data representing how a teacher views multiple students for a subject
  const currentStudentGrade = state.grades.find(g => g.course === selectedCourse) || { midTerm: 0, final: 0, assignments: 0, total: 0, grade: 'F' };
  
  const studentsList = [
    { id: state.profile.id, name: state.profile.name, isEditable: true, ...currentStudentGrade },
    { id: '2', name: 'Bob Smith', isEditable: false, midTerm: 25, final: 50, assignments: 18, total: 93, grade: 'A' },
    { id: '3', name: 'Charlie Brown', isEditable: false, midTerm: 22, final: 45, assignments: 19, total: 86, grade: 'A-' },
    { id: '4', name: 'Diana Prince', isEditable: false, midTerm: 15, final: 35, assignments: 12, total: 62, grade: 'C' },
    { id: '5', name: 'Evan Wright', isEditable: false, midTerm: 28, final: 55, assignments: 20, total: 103, grade: 'O' }, // Max 100 but testing edge
    { id: '6', name: 'Fiona Gallagher', isEditable: false, midTerm: 18, final: 40, assignments: 15, total: 73, grade: 'B' },
  ].map(s => ({ ...s, total: Math.min(100, (s.midTerm || 0) + (s.final || 0) + (s.assignments || 0)) }));

  // Class Insights calculations
  const totalScoreClass = studentsList.reduce((acc, s) => acc + s.total, 0);
  const classAverage = Math.round(totalScoreClass / studentsList.length);
  const passCount = studentsList.filter(s => s.total >= 50).length;
  const passRate = Math.round((passCount / studentsList.length) * 100);
  const topStudent = [...studentsList].sort((a,b) => b.total - a.total)[0];

  // Grade Distribution Chart
  const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  studentsList.forEach(s => {
    if (s.total >= 85) distribution.A++;
    else if (s.total >= 70) distribution.B++;
    else if (s.total >= 60) distribution.C++;
    else if (s.total >= 50) distribution.D++;
    else distribution.F++;
  });
  const distData = [
    { name: 'A (85+)', count: distribution.A, fill: '#10B981' },
    { name: 'B (70-84)', count: distribution.B, fill: '#3B82F6' },
    { name: 'C (60-69)', count: distribution.C, fill: '#F59E0B' },
    { name: 'D (50-59)', count: distribution.D, fill: '#EF4444' },
    { name: 'F (<50)', count: distribution.F, fill: '#DC2626' }
  ];

  // Helpers
  const getGradeColor = (grade: string) => {
    if (['O', 'A+', 'A'].includes(grade)) return 'text-green-600 bg-green-50 border-green-200';
    if (['B+', 'B', 'A-'].includes(grade)) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (['C', 'D'].includes(grade)) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  return (
    <div className="space-y-6 pb-10 max-w-7xl mx-auto font-sans">
      
      {/* ── 1. HEADER & CONTROLS ───────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Class Results <span className="text-sm font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">Grading Workspace</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage scores, analyze class performance, and publish results.</p>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl transition-all duration-[120ms] active:scale-[0.98] hover:-translate-y-[1px] text-gray-600 hover:bg-gray-50 text-sm font-bold shadow-sm">
            <Upload size={16} /> <span className="hidden sm:inline">Import CSV</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl transition-all duration-[120ms] active:scale-[0.98] hover:-translate-y-[1px] text-gray-600 hover:bg-gray-50 text-sm font-bold shadow-sm">
            <Download size={16} /> <span className="hidden sm:inline">Export</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-brand-dark1 text-white rounded-xl transition-all duration-[120ms] active:scale-[0.98] hover:-translate-y-[1px] hover:bg-brand-dark2 shadow-md text-sm font-bold ml-2">
            <Save size={16} /> Save Grades
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Main Search & Filter */}
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" placeholder="Search by student name or ID..." 
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all shadow-sm"
          />
        </div>
        <select 
          value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}
          className="w-full md:w-64 bg-white border border-gray-200 text-gray-700 font-bold text-sm rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all shadow-sm cursor-pointer hover:bg-gray-50"
        >
          {state.grades.map(g => (
             <option key={g.course} value={g.course}>{g.course} (Grade 10)</option>
          ))}
        </select>
      </div>

      {/* ── 2. CLASS INSIGHTS WIDGETS ──────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><BarChart2 size={20} /></div>
          </div>
          <p className="text-xs uppercase font-bold text-gray-400">Class Average</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-3xl font-bold text-gray-900">{classAverage}%</h3>
            <span className="text-xs font-semibold text-green-500 bg-green-50 px-2 py-0.5 rounded-md flex items-center gap-1"><TrendingUp size={10} /> +3%</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform hover:shadow-xl hover:translate-y-[-4px] hover:scale-[1.01]"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><CheckCircle size={20} /></div>
          </div>
          <p className="text-xs uppercase font-bold text-gray-400">Pass Rate</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-3xl font-bold text-gray-900">{passRate}%</h3>
            <span className="text-sm font-semibold text-gray-500">{passCount}/{studentsList.length} Passed</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-brand-dark1 to-brand-dark2 p-5 rounded-2xl text-white shadow-md relative overflow-hidden lg:col-span-2 flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
          <div className="flex items-center gap-2 mb-2">
            <Award size={20} className="text-yellow-300" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/80">Class Top Performer</h3>
          </div>
          <div>
            <p className="font-bold text-2xl leading-tight mb-1">{topStudent.name}</p>
            <div className="flex flex-wrap items-center gap-2 text-sm mt-2">
              <span className="px-2 py-1 bg-white/20 rounded-md font-bold text-xs">{topStudent.total}% Score</span>
              <span className="px-2 py-1 bg-white/20 rounded-md font-bold text-xs">Grade {topStudent.grade}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── 3. GRADING TABLE & DISTRIBUTION ────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Teacher Grading Table */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
             <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
               <Users size={16} className="text-gray-500" /> Student Grades Matrix
             </h2>
             <span className="text-[10px] font-bold text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-200">
               {studentsList.length} Students
             </span>
          </div>
          
          <div className="overflow-x-auto custom-scrollbar flex-1 relative">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead className="sticky top-0 bg-white z-20 shadow-sm">
                <tr className="border-b border-gray-100">
                  <th className="px-5 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider sticky left-0 bg-white z-30">Student Info</th>
                  <th className="px-3 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Internal<br/><span className="text-xs text-gray-300">/20</span></th>
                  <th className="px-3 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Mid-Term<br/><span className="text-xs text-gray-300">/30</span></th>
                  <th className="px-3 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Final<br/><span className="text-xs text-gray-300">/50</span></th>
                  <th className="px-5 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Total</th>
                  <th className="px-5 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {studentsList.map((student) => {
                  const p = student.total;
                  return (
                    <tr 
                      key={student.id}
                      className={`${student.isEditable ? 'bg-orange-50/30' : 'hover:bg-gray-50/70'} transition-colors duration-200 group`}
                    >
                      <td className={`px-5 py-3 sticky left-0 ${student.isEditable ? 'bg-orange-50/90' : 'bg-white group-hover:bg-gray-50/90'} transition-colors duration-200 z-10 border-r border-gray-100/50`}>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 border border-gray-200 shrink-0 transition-transform group-hover:scale-110">
                            {student.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-gray-900 text-sm truncate block">{student.name}</span>
                            <span className="text-[10px] font-bold text-gray-400">ID: ST-{Math.floor(1000 + parseInt(student.id || '0') * 133)}</span>
                          </div>
                          {student.isEditable && <span className="ml-auto text-[9px] uppercase tracking-wider font-bold bg-brand-dark1 text-white px-1.5 py-0.5 rounded mr-2 animate-pulse">Sync</span>}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <input 
                          type="number" value={student.assignments} 
                          onChange={(e) => student.isEditable && handleGradeChange(selectedCourse, 'assignments', e.target.value)}
                          disabled={!student.isEditable} max={20}
                          className="w-14 text-center border border-gray-200 bg-white rounded-lg py-1.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-dark1/50 transition-all duration-[120ms] active:scale-[0.98] disabled:opacity-50 disabled:bg-gray-50 shadow-sm" 
                        />
                      </td>
                      <td className="px-3 py-3 text-center">
                        <input 
                          type="number" value={student.midTerm} 
                          onChange={(e) => student.isEditable && handleGradeChange(selectedCourse, 'midTerm', e.target.value)}
                          disabled={!student.isEditable} max={30}
                          className="w-14 text-center border border-gray-200 bg-white rounded-lg py-1.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-dark1/50 transition-all duration-[120ms] active:scale-[0.98] disabled:opacity-50 disabled:bg-gray-50 shadow-sm" 
                        />
                      </td>
                      <td className="px-3 py-3 text-center">
                        <input 
                          type="number" value={student.final} 
                          onChange={(e) => student.isEditable && handleGradeChange(selectedCourse, 'final', e.target.value)}
                          disabled={!student.isEditable} max={50}
                          className="w-14 text-center border border-gray-200 bg-white rounded-lg py-1.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-dark1/50 transition-all duration-[120ms] active:scale-[0.98] disabled:opacity-50 disabled:bg-gray-50 shadow-sm" 
                        />
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex flex-col items-center justify-center gap-1">
                          <span className="font-bold text-gray-900 text-sm">{student.total}%</span>
                          <div className="w-16 bg-gray-100 rounded-full h-1 overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ease-out ${p >= 85 ? 'bg-green-500' : p >= 65 ? 'bg-blue-500' : p >= 50 ? 'bg-orange-500' : 'bg-red-500'}`} 
                              style={{ width: `${p}%` }} 
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-black border transition-transform duration-[120ms] hover:scale-110 ${getGradeColor(student.grade)}`}>
                          {student.grade}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
             <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Distribution</h2>
          </div>
          <div className="p-5 flex-1 flex flex-col">
             <div className="h-48 w-full mb-4">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={distData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280', fontWeight: 600 }} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280', fontWeight: 600 }} allowDecimals={false} />
                     <Tooltip 
                        cursor={{ fill: '#F3F4F6', opacity: 0.4 }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                     />
                     <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={24}>
                        {distData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
             </div>
             
             <div className="mt-auto pt-4 border-t border-gray-100 space-y-2">
               {distData.map(d => (
                 <div key={d.name} className="flex justify-between items-center text-xs">
                   <span className="text-gray-500 font-bold">{d.name}</span>
                   <span className="text-gray-900 font-bold">{d.count} Students</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default TeacherResults;
