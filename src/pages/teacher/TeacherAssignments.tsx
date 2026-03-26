import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Filter, Search, Calendar, 
  FileText, CheckCircle, AlertTriangle, Clock, 
  X, Users, Inbox, Copy, Edit2, CheckSquare, Activity
} from 'lucide-react';
import toast from 'react-hot-toast';

export const TeacherAssignments: React.FC = () => {
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('urgency');

  // Rich mock data simulating assignments in various states
  const assignmentsList = [
    { 
      id: 1, title: 'React Components Deep Dive', course: 'Web Development', 
      dueDate: 'Oct 15, 2024', status: 'Grading', 
      submissions: { total: 30, submitted: 28, late: 2, missing: 2 },
      grading: { graded: 14, pending: 14, avgScore: 88 },
      activity: { newToday: 4, urgent: true },
      description: 'Build a complex nested React component architecture focusing on state lifting and prop drilling.'
    },
    { 
      id: 2, title: 'Data Structures Quiz 1', course: 'CS-302', 
      dueDate: 'Oct 10, 2024', status: 'Closed', 
      submissions: { total: 28, submitted: 28, late: 0, missing: 0 },
      grading: { graded: 28, pending: 0, avgScore: 82 },
      activity: { newToday: 0, urgent: false },
      description: 'Mid-term quiz covering linked lists, hash tables, and binary trees.'
    },
    { 
      id: 3, title: 'System Design Project Phase 1', course: 'SE-201', 
      dueDate: 'Nov 01, 2024', status: 'Active', 
      submissions: { total: 35, submitted: 5, late: 0, missing: 30 },
      grading: { graded: 0, pending: 5, avgScore: null },
      activity: { newToday: 5, urgent: false },
      description: 'Initial architectural proposal and wireframes for the term project.'
    },
    { 
      id: 4, title: 'Algorithm Analysis Essay', course: 'CS-401', 
      dueDate: 'Oct 12, 2024', status: 'Grading', 
      submissions: { total: 45, submitted: 42, late: 5, missing: 3 },
      grading: { graded: 40, pending: 2, avgScore: 91 },
      activity: { newToday: 0, urgent: false },
      description: 'A 2000-word analysis on the Big-O complexity of modern sorting algorithms.'
    },
    { 
      id: 5, title: 'Database Schema Normalization', course: 'CS-302', 
      dueDate: 'Nov 10, 2024', status: 'Draft', 
      submissions: { total: 28, submitted: 0, late: 0, missing: 28 },
      grading: { graded: 0, pending: 0, avgScore: null },
      activity: { newToday: 0, urgent: false },
      description: 'Normalize the provided e-commerce database schema up to 3NF.'
    },
  ];

  // Filtering & Sorting
  let filteredAssignments = assignmentsList.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    a.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (sortOption === 'urgency') {
    filteredAssignments.sort((a, b) => b.grading.pending - a.grading.pending);
  } else if (sortOption === 'due-date') {
    filteredAssignments.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  } else if (sortOption === 'submissions') {
    filteredAssignments.sort((a, b) => b.submissions.submitted - a.submissions.submitted);
  }

  // Visual Helpers
  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Active': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" /> Active</span>;
      case 'Grading': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-orange-700 bg-orange-50 border border-orange-200"><div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Grading</span>;
      case 'Closed': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-gray-600 bg-gray-50 border border-gray-200"><CheckCircle size={10} className="text-gray-400" /> Closed</span>;
      case 'Draft': return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-gray-500 bg-slate-50 border border-slate-200"><Edit2 size={10} className="text-gray-400" /> Draft</span>;
      default: return null;
    }
  };

  const getCardActions = (assignment: typeof assignmentsList[0]) => {
    if (assignment.status === 'Draft') {
      return (
        <div className="flex gap-2 w-full mt-4">
          <button className="flex-[2] py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all border border-gray-200">
            Continue Editing
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              toast.promise(
                new Promise(resolve => setTimeout(resolve, 1000)),
                {
                  loading: 'Publishing assignment...',
                  success: 'Assignment published to class!',
                  error: 'Failed to publish assignment.'
                }
              );
            }}
            className="py-2.5 px-4 bg-brand-dark1 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-dark1/20 hover:bg-brand-dark2"
          >
            Publish
          </button>
        </div>
      );
    }
    
    if (assignment.grading.pending > 0) {
      return (
        <div className="flex gap-2 w-full mt-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              toast.promise(
                new Promise(resolve => setTimeout(resolve, 800)),
                {
                  loading: 'Opening grading interface...',
                  success: 'Loading student submissions...',
                  error: 'Failed to open grader.'
                }
              );
            }}
            className="flex-[2] py-2.5 bg-brand-dark1 hover:bg-brand-dark2 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-dark1/20 group"
          >
             <span className="flex items-center justify-center gap-2">
               <CheckSquare size={14} className="group-hover:scale-110 transition-transform" /> Grade {assignment.grading.pending} Pending
             </span>
          </button>
          <button className="flex-1 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition-all">
            View All
          </button>
        </div>
      );
    }

    if (assignment.status === 'Closed') {
       return (
        <div className="flex gap-2 w-full mt-4">
          <button className="flex-[2] py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
            <FileText size={14} /> Review Results
          </button>
        </div>
      );
    }

    // Active, no grading pending
    return (
      <div className="flex gap-2 w-full mt-4">
        <button className="flex-[2] py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
          <Inbox size={14} /> View {assignment.submissions.submitted} Submissions
        </button>
      </div>
    );
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] overflow-hidden font-sans border border-gray-100 bg-white rounded-2xl shadow-sm relative">
      
      {/* ── MAIN CONTENT AREA ──────────────────────────────────────────── */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${selectedAssignment ? 'pr-96 xl:pr-[450px]' : ''}`}>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          
          {/* 1. Header & Toolbar */}
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="text-brand-dark1" /> Grading Dashboard
              </h1>
              <p className="text-sm text-gray-500 mt-1 font-medium">Create assignments, track submissions, and manage grading.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
              <div className="relative w-full md:w-64 group">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-brand-dark1 transition-colors" size={16} />
                <input 
                  type="text" placeholder="Search assignments..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all shadow-sm"
                />
              </div>
              <div className="relative flex-1 sm:flex-none">
                <select 
                  value={sortOption} onChange={(e) => setSortOption(e.target.value)}
                  className="appearance-none w-full pl-4 pr-9 py-2 bg-white border border-gray-200 rounded-xl font-bold text-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all cursor-pointer shadow-sm hover:bg-gray-50"
                >
                  <option value="urgency">Sort by Grading Workload</option>
                  <option value="due-date">Sort by Due Date</option>
                  <option value="submissions">Sort by Submission Count</option>
                </select>
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[10px]">▼</span>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600 transition-colors font-bold text-sm shadow-sm hidden sm:flex">
                <Filter size={16} /> Filter
              </button>
              <button 
                onClick={() => {
                  toast.promise(
                    new Promise(resolve => setTimeout(resolve, 600)),
                    {
                      loading: 'Opening builder...',
                      success: 'Ready to create!',
                      error: 'Error'
                    }
                  );
                }}
                className="flex items-center gap-2 px-4 py-2 bg-brand-dark1 text-white rounded-xl hover:bg-brand-dark2 transition-colors font-bold text-sm shadow-md shadow-brand-dark1/20 shrink-0"
              >
                <Plus size={18} /> New Assignment
              </button>
            </div>
          </div>

          {/* 2. KPI Analytics Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Assignments', value: '18', icon: FileText, color: 'text-gray-700', bg: 'bg-gray-100' },
              { label: 'Active Assignments', value: '6', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Need Grading', value: '21', icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
              { label: 'Avg Submission Rate', value: '82%', icon: Users, color: 'text-brand-dark1', bg: 'bg-brand-dark1/10' },
            ].map((kpi, idx) => {
              const Icon = kpi.icon as any;
              return (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${kpi.color} ${kpi.bg}`}>
                   <Icon size={20} />
                 </div>
                 <div>
                   <p className="text-2xl font-black text-gray-900 leading-tight">{kpi.value}</p>
                   <p className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">{kpi.label}</p>
                 </div>
              </div>
              );
            })}
          </div>

          {/* 3. Action-Driven Assignment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
            {filteredAssignments.map((assignment, idx) => {
               const subPct = assignment.submissions.total ? Math.round((assignment.submissions.submitted / assignment.submissions.total) * 100) : 0;
               const gradPct = assignment.submissions.submitted ? Math.round((assignment.grading.graded / assignment.submissions.submitted) * 100) : 0;
               const isSelected = selectedAssignment?.id === assignment.id;

               return (
                <motion.div
                  key={assignment.id}
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                  onClick={() => setSelectedAssignment(assignment)}
                  className={`bg-white p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 group flex flex-col ${isSelected ? 'border-brand-dark1 shadow-md bg-brand-dark1/5' : 'border-gray-100 hover:border-gray-200 hover:shadow-md'}`}
                >
                  {/* Top Header */}
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 line-clamp-1">{assignment.course}</p>
                      <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-brand-dark1 transition-colors line-clamp-2">{assignment.title}</h3>
                    </div>
                    <div className="shrink-0 pt-1">
                      {getStatusBadge(assignment.status)}
                    </div>
                  </div>

                  {/* Due Date & Activity Micro-Alerts */}
                  <div className="flex flex-col gap-1.5 mb-5 mt-auto">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
                      <Calendar size={12} className="text-gray-400" /> Due: {assignment.dueDate}
                    </div>
                    
                    {assignment.status !== 'Draft' && (
                      <div className="flex gap-2 text-[10px] font-bold uppercase tracking-wider mt-1">
                        {assignment.submissions.late > 0 && (
                          <span className="flex items-center gap-1 text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100"><Clock size={10} /> {assignment.submissions.late} LATE</span>
                        )}
                        {assignment.activity.newToday > 0 && (
                           <span className="flex items-center gap-1 text-green-700 bg-green-50 px-1.5 py-0.5 rounded border border-green-200">NEW SUBMISSIONS</span>
                        )}
                        {assignment.grading.pending > 0 && (
                           <span className="flex items-center gap-1 text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200">{assignment.grading.pending} PENDING GRADE</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Dual Progress Bars */}
                  {assignment.status !== 'Draft' ? (
                    <div className="space-y-4">
                      {/* Submissions Bar */}
                      <div>
                        <div className="flex justify-between items-end mb-1">
                          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Submissions</span>
                          <span className="text-sm font-black text-gray-900">{assignment.submissions.submitted} <span className="text-xs text-gray-400 font-bold">/ {assignment.submissions.total}</span></span>
                        </div>
                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-1000 ${subPct === 100 ? 'bg-green-500' : 'bg-gray-400'}`} style={{ width: `${subPct}%` }} />
                        </div>
                      </div>

                      {/* Grading Bar */}
                      <div>
                        <div className="flex justify-between items-end mb-1">
                          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Graded</span>
                          <span className="text-sm font-black text-gray-900">{assignment.grading.graded} <span className="text-xs text-gray-400 font-bold">/ {assignment.submissions.submitted}</span></span>
                        </div>
                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-1000 ${gradPct === 100 ? 'bg-green-500' : 'bg-brand-dark1'}`} style={{ width: `${gradPct}%` }} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-4 text-center border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/50 mt-auto">
                      <p className="text-xs font-bold text-gray-400">Assignment is not yet published.</p>
                    </div>
                  )}

                  {/* Context Aware Actions */}
                  {getCardActions(assignment)}

                </motion.div>
               );
            })}
          </div>

        </div>
      </div>

      {/* ── 4. ASSIGNMENT DETAIL DRAWER ────────────────────────────────── */}
      <AnimatePresence>
        {selectedAssignment && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 bottom-0 w-96 xl:w-[450px] bg-white border-l border-gray-200 shadow-2xl z-30 flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
               <div>
                  <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-700 text-[10px] font-black uppercase tracking-widest">{selectedAssignment.course}</span>
                  <h2 className="text-xl font-black text-gray-900 mt-2 leading-tight pr-4">{selectedAssignment.title}</h2>
                  <div className="flex items-center gap-2 mt-2">
                     {getStatusBadge(selectedAssignment.status)}
                     <span className="text-xs font-bold text-gray-500 flex items-center gap-1"><Calendar size={12}/> Due {selectedAssignment.dueDate}</span>
                  </div>
               </div>
               <button 
                 onClick={() => setSelectedAssignment(null)}
                 className="p-2 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600 transition-colors bg-white shadow-sm border border-gray-100 shrink-0"
               >
                 <X size={18} />
               </button>
            </div>

            {/* Drawer Content Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
              
              {/* Overview & Instructions */}
              <div>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Instructions Overview</h3>
                <p className="text-sm font-medium text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                  {selectedAssignment.description}
                </p>
              </div>

              {selectedAssignment.status !== 'Draft' && (
                <>
                  {/* Submission Summary Grid */}
                  <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Inbox size={14}/> Submission Context</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-white border border-gray-200 rounded-xl text-center shadow-sm">
                        <p className="text-3xl font-black text-gray-900">{selectedAssignment.submissions.submitted}</p>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mt-1">Submitted</p>
                      </div>
                      <div className="p-3 bg-white border border-gray-200 rounded-xl text-center shadow-sm">
                        <p className="text-3xl font-black text-red-600">{selectedAssignment.submissions.missing}</p>
                        <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider mt-1">Missing</p>
                      </div>
                      <div className="col-span-2 p-3 bg-white border border-gray-200 rounded-xl flex justify-between items-center shadow-sm">
                         <div>
                            <p className="text-lg font-black text-orange-600">{selectedAssignment.submissions.late}</p>
                            <p className="text-[10px] font-bold text-orange-500 uppercase tracking-wider">Late Submissions</p>
                         </div>
                         <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500"><Clock size={16} /></div>
                      </div>
                    </div>
                  </div>

                  {/* Grading Snapshot */}
                  <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2"><CheckSquare size={14}/> Grading Snapshot</h3>
                    <div className="bg-brand-dark1/5 rounded-2xl border border-brand-dark1/10 p-4 flex gap-4 text-brand-dark1">
                       <div className="flex-1 text-center">
                         <p className="text-3xl font-black leading-none">{selectedAssignment.grading.graded}</p>
                         <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mt-1">Graded</p>
                       </div>
                       <div className="w-px bg-brand-dark1/10" />
                       <div className="flex-1 text-center font-bold">
                         <p className="text-3xl font-black leading-none text-red-600">{selectedAssignment.grading.pending}</p>
                         <p className="text-[10px] font-black uppercase tracking-widest text-red-500 mt-1">Pending Grader</p>
                       </div>
                       <div className="w-px bg-brand-dark1/10" />
                       <div className="flex-1 text-center">
                         <p className="text-3xl font-black leading-none">{selectedAssignment.grading.avgScore || '--'}</p>
                         <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mt-1">Avg Score</p>
                       </div>
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Quick Actions Footer (Sticky) */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 flex gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
               {selectedAssignment.grading.pending > 0 ? (
                 <button className="flex-1 flex justify-center items-center gap-2 py-3 bg-brand-dark1 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-dark2 transition-colors shadow-md">
                   <CheckSquare size={16} /> Grade Submissions
                 </button>
               ) : (
                 <button className="flex-1 flex justify-center items-center gap-2 py-3 bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors border border-gray-200">
                   <Edit2 size={16} /> Edit Details
                 </button>
               )}
               <button className="flex items-center gap-2 px-4 py-3 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 font-bold uppercase tracking-wider text-xs rounded-xl transition-colors shadow-sm" title="Duplicate Assignment">
                 <Copy size={16} />
               </button>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default TeacherAssignments;
