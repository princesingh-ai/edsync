import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Calendar, Briefcase, UserCheck, Plus, Clock, 
  CheckCircle2, XCircle, Search, UploadCloud, AlertCircle,
  FileBadge, GraduationCap, CreditCard, AlertTriangle, File as FileIcon, X
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useDropzone } from 'react-dropzone';

// --- Types ---

type RequestCategory = 'academic' | 'administrative' | 'personal' | 'grievance';

type RequestType = 
  | 'bonafide' | 'transcript' | 'id_card' | 'assignment_extension' 
  | 'exam_reval' | 'course_change' | 'timetable_conflict' | 'event_permission'
  | 'medical_leave' | 'fee_extension' | 'migration' | 'leaving_cert' | 'recommendation'
  | 'lab_access' | 'hostel_leave' | 'project_approval' | 'grievance';

interface Request {
  id: string;
  category: RequestCategory;
  type: RequestType;
  title: string;
  status: 'pending' | 'approved' | 'rejected' | 'in_progress';
  date: string; // ISO
  responseDate?: string; // ISO
  recipient: string;
  description?: string;
  attachments?: string[];
  feedback?: string;
  dateRequired?: string; // ISO
}

// --- Mock Data ---

const initialRequests: Request[] = [
  { 
    id: '1', 
    category: 'personal',
    type: 'medical_leave', 
    title: 'Medical Leave - 3 Days', 
    status: 'approved', 
    date: '2025-02-20T10:00:00', 
    responseDate: '2025-02-21T14:30:00',
    recipient: 'Class Teacher',
    description: 'Suffering from viral fever. Medical certificate attached.',
    attachments: ['medical_cert.pdf']
  },
  { 
    id: '2', 
    category: 'academic',
    type: 'event_permission', 
    title: 'Robotics Club Hackathon', 
    status: 'pending', 
    date: '2025-03-05T09:15:00', 
    recipient: 'Physics HOD',
    description: 'Requesting permission to miss classes for Inter-college Hackathon.'
  },
  { 
    id: '3', 
    category: 'administrative',
    type: 'bonafide', 
    title: 'Bonafide for Education Loan', 
    status: 'rejected', 
    date: '2025-01-10T11:00:00', 
    responseDate: '2025-01-12T10:00:00',
    recipient: 'Admin Office',
    feedback: 'Incorrect student ID mentioned in application.'
  },
  {
    id: '4',
    category: 'academic',
    type: 'assignment_extension',
    title: 'Extension for CS Project',
    status: 'in_progress',
    date: '2025-03-07T16:00:00',
    recipient: 'Prof. Grace Hopper',
    description: 'Need 2 extra days due to system crash.'
  }
];

const requestTypes: { value: RequestType; label: string; category: RequestCategory }[] = [
  { value: 'bonafide', label: 'Bonafide Certificate', category: 'administrative' },
  { value: 'transcript', label: 'Transcript Request', category: 'academic' },
  { value: 'id_card', label: 'ID Card Replacement', category: 'administrative' },
  { value: 'assignment_extension', label: 'Assignment Extension', category: 'academic' },
  { value: 'exam_reval', label: 'Exam Re-evaluation', category: 'academic' },
  { value: 'course_change', label: 'Add/Drop Subject', category: 'academic' },
  { value: 'timetable_conflict', label: 'Timetable Conflict', category: 'academic' },
  { value: 'event_permission', label: 'Event Participation', category: 'academic' },
  { value: 'medical_leave', label: 'Medical Leave', category: 'personal' },
  { value: 'fee_extension', label: 'Fee Payment Extension', category: 'administrative' },
  { value: 'migration', label: 'Migration Certificate', category: 'administrative' },
  { value: 'leaving_cert', label: 'Leaving Certificate', category: 'administrative' },
  { value: 'recommendation', label: 'Recommendation Letter', category: 'academic' },
  { value: 'lab_access', label: 'Lab Access', category: 'academic' },
  { value: 'hostel_leave', label: 'Hostel Leave', category: 'personal' },
  { value: 'project_approval', label: 'Project Topic Approval', category: 'academic' },
  { value: 'grievance', label: 'Grievance / Complaint', category: 'grievance' },
];

