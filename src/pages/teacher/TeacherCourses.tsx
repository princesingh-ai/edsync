import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Filter, Users, BookOpen, 
  FileText, CheckCircle, AlertCircle, 
  ArrowUpRight, ArrowDownRight, Minus,
  ChevronRight, ListTodo, MessageSquare, PlayCircle
} from 'lucide-react';
import { useData } from '../../context/DataContext';

const TeacherCourses: React.FC = () => {
  const { state } = useData();
  const [filterActive, setFilterActive] = useState('active'); // active | archived
  const [sortOption, setSortOption] = useState('attention'); // attention | semester | workload | students

  // High-efficiency mock data
  const courses = [
    { 
      id: 1, title: "Advanced Algorithms", code: "CS-401", semester: "Fall 2025", 
      students: 45, modules: 12, assignments: 12,
      pendingGrading: 15, unreadMessages: 0, missingSubmissions: 2,
      health: 'action_needed', 
      insights: { scoreRow: 'Avg Score', scoreVal: '84', scoreTrend: 'up', attendanceRow: 'Attendance', attendanceVal: '92%', attendanceTrend: 'flat' },
      colorLine: "bg-red-400"
    },
    { 
      id: 2, title: "Database Systems", code: "CS-302", semester: "Fall 2025", 
      students: 38, modules: 10, assignments: 10,
      pendingGrading: 0, unreadMessages: 5, missingSubmissions: 0,
      health: 'warning',
      insights: { scoreRow: 'Avg Score', scoreVal: '68', scoreTrend: 'down', attendanceRow: 'Attendance', attendanceVal: '78%', attendanceTrend: 'down' },
      colorLine: "bg-yellow-400"
    },
    { 
      id: 3, title: "Software Engineering", code: "SE-201", semester: "Spring 2026", 
      students: 52, modules: 15, assignments: 15,
      pendingGrading: 0, unreadMessages: 0, missingSubmissions: 0,
      health: 'good',
      insights: { scoreRow: 'Avg Score', scoreVal: '76', scoreTrend: 'up', attendanceRow: 'Attendance', attendanceVal: '88%', attendanceTrend: 'up' },
      colorLine: "bg-green-400"
    },
    { 
      id: 4, title: "Web Development", code: "WD-101", semester: "Spring 2026", 
      students: 60, modules: 8, assignments: 8,
      pendingGrading: 45, unreadMessages: 12, missingSubmissions: 5,
      health: 'action_needed',
      insights: { scoreRow: 'Avg Score', scoreVal: '72', scoreTrend: 'flat', attendanceRow: 'Activity', attendanceVal: 'High', attendanceTrend: 'up' },
      colorLine: "bg-red-400"
    },
    { 
      id: 5, title: "Machine Learning", code: "CS-505", semester: "Fall 2025", 
      students: 32, modules: 14, assignments: 14,
      pendingGrading: 0, unreadMessages: 0, missingSubmissions: 0,
      health: 'good',
      insights: { scoreRow: 'Avg Score', scoreVal: '88', scoreTrend: 'up', attendanceRow: 'Attendance', attendanceVal: '95%', attendanceTrend: 'flat' },
      colorLine: "bg-green-400"
    },
    { 
      id: 6, title: "Data Structures", code: "CS-201", semester: "Fall 2025", 
      students: 48, modules: 10, assignments: 10,
      pendingGrading: 0, unreadMessages: 0, missingSubmissions: 0,
      health: 'archived',
      insights: { scoreRow: 'Final Score', scoreVal: '82', scoreTrend: 'flat', attendanceRow: 'Completion', attendanceVal: '100%', attendanceTrend: 'flat' },
      colorLine: "bg-gray-300"
    },
  ];

  const filteredCourses = courses.filter(c => filterActive === 'archived' ? c.health === 'archived' : c.health !== 'archived');
  
  if (sortOption === 'students') {
    filteredCourses.sort((a, b) => b.students - a.students);
  } else if (sortOption === 'workload') {
    filteredCourses.sort((a, b) => b.pendingGrading - a.pendingGrading);
  } else if (sortOption === 'attention') {
    const healthWeight: Record<string, number> = { 'action_needed': 3, 'warning': 2, 'good': 1, 'archived': 0 };
    filteredCourses.sort((a, b) => healthWeight[b.health] - healthWeight[a.health]);
  } else {
    // semester sort
    filteredCourses.sort((a, b) => a.semester.localeCompare(b.semester));
  }

  // Action status styling & Smart Buttons
  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'action_needed': return <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-red-600 bg-red-50/80 px-1.5 py-0.5 rounded border border-red-100"><span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Needs Attention</span>;
      case 'warning': return <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-yellow-600 bg-yellow-50/80 px-1.5 py-0.5 rounded border border-yellow-100"><span className="w-1.5 h-1.5 rounded-full bg-yellow-500" /> Verify</span>;
      case 'good': return <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-50/80 px-1.5 py-0.5 rounded border border-green-100"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> On Track</span>;
      default: return <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-50/80 px-1.5 py-0.5 rounded border border-gray-200"><span className="w-1.5 h-1.5 rounded-full bg-gray-400" /> Archived</span>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <ArrowUpRight size={12} className="text-green-500 ml-0.5" />;
      case 'down': return <ArrowDownRight size={12} className="text-red-500 ml-0.5" />;
      default: return null;
    }
  };

  const getContextActions = (course: typeof courses[0]) => {
    if (course.health === 'archived') {
       return (
         <button className="w-full flex justify-center items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold transition-all">
           View Archive Records <ChevronRight size={14} />
         </button>
       )
    }

    if (course.pendingGrading > 0) {
      return (
        <div className="flex gap-2 w-full">
          <button className="flex-[2] flex justify-center items-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 border border-red-100 text-red-700 rounded-lg text-xs font-bold transition-all group-hover:shadow-sm">
            <ListTodo size={14} /> Grade {course.pendingGrading} Items
          </button>
          <button className="flex-1 flex justify-center items-center px-3 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold transition-all">
            Open
          </button>
        </div>
      );
    }
    
    if (course.unreadMessages > 0) {
       return (
        <div className="flex gap-2 w-full">
          <button className="flex-[2] flex justify-center items-center gap-2 px-3 py-2 bg-yellow-50 hover:bg-yellow-100 border border-yellow-100 text-yellow-700 rounded-lg text-xs font-bold transition-all group-hover:shadow-sm">
            <MessageSquare size={14} /> {course.unreadMessages} Questions
          </button>
          <button className="flex-1 flex justify-center items-center px-3 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold transition-all">
            Open
          </button>
        </div>
      );
    }

    // Default "Good" state
    return (
      <div className="flex gap-2 w-full">
        <button className="flex-[2] flex justify-center items-center gap-2 px-3 py-2 bg-brand-dark1/5 hover:bg-brand-dark1 hover:text-white border border-transparent text-brand-dark1 rounded-lg text-xs font-bold transition-all group-hover:shadow-sm">
          <PlayCircle size={14} /> Open Course
        </button>
        <button className="flex-1 flex justify-center items-center px-3 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold transition-all">
          Students
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto pb-10 font-sans">
      
      {/* ── 1. SAAS TOOLBAR ─────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200 sticky top-4 z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold text-gray-900">
            Course Management
          </h1>
          <div className="h-6 w-px bg-gray-200 hidden md:block"></div>
          {/* Status Toggles */}
          <div className="flex bg-gray-50 p-0.5 rounded-lg border border-gray-200/60">
             <button 
                onClick={() => setFilterActive('active')}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filterActive === 'active' ? 'bg-white shadow-sm text-gray-900 border border-gray-200/50' : 'text-gray-500 hover:text-gray-700'}`}
             >Active</button>
             <button 
                onClick={() => setFilterActive('archived')}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${filterActive === 'archived' ? 'bg-white shadow-sm text-gray-900 border border-gray-200/50' : 'text-gray-500 hover:text-gray-700'}`}
             >Archived</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search */}
          <div className="relative w-full md:w-56 group">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
            <input 
              type="text" placeholder="Search courses..." 
              className="w-full pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all shadow-sm"
            />
          </div>

          {/* Sort Dropdown */}
           <div className="relative flex-1 md:flex-none">
            <select 
              value={sortOption} onChange={(e) => setSortOption(e.target.value)}
              className="appearance-none w-full pl-3 pr-7 py-1.5 bg-white border border-gray-200 rounded-lg font-bold text-gray-600 text-xs focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all cursor-pointer shadow-sm hover:bg-gray-50"
            >
              <option value="attention">Sort by Needs Attention</option>
              <option value="workload">Sort by Workload</option>
              <option value="students">Sort by Students</option>
              <option value="semester">Sort by Semester</option>
            </select>
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[10px]">▼</span>
          </div>
        </div>
      </div>

      {/* ── 2. HIGH-EFFICIENCY COURSE GRID ─────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredCourses.map((course, idx) => {
          return (
            <motion.div
              key={course.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:border-brand-dark1/30 hover:shadow-md transition-all group"
            >
              {/* Ultra-subtle Accent Line (2px) */}
              <div className={`h-0.5 w-full ${course.colorLine} opacity-80`} />
              
              <div className="p-4 flex flex-col h-full gap-3">
                
                {/* 1. Header & Status */}
                <div>
                   <div className="flex justify-between items-start mb-1.5">
                     <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">{course.code} <span className="text-gray-300 mx-1">•</span> {course.semester}</span>
                   </div>
                   <div className="flex justify-between items-start gap-2">
                     <h3 className="text-sm font-bold text-gray-900 leading-tight group-hover:text-brand-dark1 transition-colors line-clamp-2">{course.title}</h3>
                     <div className="shrink-0 pt-0.5">
                       {getHealthBadge(course.health)}
                     </div>
                   </div>
                </div>
                
                {/* 2. Compact Stats Row */}
                <div className="flex items-center gap-3 text-xs font-medium text-gray-500 py-2 border-y border-gray-50">
                  <span className="flex items-center gap-1" title="Students"><Users size={12} className="text-gray-400" /> {course.students}</span>
                  <span className="flex items-center gap-1" title="Modules"><BookOpen size={12} className="text-gray-400" /> {course.modules}</span>
                  <span className="flex items-center gap-1" title="Assignments"><FileText size={12} className="text-gray-400" /> {course.assignments}</span>
                </div>
                
                {/* 3. Micro Insights Row */}
                <div className="flex justify-between items-center text-[11px] font-semibold text-gray-600 px-1">
                   <span className="flex items-center">
                      <span className="text-gray-400 mr-1">•</span>
                      {course.insights.scoreRow}: <span className="ml-1 text-gray-900">{course.insights.scoreVal}</span> {getTrendIcon(course.insights.scoreTrend)}
                   </span>
                   <span className="flex items-center">
                      <span className="text-gray-400 mr-1">•</span>
                      {course.insights.attendanceRow}: <span className="ml-1 text-gray-900">{course.insights.attendanceVal}</span> {getTrendIcon(course.insights.attendanceTrend)}
                   </span>
                </div>

                {/* 4. Context-Aware Action Buttons */}
                <div className="mt-auto pt-2">
                   {getContextActions(course)}
                </div>

              </div>
            </motion.div>
          );
        })}

        {filteredCourses.length === 0 && (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-gray-200 rounded-xl">
             <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-2 text-gray-400">
               <BookOpen size={16} />
             </div>
             <h3 className="text-sm font-bold text-gray-900 mb-1">No courses found</h3>
             <p className="text-xs text-gray-500">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default TeacherCourses;
