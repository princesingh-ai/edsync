import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, Download, TrendingUp, CheckCircle, 
  AlertCircle, ChevronDown, Printer, Mail,
  BarChart2, BookOpen, ChevronRight, Zap, Target,
  FileText, Activity
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, LineChart, Line, Area, AreaChart
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { useData } from '../../context/DataContext';
import toast from 'react-hot-toast';

// --- Types ---
type ResultStatus = 'Pass' | 'Fail' | 'Absent' | 'Pending';

interface SubjectResult {
  code: string;
  name: string;
  credits: number;
  internalMarks: number;
  internalMax: number;
  externalMarks: number;
  externalMax: number;
  totalMarks: number;
  maxMarks: number;
  grade: string;
  status: ResultStatus;
}

interface ExamResult {
  id: string;
  title: string;
  semester: string;
  date: string; // ISO date
  gpa: number;
  cgpa: number;
  totalMarks: number;
  maxTotalMarks: number;
  status: 'Published' | 'Pending' | 'Withheld';
  remarks?: string;
  subjects: SubjectResult[];
}

// --- Component ---
const StudentResults: React.FC = () => {
  const { state } = useData();
  const [selectedExamId, setSelectedExamId] = useState<string>('current-term');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  // Derived Data
  const dynamicResult: ExamResult = useMemo(() => {
    const termGpa = state.performanceTrends[state.performanceTrends.length - 1].gpa;
    const cgpa = (state.performanceTrends.reduce((acc, t) => acc + t.gpa, 0) / state.performanceTrends.length).toFixed(2);
    
    return {
      id: 'current-term',
      title: 'Spring Semester 2026',
      semester: state.profile.semester,
      date: new Date().toISOString(),
      gpa: termGpa,
      cgpa: parseFloat(cgpa),
      totalMarks: state.grades.reduce((acc, g) => acc + g.total, 0),
      maxTotalMarks: state.grades.length * 100,
      status: 'Published',
      remarks: 'Scores are synchronized with Teacher portal.',
      subjects: state.grades.map(g => ({
        code: `CS${Math.floor(Math.random() * 200) + 301}`,
        name: g.course,
        credits: 3,
        internalMarks: g.assignments,
        internalMax: 20,
        externalMarks: Math.round((g.midTerm + g.final) * 0.8), // simulated
        externalMax: 80,
        totalMarks: g.total,
        maxMarks: 100,
        grade: g.grade,
        status: g.total >= 50 ? 'Pass' : 'Fail'
      }))
    };
  }, [state]);

  const selectedResult = dynamicResult;
  const totalPercentage = Math.round((selectedResult.totalMarks / selectedResult.maxTotalMarks) * 100);

  // Insights
  const strongestSubject = [...selectedResult.subjects].sort((a,b) => b.totalMarks - a.totalMarks)[0];
  const weakestSubject = [...selectedResult.subjects].sort((a,b) => a.totalMarks - b.totalMarks)[0];
  const gpaTrend = state.performanceTrends;
  const prevGpa = gpaTrend.length > 1 ? gpaTrend[gpaTrend.length - 2].gpa : selectedResult.gpa;
  const isImproving = selectedResult.gpa >= prevGpa;

  // --- Helpers ---
  const getGradeColor = (grade: string) => {
    if (['O', 'A+', 'A'].includes(grade)) return 'text-green-600 bg-green-50 border-green-200';
    if (['B+', 'B', 'A-'].includes(grade)) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (['C', 'D'].includes(grade)) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getStatusColor = (status: ResultStatus) => {
    switch (status) {
      case 'Pass': return 'text-green-600 bg-green-50';
      case 'Fail': return 'text-red-600 bg-red-50';
      case 'Absent': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  // --- Chart Data ---
  const subjectPerformanceData = selectedResult.subjects.map(sub => ({
    name: sub.code,
    marks: sub.totalMarks,
    max: sub.maxMarks,
    fullSubject: sub.name,
    grade: sub.grade
  }));

  const gpaTrendData = state.performanceTrends.map(t => ({
    name: t.month,
    gpa: t.gpa,
    cgpa: t.avg
  }));

  // Sparkline data generator
  const sparklineData = [3.2, 3.4, 3.5, 3.8, selectedResult.gpa].map((v, i) => ({ val: v, i }));

  return (
    <div className="space-y-6 pb-10 max-w-7xl mx-auto font-sans">
      
      {/* ── 1. HEADER & ACTIONS ────────────────────────────────────────── */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-brand-dark1/10 text-brand-dark1 rounded-xl hidden sm:block">
            <Award size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-gray-900">Performance Dashboard</h1>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wider rounded-md">Top 10%</span>
            </div>
            <p className="text-sm text-gray-500">Comprehensive overview of your academic records and analytics.</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative">
            <select 
              value={selectedExamId} onChange={(e) => setSelectedExamId(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl font-semibold text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all cursor-pointer shadow-sm"
            >
              <option value={selectedResult.id}>{selectedResult.title}</option>
              <option value="fall-2025">Fall Semester 2025</option>
            </select>
            <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
          <button 
            onClick={() => {
              toast.promise(
                new Promise(resolve => setTimeout(resolve, 1500)),
                {
                  loading: 'Preparing transcript...',
                  success: 'Transcript ready for download!',
                  error: 'Failed to generate transcript.'
                }
              );
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-brand-dark1 text-white text-sm font-bold rounded-xl hover:bg-brand-dark2 transition-all shadow-md active:scale-95"
          >
            <Download size={16} /> <span className="hidden sm:inline">Transcript</span>
          </button>
        </div>
      </div>

      {/* ── 2. QUICK INSIGHTS (NEW) ────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-brand-dark1 to-brand-dark2 p-5 rounded-2xl text-white shadow-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
          <div className="flex items-center gap-2 mb-3 text-white/80">
            <Zap size={16} className="text-yellow-300" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Top Strength</h3>
          </div>
          <p className="font-bold text-lg leading-tight mb-1">{strongestSubject.name}</p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="px-2 py-0.5 bg-white/20 rounded-md font-bold">{strongestSubject.grade}</span>
            <span className="text-white/70">{strongestSubject.totalMarks}% overall score</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm"
        >
          <div className="flex items-center gap-2 mb-3 text-gray-500">
            <Target size={16} className="text-blue-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Focus Area</h3>
          </div>
          <p className="font-bold text-lg text-gray-900 leading-tight mb-1">{weakestSubject.name}</p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className={`px-2 py-0.5 rounded-md font-bold border ${getGradeColor(weakestSubject.grade)}`}>{weakestSubject.grade}</span>
            <span className="text-gray-500">Target &gt; {weakestSubject.totalMarks + 10}% next term</span>
          </div>
        </motion.div>

         <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm"
        >
          <div className="flex items-center gap-2 mb-3 text-gray-500">
            <Activity size={16} className={isImproving ? 'text-green-500' : 'text-orange-500'} />
            <h3 className="text-xs font-bold uppercase tracking-wider">Term Trajectory</h3>
          </div>
          <p className="font-bold text-lg text-gray-900 leading-tight mb-1">
            {isImproving ? '+0.2 GPA Increase' : '-0.1 GPA Decrease'}
          </p>
          <p className="text-sm text-gray-500">
            Compared to {prevGpa} in previous term
          </p>
        </motion.div>
      </div>

      {/* ── 3. PERFORMANCE SUMMARY CARDS ───────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* GPA */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">SGPA / CGPA</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{selectedResult.gpa}</h3>
                <span className="text-sm font-semibold text-gray-400">/ {selectedResult.cgpa}</span>
              </div>
            </div>
            <div className="w-12 h-8">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparklineData}>
                  <Area type="monotone" dataKey="val" stroke="#8F00FC" fill="#8F00FC" fillOpacity={0.1} strokeWidth={2} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 w-fit px-2 py-1 rounded-md">
            <TrendingUp size={12} /> +0.2 this term
          </div>
        </div>

        {/* Total Score */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="mb-4">
            <p className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Total Score</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{totalPercentage}%</h3>
              <span className="text-sm font-semibold text-gray-400">/ 100%</span>
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${totalPercentage}%` }} />
          </div>
          <p className="text-xs font-medium text-gray-500 mt-2">{selectedResult.totalMarks} / {selectedResult.maxTotalMarks} Marks</p>
        </div>

        {/* Academic Status */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="mb-4">
            <p className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Status</p>
            <h3 className="text-2xl font-bold text-green-600 tracking-tight flex items-center gap-2">
              <CheckCircle size={24} /> Distinction
            </h3>
          </div>
          <p className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1.5 rounded-md inline-block">All subjects cleared</p>
        </div>

        {/* Credits */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
           <div className="mb-4">
            <p className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Credits Earned</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-gray-900 tracking-tight">
                {selectedResult.subjects.reduce((acc, curr) => acc + curr.credits, 0)}
              </h3>
              <span className="text-sm font-semibold text-gray-400">/ 120</span>
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-orange-500 h-full rounded-full" style={{ width: `75%` }} />
          </div>
          <p className="text-xs font-medium text-gray-500 mt-2">On track for graduation</p>
        </div>
      </div>

      {/* ── 4. ANALYTICS CHARTS ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Performance Chart */}
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                 <BarChart2 size={16} className="text-brand-dark1" /> Subject Performance
              </h3>
            </div>
            <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280', fontWeight: 600 }} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280', fontWeight: 600 }} domain={[0, 100]} />
                     <Tooltip 
                        cursor={{ fill: '#F3F4F6', opacity: 0.4 }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-xl font-medium">
                                <p className="font-bold mb-1">{data.fullSubject}</p>
                                <p className="text-gray-300">Score: <span className="text-white font-bold">{data.marks}%</span></p>
                                <p className="text-gray-300">Grade: <span className="text-white font-bold">{data.grade}</span></p>
                              </div>
                            )
                          }
                          return null;
                        }}
                     />
                     <Bar dataKey="marks" radius={[4, 4, 0, 0]} barSize={32}>
                        {subjectPerformanceData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.marks >= 85 ? '#8F00FC' : '#c49df5'} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* GPA Trend */}
         <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                 <TrendingUp size={16} className="text-green-500" /> GPA Progression
              </h3>
              <div className="flex gap-4 text-[10px] uppercase font-bold text-gray-500">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-brand-dark1" /> SGPA</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-400" /> CGPA</span>
              </div>
            </div>
            <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={gpaTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280', fontWeight: 600 }} dy={10} />
                     <YAxis domain={[0, 4]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280', fontWeight: 600 }} ticks={[0, 1, 2, 3, 4]} />
                     <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-xl font-medium space-y-1">
                                <p className="text-gray-400 font-bold mb-1">{payload[0].payload.name}</p>
                                <p>SGPA: <span className="font-bold text-brand-light">{payload[0].value}</span></p>
                                <p>CGPA: <span className="font-bold text-green-400">{payload[1].value}</span></p>
                              </div>
                            )
                          }
                          return null;
                        }}
                     />
                     <Line type="monotone" dataKey="gpa" stroke="#8F00FC" strokeWidth={3} dot={{ r: 4, fill: '#8F00FC', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                     <Line type="monotone" dataKey="cgpa" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }} strokeDasharray="5 5" />
                  </LineChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* ── 5. SUBJECT RESULTS TABLE (EXPANDABLE & INTERACTIVE) ────────── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4 bg-gray-50/50">
           <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
             <FileText size={16} className="text-gray-500" /> Detailed Course Breakdown
           </h2>
           <span className="text-[10px] font-bold text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-200">
              Published: {format(parseISO(selectedResult.date), 'MMM d, yyyy')}
           </span>
        </div>
        
        <div className="w-full">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-white text-xs font-bold text-gray-400 uppercase tracking-wider">
            <div className="col-span-5">Course</div>
            <div className="col-span-1 text-center">Marks</div>
            <div className="col-span-3">Progress</div>
            <div className="col-span-1 text-center">Grade</div>
            <div className="col-span-2 text-right">Status</div>
          </div>
          
          {/* Table Rows */}
          <div className="divide-y divide-gray-50">
             {selectedResult.subjects.map((sub) => {
               const isExpanded = expandedSubject === sub.code;
               const p = Math.round((sub.totalMarks / sub.maxMarks) * 100);
               
               return (
                 <div key={sub.code} className="transition-colors hover:bg-gray-50">
                    <div 
                      onClick={() => setExpandedSubject(isExpanded ? null : sub.code)}
                      className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center cursor-pointer"
                    >
                      {/* Course Info */}
                      <div className="col-span-1 md:col-span-5 flex items-center gap-3">
                        <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} className="text-gray-400">
                          <ChevronRight size={16} />
                        </motion.div>
                        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-brand-dark1 shrink-0 group-hover:bg-brand-dark1 group-hover:text-white transition-colors">
                          <BookOpen size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-gray-900 truncate">{sub.name}</p>
                          <p className="text-[10px] font-semibold text-gray-500 tracking-wider">
                            {sub.code} <span className="mx-1">•</span> {sub.credits} Credits
                          </p>
                        </div>
                      </div>

                      {/* Marks */}
                      <div className="col-span-1 hidden md:block text-center text-sm font-bold text-gray-800">
                        {sub.totalMarks}
                      </div>

                      {/* Progress Bar */}
                      <div className="col-span-1 md:col-span-3 hidden md:flex items-center gap-3">
                        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${p >= 85 ? 'bg-green-500' : p >= 65 ? 'bg-blue-500' : p >= 50 ? 'bg-orange-500' : 'bg-red-500'}`} 
                            style={{ width: `${p}%` }} 
                          />
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 w-8">{p}%</span>
                      </div>

                      {/* Grade */}
                      <div className="col-span-1 hidden md:flex justify-center">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-black border ${getGradeColor(sub.grade)}`}>
                           {sub.grade}
                        </span>
                      </div>

                      {/* Status */}
                      <div className="col-span-1 md:col-span-2 text-right">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase border ${getStatusColor(sub.status)}`}>
                           {sub.status}
                        </span>
                      </div>
                    </div>

                    {/* Expandable Breakdown */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-gray-50/50"
                        >
                          <div className="p-4 pl-12 md:pl-[4.5rem] border-t border-gray-100/50">
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Score Breakdown</h4>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                              <div className="bg-white border border-gray-200 p-3 rounded-xl flex flex-col justify-between shadow-sm">
                                <span className="text-[10px] text-gray-500 font-bold mb-1 block">Internal / Assignments</span>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-lg font-bold text-gray-900">{sub.internalMarks}</span>
                                  <span className="text-[10px] text-gray-400 font-bold">/ {sub.internalMax}</span>
                                </div>
                              </div>
                              <div className="bg-white border border-gray-200 p-3 rounded-xl flex flex-col justify-between shadow-sm">
                                <span className="text-[10px] text-gray-500 font-bold mb-1 block">Mid-Term + Final Exam</span>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-lg font-bold text-gray-900">{sub.externalMarks}</span>
                                  <span className="text-[10px] text-gray-400 font-bold">/ {sub.externalMax}</span>
                                </div>
                              </div>
                              <div className="col-span-2 sm:col-span-2 flex items-center justify-end gap-2 pr-2">
                                <button 
                                  onClick={() => {
                                    toast.promise(
                                      new Promise(resolve => setTimeout(resolve, 800)),
                                      {
                                        loading: 'Opening mail client...',
                                        success: 'Message draft created!',
                                        error: 'Failed to open mail client.'
                                      }
                                    );
                                  }}
                                  className="px-3 py-1.5 border border-gray-200 bg-white hover:bg-gray-50 font-bold text-[10px] uppercase tracking-wider text-gray-600 transition-colors rounded-lg flex items-center gap-1.5"
                                >
                                  <Mail size={12} /> Contact Instructor
                                </button>
                                <button 
                                  onClick={() => {
                                    toast.promise(
                                      new Promise(resolve => setTimeout(resolve, 1200)),
                                      {
                                        loading: 'Submitting re-evaluation request...',
                                        success: 'Request submitted successfully!',
                                        error: 'Failed to submit request.'
                                      }
                                    );
                                  }}
                                  className="px-3 py-1.5 border border-orange-200 bg-orange-50 hover:bg-orange-100 font-bold text-[10px] uppercase tracking-wider text-orange-600 transition-colors rounded-lg flex items-center gap-1.5"
                                >
                                  <AlertCircle size={12} /> Re-evaluation
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </div>
               );
             })}
          </div>
        </div>
        
        {selectedResult.remarks && (
           <div className="p-4 bg-blue-50/50 border-t border-blue-100 flex items-start gap-2 text-sm text-blue-800">
              <InfoIcon className="shrink-0 mt-0.5" />
              <p><span className="font-bold">Official Remarks:</span> {selectedResult.remarks}</p>
           </div>
        )}
      </div>

      {/* ── 6. BOTTOM ACTIONS ──────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3 justify-end pt-4">
         <button 
            onClick={() => {
              toast.promise(
                new Promise(resolve => setTimeout(resolve, 1000)),
                {
                  loading: 'Preparing print layout...',
                  success: 'Opening print dialog!',
                  error: 'Failed to prepare print layout.'
                }
              );
            }}
            className="flex items-center gap-2 px-6 py-3 border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 rounded-xl transition-all font-bold text-sm shadow-sm active:scale-95"
         >
            <Printer size={16} /> Print Report
         </button>
         <button 
            onClick={() => {
              toast.promise(
                new Promise(resolve => setTimeout(resolve, 2000)),
                {
                  loading: 'Generating Authenticated PDF...',
                  success: 'PDF Downloaded!',
                  error: 'Failed to generate PDF.'
                }
              );
            }}
            className="flex items-center gap-2 px-6 py-3 border-none bg-brand-dark1 text-white hover:bg-brand-dark2 rounded-xl transition-all font-bold text-sm shadow-md active:scale-95"
         >
            <Download size={16} /> Download Authenticated PDF
         </button>
      </div>

    </div>
  );
};

// Mini info icon component
const InfoIcon = ({ className = '' }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
);

export default StudentResults;