const StudentRequests: React.FC = () => {
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | RequestCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form State
  const [newRequestType, setNewRequestType] = useState<RequestType>('bonafide');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [recipient, setRecipient] = useState('Class Teacher');
  const [dateRequired, setDateRequired] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  // File Upload Logic
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setUploadedFiles(prev => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  // --- Helpers ---

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-50 border-green-200';
      case 'rejected': return 'text-red-600 bg-red-50 border-red-200';
      case 'in_progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-orange-600 bg-orange-50 border-orange-200';
    }
  };

  const getIcon = (type: RequestType) => {
    if (['bonafide', 'transcript', 'migration', 'leaving_cert'].includes(type)) return <FileBadge size={20} />;
    if (['assignment_extension', 'exam_reval', 'project_approval'].includes(type)) return <FileText size={20} />;
    if (['medical_leave', 'hostel_leave'].includes(type)) return <Calendar size={20} />;
    if (['fee_extension'].includes(type)) return <CreditCard size={20} />;
    if (['grievance'].includes(type)) return <AlertTriangle size={20} />;
    if (['recommendation', 'lab_access', 'event_permission'].includes(type)) return <GraduationCap size={20} />;
    return <Briefcase size={20} />;
  };

  const filteredRequests = requests.filter(req => {
    const matchesTab = activeTab === 'all' || req.category === activeTab;
    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleSubmit = () => {
    const category = requestTypes.find(t => t.value === newRequestType)?.category || 'administrative';
    const newRequest: Request = {
      id: Date.now().toString(),
      category,
      type: newRequestType,
      title,
      description,
      recipient,
      status: 'pending',
      date: new Date().toISOString(),
      dateRequired: dateRequired || undefined,
      attachments: uploadedFiles.map(f => f.name)
    };
    
    setRequests([newRequest, ...requests]);
    setShowNewRequestModal(false);
    // Reset form
    setTitle('');
    setDescription('');
    setRecipient('Class Teacher');
    setDateRequired('');
    setUploadedFiles([]);
    setNewRequestType('bonafide');
  };

  return (
    <div className="space-y-6 pb-10">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Requests</h1>
           <p className="text-sm text-gray-500">Manage your applications and approvals.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
           <div className="relative flex-1 md:w-64">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                 type="text" 
                 placeholder="Search requests..." 
                 className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark2/20 text-sm"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
           <button 
              onClick={() => setShowNewRequestModal(true)}
              className="bg-brand-dark2 text-white px-4 py-2 rounded-xl flex items-center space-x-2 hover:bg-brand-dark1 transition-colors shadow-md active:scale-95"
           >
              <Plus size={18} />
              <span className="font-medium text-sm">New Request</span>
           </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
         {['all', 'academic', 'administrative', 'personal', 'grievance'].map((tab) => (
            <button
               key={tab}
               onClick={() => setActiveTab(tab as RequestCategory | 'all')}
               className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab 
                     ? 'bg-brand-dark2 text-white' 
                     : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
               }`}
            >
               {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
         ))}
      </div>

      {/* Requests List */}
      <div className="grid gap-4">
        {filteredRequests.map((req) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 hover:shadow-md transition-shadow"
          >
            {/* Icon & Main Info */}
            <div className="flex items-start gap-4 flex-1">
               <div className={`p-3 rounded-xl mt-1 flex-shrink-0 ${
                  req.category === 'academic' ? 'bg-blue-100 text-blue-600' :
                  req.category === 'personal' ? 'bg-purple-100 text-purple-600' :
                  req.category === 'grievance' ? 'bg-red-100 text-red-600' :
                  'bg-orange-100 text-orange-600'
               }`}>
                  {getIcon(req.type)}
               </div>
               <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                     <h3 className="font-bold text-gray-800 text-lg">{req.title}</h3>
                     <span className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wide ${getStatusColor(req.status)}`}>
                        {req.status.replace('_', ' ')}
                     </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center text-xs text-gray-500 gap-x-4 gap-y-1 mt-2">
                     <span className="flex items-center gap-1">
                        <UserCheck size={14} /> To: {req.recipient}
                     </span>
                     <span className="flex items-center gap-1">
                        <Clock size={14} /> Submitted: {format(parseISO(req.date), 'MMM dd, yyyy')}
                     </span>
                     {req.responseDate && (
                        <span className="flex items-center gap-1 text-brand-dark2">
                           <CheckCircle2 size={14} /> Responded: {format(parseISO(req.responseDate), 'MMM dd, yyyy')}
                        </span>
                     )}
                     {req.dateRequired && (
                        <span className="flex items-center gap-1 text-red-500">
                           <Calendar size={14} /> Required by: {req.dateRequired}
                        </span>
                     )}
                  </div>

                  {req.description && (
                     <p className="text-sm text-gray-600 mt-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                        {req.description}
                     </p>
                  )}

                  {req.feedback && (
                     <div className="mt-3 flex items-start gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                        <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                        <p><strong>Admin Feedback:</strong> {req.feedback}</p>
                     </div>
                  )}
                  
                  {req.attachments && req.attachments.length > 0 && (
                     <div className="mt-3 flex gap-2 flex-wrap">
                        {req.attachments.map((file, idx) => (
                           <div key={idx} className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                              <FileIcon size={12} /> {file}
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            </div>
          </motion.div>
        ))}
        
        {filteredRequests.length === 0 && (
           <div className="text-center py-12 text-gray-400">
              <FileBadge size={48} className="mx-auto mb-3 opacity-20" />
              <p>No requests found in this category.</p>
           </div>
        )}
      </div>

      {/* New Request Modal */}
      <AnimatePresence>
         {showNewRequestModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowNewRequestModal(false)}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm"
               />
               <motion.div
                  initial={{ scale: 0.95, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 20 }}
                  className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
               >
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                     <h2 className="text-xl font-bold text-gray-800">New Request</h2>
                     <button onClick={() => setShowNewRequestModal(false)} className="text-gray-400 hover:text-gray-600">
                        <XCircle size={24} />
                     </button>
                  </div>
                  
                  <div className="p-6 overflow-y-auto space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-2">
                           <label className="block text-sm font-bold text-gray-700 mb-2">Request Type</label>
                           <select 
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark2/20 bg-white"
                              value={newRequestType}
                              onChange={(e) => setNewRequestType(e.target.value as RequestType)}
                           >
                              {requestTypes.map(type => (
                                 <option key={type.value} value={type.value}>{type.label}</option>
                              ))}
                           </select>
                        </div>

                        <div className="col-span-2">
                           <label className="block text-sm font-bold text-gray-700 mb-2">Title / Subject</label>
                           <input 
                              type="text" 
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark2/20" 
                              placeholder="e.g. Sick Leave for 2 days"
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                           />
                        </div>
                        
                        <div>
                           <label className="block text-sm font-bold text-gray-700 mb-2">Recipient</label>
                           <select 
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark2/20 bg-white"
                              value={recipient}
                              onChange={(e) => setRecipient(e.target.value)}
                           >
                              <option>Class Teacher</option>
                              <option>HOD - Computer Science</option>
                              <option>Principal</option>
                              <option>Admin Office</option>
                              <option>Exam Cell</option>
                              <option>Hostel Warden</option>
                           </select>
                        </div>

                        <div>
                           <label className="block text-sm font-bold text-gray-700 mb-2">Date Required</label>
                           <input 
                              type="date" 
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark2/20" 
                              value={dateRequired}
                              onChange={(e) => setDateRequired(e.target.value)}
                           />
                        </div>
                        
                        <div className="col-span-2">
                           <label className="block text-sm font-bold text-gray-700 mb-2">Description / Reason</label>
                           <textarea 
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-dark2/20 h-32 resize-none" 
                              placeholder="Please provide detailed reason..."
                              value={description}
                              onChange={(e) => setDescription(e.target.value)}
                           />
                        </div>

                        <div className="col-span-2">
                           <label className="block text-sm font-bold text-gray-700 mb-2">Attachments</label>
                           <div 
                              {...getRootProps()} 
                              className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors ${
                                 isDragActive ? 'border-brand-dark2 bg-brand-dark2/5' : 'border-gray-300'
                              }`}
                           >
                              <input {...getInputProps()} />
                              <UploadCloud size={32} className="mb-2" />
                              <p className="text-sm">
                                 {isDragActive ? 'Drop files here' : 'Drag & drop files here, or click to select'}
                              </p>
                              <p className="text-xs text-gray-400">(PDF, JPG, PNG)</p>
                           </div>

                           {/* File Preview */}
                           {uploadedFiles.length > 0 && (
                              <div className="mt-3 space-y-2">
                                 {uploadedFiles.map((file, idx) => (
                                    <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded-lg border border-gray-100">
                                       <div className="flex items-center gap-2 overflow-hidden">
                                          <FileIcon size={16} className="text-gray-400 flex-shrink-0" />
                                          <span className="text-sm text-gray-600 truncate">{file.name}</span>
                                       </div>
                                       <button 
                                          onClick={() => removeFile(idx)}
                                          className="text-gray-400 hover:text-red-500 p-1"
                                       >
                                          <X size={16} />
                                       </button>
                                    </div>
                                 ))}
                              </div>
                           )}
                        </div>
                     </div>
                  </div>
                  
                  <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                     <button onClick={() => setShowNewRequestModal(false)} className="px-6 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
                     <button 
                        onClick={handleSubmit}
                        disabled={!title || !description}
                        className={`px-6 py-2 bg-brand-dark2 text-white font-medium rounded-xl shadow-lg transition-all ${
                           !title || !description ? 'opacity-50 cursor-not-allowed' : 'hover:bg-brand-dark1 hover:shadow-xl active:scale-95'
                        }`}
                     >
                        Submit Request
                     </button>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
};

export default StudentRequests;
