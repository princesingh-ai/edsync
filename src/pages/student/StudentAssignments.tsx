import React, { useState, useCallback, useMemo } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { format, differenceInDays, parseISO } from 'date-fns';
import {
  UploadCloud, File, X, CheckCircle, Clock, Search,
  Calendar, AlertTriangle, Download, Link as LinkIcon,
  FileText, Award, ChevronRight, User, Filter,
  AlertCircle, Star, RefreshCw, Eye
} from 'lucide-react';
import toast from 'react-hot-toast';

// ─── Types ─────────────────────────────────────────────────────────────────────
type AssignmentStatus = 'pending' | 'in_progress' | 'submitted' | 'late' | 'graded';

interface Assignment {
  id: number; title: string; subject: string; instructor: string;
  dueDate: string; status: AssignmentStatus; description: string;
  attachments: { name: string; size: string; type: 'pdf' | 'doc' | 'zip' }[];
  maxMarks: number; obtainedMarks?: number; feedback?: string;
  submittedAt?: string; points?: number;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const assignmentsList: Assignment[] = [
  { id: 1, title: 'Calculus Problem Set 3', subject: 'Mathematics', instructor: 'Dr. Alan Turing', dueDate: '2026-03-10T23:59:00', status: 'pending', description: 'Complete problems 1–10 from Chapter 4. Show all steps for full credit. Partial credit available for work shown.', attachments: [{ name: 'Problem_Set_3.pdf', size: '1.2 MB', type: 'pdf' }], maxMarks: 50, points: 50 },
  { id: 2, title: 'Lab Report: Kinematics', subject: 'Physics', instructor: 'Prof. Marie Curie', dueDate: '2026-03-09T17:00:00', status: 'in_progress', description: 'Submit your lab report based on the Kinematics experiment conducted on Monday. Include all graphs and data tables.', attachments: [{ name: 'Lab_Template.docx', size: '0.5 MB', type: 'doc' }], maxMarks: 100, points: 100 },
  { id: 3, title: 'Essay: Modern History', subject: 'History', instructor: 'Dr. Winston Churchill', dueDate: '2026-03-05T12:00:00', status: 'late', description: 'Write a 1500-word essay on the impact of the Industrial Revolution on global economies and social structures.', attachments: [], maxMarks: 100, points: 100 },
  { id: 4, title: 'Chemistry Fundamentals', subject: 'Chemistry', instructor: 'Dr. Rosalind Franklin', dueDate: '2026-03-01T09:00:00', status: 'graded', description: 'Answer the questions in the attached worksheet covering Periodic Table, Bonding, and Reactions.', attachments: [{ name: 'Worksheet_1.pdf', size: '2.0 MB', type: 'pdf' }], maxMarks: 50, obtainedMarks: 45, feedback: 'Excellent work! Pay close attention to significant figures in question 5. Overall very strong understanding of the material.', submittedAt: '2026-02-28T20:30:00', points: 50 },
  { id: 5, title: 'Data Structures Project', subject: 'Computer Science', instructor: 'Prof. Grace Hopper', dueDate: '2026-03-20T23:59:00', status: 'submitted', description: 'Implement a Binary Search Tree in C++ with insert, delete, and search operations. Include time complexity analysis.', attachments: [{ name: 'Project_Specs.pdf', size: '3.5 MB', type: 'pdf' }], maxMarks: 200, submittedAt: '2026-03-18T14:45:00', points: 200 },
];

// ─── Status helpers ─────────────────────────────────────────────────────────────
const statusConfig: Record<AssignmentStatus, { label: string; bg: string; text: string; dot: string; borderL: string; icon: React.ElementType }> = {
  pending:     { label: 'Pending',     bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500', borderL: 'border-l-orange-400', icon: Clock },
  in_progress: { label: 'In Progress', bg: 'bg-blue-100',   text: 'text-blue-700',   dot: 'bg-blue-500',   borderL: 'border-l-blue-400',   icon: RefreshCw },
  submitted:   { label: 'Submitted',   bg: 'bg-green-100',  text: 'text-green-700',  dot: 'bg-green-500',  borderL: 'border-l-green-400',  icon: CheckCircle },
  late:        { label: 'Late',        bg: 'bg-red-100',    text: 'text-red-700',    dot: 'bg-red-500',    borderL: 'border-l-red-400',    icon: AlertCircle },
  graded:      { label: 'Graded',      bg: 'bg-purple-100', text: 'text-purple-700', dot: 'bg-purple-500', borderL: 'border-l-brand-dark1', icon: Star },
};

const subjectColors: Record<string, string> = {
  Mathematics: 'bg-blue-100 text-blue-700',
  Physics: 'bg-green-100 text-green-700',
  History: 'bg-yellow-100 text-yellow-700',
  Chemistry: 'bg-red-100 text-red-700',
  'Computer Science': 'bg-purple-100 text-purple-700',
};

function getDaysBadge(dateStr: string, status: AssignmentStatus) {
  if (status === 'submitted' || status === 'graded') return null;
  const days = differenceInDays(parseISO(dateStr), new Date());
  if (days < 0) return { text: 'Overdue', cls: 'bg-red-100 text-red-700' };
  if (days === 0) return { text: 'Due Today', cls: 'bg-red-100 text-red-700' };
  if (days === 1) return { text: 'Due Tomorrow', cls: 'bg-orange-100 text-orange-700' };
  if (days <= 3) return { text: `${days}d left`, cls: 'bg-orange-100 text-orange-700' };
  return { text: `${days}d left`, cls: 'bg-gray-100 text-gray-600' };
}

// ─── Component ─────────────────────────────────────────────────────────────────
const StudentAssignments: React.FC = () => {
  const [selected, setSelected] = useState<Assignment | null>(assignmentsList[0]);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<AssignmentStatus | 'all'>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [submissionText, setSubmissionText] = useState('');
  const [submissionLink, setSubmissionLink] = useState('');
  const [activeSection, setActiveSection] = useState<'overview' | 'submit' | 'feedback'>('overview');

  const subjects = useMemo(() => Array.from(new Set(assignmentsList.map(a => a.subject))), []);

  const filtered = useMemo(() => {
    return assignmentsList
      .filter(a => {
        const q = searchQuery.toLowerCase();
        const matchSearch = a.title.toLowerCase().includes(q) || a.subject.toLowerCase().includes(q);
        const matchStatus = statusFilter === 'all' || a.status === statusFilter;
        const matchSubject = subjectFilter === 'all' || a.subject === subjectFilter;
        return matchSearch && matchStatus && matchSubject;
      })
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }, [searchQuery, statusFilter, subjectFilter]);

  const stats = useMemo(() => {
    const total = assignmentsList.length;
    const submitted = assignmentsList.filter(a => a.status === 'submitted' || a.status === 'graded').length;
    const pending = assignmentsList.filter(a => a.status === 'pending' || a.status === 'in_progress').length;
    const late = assignmentsList.filter(a => a.status === 'late').length;
    return { total, submitted, pending, late, pct: Math.round((submitted / total) * 100) };
  }, []);

  const onDrop = useCallback((files: File[]) => setUploadedFiles(p => [...p, ...files]), []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const handleSubmit = () => {
    if (!selected) return;
    setIsSubmitting(true);
    
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: 'Submitting assignment...',
        success: 'Assignment submitted successfully!',
        error: 'Failed to submit.'
      }
    ).then(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        selected.status = 'submitted'; 
        selected.submittedAt = new Date().toISOString();
        setUploadedFiles([]); 
        setSubmissionText(''); 
        setSubmissionLink('');
        // force a re-render 
        setSelected({ ...selected });
      }, 2000);
    });
  };

  const selectAssignment = (a: Assignment) => {
    setSelected(a);
    setSubmitSuccess(false);
    setUploadedFiles([]);
    setActiveSection(a.status === 'graded' ? 'feedback' : a.status === 'submitted' ? 'overview' : 'overview');
  };

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-90px)]">

      {/* ── HEADER + FILTERS BAR ─────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="shrink-0">
          <h1 className="text-base font-bold text-gray-800">Assignments</h1>
          <p className="text-xs text-gray-400">Track tasks, deadlines & submissions</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-1 sm:justify-end">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text" placeholder="Search assignments..."
              className="pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 w-48"
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          {/* Status filter */}
          <select
            className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none"
            value={statusFilter} onChange={e => setStatusFilter(e.target.value as AssignmentStatus | 'all')}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="submitted">Submitted</option>
            <option value="late">Late</option>
            <option value="graded">Graded</option>
          </select>
          {/* Subject filter */}
          <select
            className="px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none"
            value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)}
          >
            <option value="all">All Subjects</option>
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* ── MAIN SPLIT ───────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 overflow-hidden min-h-0">

        {/* ── LEFT: Stats + List ── */}
        <div className="w-full lg:w-80 xl:w-96 flex flex-col gap-3 min-h-0 shrink-0">

          {/* Progress summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Progress</p>
              <span className="text-xs font-bold text-brand-dark1">{stats.pct}% done</span>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-gradient-to-r from-brand-dark1 to-brand-dark2 rounded-full transition-all duration-700" style={{ width: `${stats.pct}%` }} />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: 'Total', val: stats.total, color: 'text-gray-800' },
                { label: 'Done', val: stats.submitted, color: 'text-green-600' },
                { label: 'Pending', val: stats.pending, color: 'text-orange-600' },
                { label: 'Late', val: stats.late, color: 'text-red-600' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className={`text-lg font-bold ${s.color}`}>{s.val}</p>
                  <p className="text-[10px] text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Assignment list */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-0.5 custom-scrollbar min-h-0">
            {filtered.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">No assignments found</div>
            )}
            {filtered.map(a => {
              const sc = statusConfig[a.status];
              const badge = getDaysBadge(a.dueDate, a.status);
              const isActive = selected?.id === a.id;
              const StatusIcon = sc.icon;
              return (
                <motion.div
                  key={a.id}
                  onClick={() => selectAssignment(a)}
                  whileHover={{ x: 2 }}
                  className={`cursor-pointer border-l-2 border border-gray-100 bg-white rounded-xl p-3.5 transition-all duration-150 hover:shadow-md group
                    ${isActive ? `ring-2 ring-brand-dark1/30 border-brand-dark1/40 ${sc.borderL}` : `hover:border-brand-dark1/20 ${sc.borderL}`}
                  `}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${subjectColors[a.subject] ?? 'bg-gray-100 text-gray-600'}`}>
                      {a.subject}
                    </span>
                    <span className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${sc.bg} ${sc.text}`}>
                      <StatusIcon size={9} /> {sc.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 leading-tight mb-1.5 line-clamp-1 group-hover:text-brand-dark1 transition-colors">
                    {a.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Calendar size={11} />
                      <span>{format(parseISO(a.dueDate), 'MMM dd, h:mm a')}</span>
                    </div>
                    {badge && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${badge.cls}`}>{badge.text}</span>
                    )}
                  </div>
                  {a.status === 'graded' && a.obtainedMarks !== undefined && (
                    <div className="mt-2 pt-2 border-t border-gray-50 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-dark1 rounded-full" style={{ width: `${(a.obtainedMarks / a.maxMarks) * 100}%` }} />
                      </div>
                      <span className="text-[10px] font-bold text-brand-dark1">{a.obtainedMarks}/{a.maxMarks}</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT: Detail panel ── */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col relative min-h-0">
          <AnimatePresence mode="wait">
            {!selected ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
                  <FileText size={36} className="opacity-20" />
                </div>
                <h3 className="text-base font-bold text-gray-500 mb-1">No Assignment Selected</h3>
                <p className="text-sm text-center max-w-xs">Select an assignment from the list to view details and submit.</p>
              </motion.div>
            ) : (
              <motion.div key={`detail-${selected.id}`}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col min-h-0"
              >
                {/* Detail Header */}
                <div className="px-5 pt-5 pb-0 border-b border-gray-100 shrink-0">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${subjectColors[selected.subject] ?? 'bg-gray-100 text-gray-600'}`}>
                          {selected.subject}
                        </span>
                        <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${statusConfig[selected.status].bg} ${statusConfig[selected.status].text}`}>
                          {React.createElement(statusConfig[selected.status].icon, { size: 10 })} {statusConfig[selected.status].label}
                        </span>
                        {getDaysBadge(selected.dueDate, selected.status) && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getDaysBadge(selected.dueDate, selected.status)!.cls}`}>
                            {getDaysBadge(selected.dueDate, selected.status)!.text}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-gray-900 leading-tight">{selected.title}</h2>
                      <p className="text-xs text-gray-400 mt-1 flex items-center gap-1.5">
                        <User size={11} /> {selected.instructor}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Due</p>
                      <p className="text-sm font-bold text-gray-800">{format(parseISO(selected.dueDate), 'MMM dd, yyyy')}</p>
                      <p className="text-xs text-gray-400">{format(parseISO(selected.dueDate), 'h:mm a')}</p>
                    </div>
                  </div>

                  {/* Section tabs */}
                  <div className="flex gap-1 -mb-px">
                    {([
                      { id: 'overview', label: 'Overview' },
                      ...(selected.status !== 'submitted' && selected.status !== 'graded' ? [{ id: 'submit', label: 'Submit Work' }] : []),
                      ...(selected.status === 'graded' ? [{ id: 'feedback', label: 'Feedback' }] : []),
                    ] as { id: typeof activeSection; label: string }[]).map(tab => (
                      <button key={tab.id} onClick={() => setActiveSection(tab.id)}
                        className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all duration-150 ${
                          activeSection === tab.id
                            ? 'text-brand-dark1 border-brand-dark1'
                            : 'text-gray-400 border-transparent hover:text-gray-700'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Detail content */}
                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 custom-scrollbar">

                  {/* ── OVERVIEW TAB ── */}
                  {activeSection === 'overview' && (
                    <>
                      {/* Meta row */}
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: 'Max Marks', val: `${selected.maxMarks} pts` },
                          { label: 'Due Date', val: format(parseISO(selected.dueDate), 'MMM dd') },
                          { label: 'Status', val: statusConfig[selected.status].label },
                        ].map((m, i) => (
                          <div key={i} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                            <p className="text-[10px] text-gray-400 font-bold uppercase">{m.label}</p>
                            <p className="text-sm font-bold text-gray-800 mt-0.5">{m.val}</p>
                          </div>
                        ))}
                      </div>

                      {/* Instructions */}
                      <div>
                        <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                          <FileText size={14} className="text-brand-dark1" /> Instructions
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4 border border-gray-100">{selected.description}</p>
                      </div>

                      {/* Resources */}
                      {selected.attachments.length > 0 && (
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <Download size={14} className="text-brand-dark1" /> Resources
                          </h3>
                          <div className="space-y-2">
                            {selected.attachments.map((f, i) => (
                              <div key={i} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 hover:border-brand-dark1/20 transition-all group cursor-pointer">
                                <div className="flex items-center gap-3">
                                  <div className={`p-2 rounded-lg ${f.type === 'pdf' ? 'bg-red-50 text-red-500' : f.type === 'doc' ? 'bg-blue-50 text-blue-500' : 'bg-yellow-50 text-yellow-500'}`}>
                                    <FileText size={16} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-gray-800">{f.name}</p>
                                    <p className="text-xs text-gray-400">{f.type.toUpperCase()} · {f.size}</p>
                                  </div>
                                </div>
                                <Download size={15} className="text-gray-300 group-hover:text-brand-dark1 transition-colors" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Submitted confirmation strip */}
                      {(selected.status === 'submitted' || selected.status === 'graded') && selected.submittedAt && (
                        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-100 rounded-xl">
                          <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                            <CheckCircle size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-green-800">Assignment Submitted</p>
                            <p className="text-xs text-green-600">{format(parseISO(selected.submittedAt), 'MMM dd, yyyy · h:mm a')}</p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button className="flex items-center gap-1 text-xs font-bold text-green-700 hover:text-green-900 px-2 py-1.5 rounded-lg hover:bg-green-100 transition-colors">
                              <Eye size={12} /> View
                            </button>
                            <button className="flex items-center gap-1 text-xs font-bold text-green-700 hover:text-green-900 px-2 py-1.5 rounded-lg hover:bg-green-100 transition-colors">
                              <Download size={12} /> Download
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Late policy */}
                      <div className="flex items-start gap-3 p-3.5 bg-amber-50 border border-amber-100 rounded-xl">
                        <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-800 leading-relaxed">
                          <strong>Late Submission Policy:</strong> Submissions after the deadline incur a 10% penalty per day. Contact your instructor for extension requests.
                        </p>
                      </div>
                    </>
                  )}

                  {/* ── SUBMIT TAB ── */}
                  {activeSection === 'submit' && (
                    <>
                      {/* Dropzone */}
                      <div>
                        <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                          <UploadCloud size={14} className="text-brand-dark1" /> Upload Files
                        </h3>
                        <div {...getRootProps()}
                          className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                            isDragActive ? 'border-brand-dark1 bg-brand-dark1/5' : 'border-gray-200 hover:border-brand-dark1/40 hover:bg-gray-50'
                          }`}
                        >
                          <input {...getInputProps()} />
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${isDragActive ? 'bg-brand-dark1 text-white' : 'bg-gray-100 text-gray-500'}`}>
                            <UploadCloud size={20} />
                          </div>
                          <p className="text-sm font-semibold text-gray-700">{isDragActive ? 'Drop files here…' : 'Drag & drop or click to upload'}</p>
                          <p className="text-xs text-gray-400 mt-1">PDF, DOCX, ZIP — max 10 MB</p>
                        </div>

                        {uploadedFiles.length > 0 && (
                          <div className="mt-3 space-y-1.5">
                            {uploadedFiles.map(f => (
                              <div key={f.name} className="flex items-center justify-between p-2.5 bg-gray-50 border border-gray-100 rounded-xl">
                                <div className="flex items-center gap-2 text-sm text-gray-700">
                                  <File size={14} className="text-brand-dark1 shrink-0" />
                                  <span className="truncate max-w-[220px]">{f.name}</span>
                                  <span className="text-xs text-gray-400">{(f.size / 1024 / 1024).toFixed(1)} MB</span>
                                </div>
                                <button onClick={() => setUploadedFiles(p => p.filter(x => x.name !== f.name))} className="text-gray-300 hover:text-red-500 transition-colors p-1">
                                  <X size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Note + Link */}
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-bold text-gray-600 mb-1 block">Note to Instructor (optional)</label>
                          <textarea
                            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 text-sm resize-none"
                            rows={3} placeholder="Any comments or clarifications…"
                            value={submissionText} onChange={e => setSubmissionText(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-600 mb-1 block">Submission Link (optional)</label>
                          <div className="relative">
                            <LinkIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text"
                              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 text-sm"
                              placeholder="https://github.com/…"
                              value={submissionLink} onChange={e => setSubmissionLink(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Submit button */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-400">Max marks: <strong className="text-gray-700">{selected.maxMarks} pts</strong></p>
                        <button
                          onClick={handleSubmit}
                          disabled={(uploadedFiles.length === 0 && !submissionLink && !submissionText) || isSubmitting}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition-all active:scale-95 ${
                            (uploadedFiles.length === 0 && !submissionLink && !submissionText) || isSubmitting
                              ? 'bg-gray-300 cursor-not-allowed'
                              : 'bg-brand-dark1 hover:bg-brand-dark2 shadow-brand-dark1/20'
                          }`}
                        >
                          {isSubmitting ? (
                            <><RefreshCw size={14} className="animate-spin" /> Submitting…</>
                          ) : (
                            <><UploadCloud size={14} /> Submit Assignment</>
                          )}
                        </button>
                      </div>

                      {/* Late policy */}
                      {selected.status === 'late' && (
                        <div className="flex items-start gap-3 p-3.5 bg-red-50 border border-red-100 rounded-xl">
                          <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-red-800 leading-relaxed">
                            <strong>This assignment is past its deadline.</strong> Your submission will be marked as late and may be subject to grade penalties.
                          </p>
                        </div>
                      )}
                    </>
                  )}

                  {/* ── FEEDBACK TAB ── */}
                  {activeSection === 'feedback' && selected.status === 'graded' && (
                    <>
                      {/* Grade card */}
                      <div className="bg-gradient-to-br from-brand-dark1/5 to-brand-dark2/5 border border-brand-dark1/15 rounded-2xl p-5">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Score</p>
                            <div className="flex items-baseline gap-2 mt-1">
                              <span className="text-4xl font-bold text-brand-dark1">{selected.obtainedMarks}</span>
                              <span className="text-xl text-gray-400 font-semibold">/ {selected.maxMarks}</span>
                            </div>
                          </div>
                          <div className="relative w-16 h-16">
                            <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                              <circle cx="18" cy="18" r="14" fill="none" stroke="#E5E7EB" strokeWidth="3.5" />
                              <circle cx="18" cy="18" r="14" fill="none" stroke="#8F00FC"
                                strokeWidth="3.5"
                                strokeDasharray={`${((selected.obtainedMarks ?? 0) / selected.maxMarks) * 87.96} 87.96`}
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-brand-dark1">
                              {Math.round(((selected.obtainedMarks ?? 0) / selected.maxMarks) * 100)}%
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-white/60 rounded-full overflow-hidden border border-brand-dark1/10">
                          <div className="h-full bg-gradient-to-r from-brand-dark1 to-brand-dark2 rounded-full transition-all duration-700"
                            style={{ width: `${((selected.obtainedMarks ?? 0) / selected.maxMarks) * 100}%` }} />
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                          <span>0</span><span>{selected.maxMarks} pts</span>
                        </div>
                      </div>

                      {/* Instructor feedback */}
                      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-1.5 bg-brand-dark1/10 rounded-lg">
                            <Award size={14} className="text-brand-dark1" />
                          </div>
                          <p className="text-sm font-bold text-gray-800">Instructor Feedback</p>
                          <p className="text-xs text-gray-400 ml-auto">{selected.instructor}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                          <p className="text-sm text-gray-700 leading-relaxed italic">"{selected.feedback}"</p>
                        </div>
                      </div>

                      {/* Submission info */}
                      {selected.submittedAt && (
                        <div className="flex items-center gap-3 p-3.5 bg-green-50 border border-green-100 rounded-xl">
                          <CheckCircle size={16} className="text-green-600 shrink-0" />
                          <div>
                            <p className="text-xs font-bold text-green-800">Submitted on time</p>
                            <p className="text-xs text-green-600">{format(parseISO(selected.submittedAt), 'MMM dd, yyyy · h:mm a')}</p>
                          </div>
                          <div className="flex items-center gap-1.5 ml-auto shrink-0">
                            <button className="text-xs font-bold text-green-700 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-green-100 transition-colors">
                              <Download size={11} /> Download
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success overlay */}
          <AnimatePresence>
            {submitSuccess && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-sm z-50 flex items-center justify-center"
              >
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="text-center px-8 py-10"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-4 shadow-sm">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">Submitted Successfully!</h3>
                  <p className="text-sm text-gray-500">Your work has been uploaded and sent to your instructor.</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default StudentAssignments;
