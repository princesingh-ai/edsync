import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Megaphone, Plus, Calendar, Pin, MoreHorizontal, 
  MessageSquare, Eye, Download, Search, Filter, 
  Send, Clock, Paperclip, Share2, Edit3, Trash2, 
  Copy, ChevronRight, Bell, CheckCircle2, Info
} from 'lucide-react';

// --- MOCK DATA ---
const announcements = [
  {
    id: 1,
    title: "Mid-Term Exam Schedule Released",
    course: "All Courses",
    author: "Dr. James Wilson",
    time: "Today, 10:00 AM",
    content: "The schedule for the upcoming mid-term exams has been finalized. Please check the attached PDF for your specific exam dates and venues. Make sure to report any conflicts by the end of the week.",
    pinned: true,
    scheduled: false,
    edited: false,
    metrics: { views: 85, comments: 12, downloads: 32 },
    attachments: [{ name: "Midterm_Schedule.pdf", size: "1.2 MB" }]
  },
  {
    id: 2,
    title: "Guest Lecture: AI in Healthcare",
    course: "CS-401 Advanced Algorithms",
    author: "Dr. James Wilson",
    time: "Yesterday, 2:30 PM",
    content: "We are excited to host Dr. Sarah Connor from CyberDyne Systems for a guest lecture on AI applications in modern healthcare. This will be a virtual session. Link will be shared in the comments.",
    pinned: false,
    scheduled: false,
    edited: true,
    metrics: { views: 142, comments: 24, downloads: 0 },
    attachments: [{ name: "Guest_Lecture_Flyer.png", size: "850 KB" }]
  },
  {
    id: 3,
    title: "Lab 3 Submission Deadline Extended",
    course: "CS-302 Database Systems",
    author: "Dr. James Wilson",
    time: "Oct 10, 9:00 AM",
    content: "Due to the server maintenance scheduled for this weekend, the submission deadline for Lab 3 has been extended by 24 hours. Please use this time for final testing.",
    pinned: false,
    scheduled: true,
    edited: false,
    metrics: { views: 45, comments: 3, downloads: 0 },
    attachments: []
  }
];

const engagementStats = [
  { label: 'Announcements This Week', val: '5', icon: Bell, color: 'text-brand-dark1', bg: 'bg-brand-dark1/5' },
  { label: 'Avg Views per Post', val: '72', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Total Student Comments', val: '18', icon: MessageSquare, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Top Engagement Post', val: 'Exam Schedule', icon: CheckCircle2, color: 'text-orange-600', bg: 'bg-orange-50' },
];

const upcomingEvents = [
  { title: "Faculty Meeting", date: "Oct 12", color: "blue" },
  { title: "Science Fair 2024", date: "Oct 20", color: "purple" },
  { title: "Holiday: Thanksgiving", date: "Nov 24", color: "orange" },
];

const TeacherAnnouncements: React.FC = () => {
  const [courseFilter, setCourseFilter] = useState('All Courses');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col gap-8 font-sans pb-10">
      
      {/* SECTION 1: HEADER & CONTROLS */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 w-full md:w-auto">
           <div className="w-12 h-12 bg-brand-dark1 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-dark1/20">
              <Megaphone size={24} />
           </div>
           <div>
              <h1 className="text-xl font-black text-gray-900 leading-tight">Announcement Hub</h1>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Communication Control Center</p>
           </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
           <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" placeholder="Search announcements..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-brand-dark1/10 outline-none"
              />
           </div>
           
           <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl">
              <Filter size={14} className="text-gray-400" />
              <select 
                value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}
                className="bg-transparent text-xs font-black text-gray-700 outline-none cursor-pointer"
              >
                 <option>All Courses</option>
                 <option>CS-401 Advanced Algorithms</option>
                 <option>CS-302 Database Systems</option>
              </select>
           </div>

           <button className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-dark1 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-dark2 transition-all shadow-xl shadow-brand-dark1/15">
              <Plus size={18} /> Create Post
           </button>
        </div>
      </div>

      {/* SECTION 2 & 3: MAIN CONTENT AREA */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* RECENT INSIGHTS (SECTION 3 in prompt, but placing above feed for better visibility) */}
        <div className="xl:col-span-3 grid grid-cols-2 lg:grid-cols-4 gap-4">
           {engagementStats.map((stat, i) => (
             <motion.div 
               key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
               className="bg-white p-5 rounded-[2rem] border border-gray-100 flex items-center gap-4 shadow-sm hover:shadow-md transition-all"
             >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                   <stat.icon size={22} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-lg font-black text-gray-900 leading-none">{stat.val}</p>
                </div>
             </motion.div>
           ))}
        </div>

        {/* ANNOUNCEMENT FEED (SECTION 2) */}
        <div className="xl:col-span-2 space-y-6">
           <AnimatePresence>
             {announcements.map((post, idx) => (
               <motion.div
                 key={post.id}
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 className={`bg-white p-6 rounded-[2.5rem] shadow-sm border transition-all group relative ${post.pinned ? 'border-brand-dark1/20 bg-brand-dark1/5' : 'border-gray-100 hover:shadow-xl hover:translate-y-[-2px]'}`}
               >
                 {post.pinned && (
                   <div className="absolute -top-3 left-8 bg-brand-dark1 text-white text-[9px] font-black uppercase px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Pin size={10} className="fill-current" /> Pinned
                   </div>
                 )}

                 <div className="flex justify-between items-start mb-5">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center font-black text-lg text-gray-400 uppercase">
                        {post.author.charAt(0)}
                     </div>
                     <div>
                       <h3 className="text-lg font-black text-gray-900 tracking-tight flex items-center gap-2">
                         {post.title}
                         {post.scheduled && <Clock size={16} className="text-orange-500" />}
                       </h3>
                       <div className="flex flex-wrap items-center gap-2 mt-0.5">
                          <span className="text-[10px] font-black text-brand-dark1 uppercase tracking-wider bg-brand-dark1/10 px-2 py-0.5 rounded-md">{post.course}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-[10px] font-bold text-gray-400">{post.author}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-[10px] font-bold text-gray-400">{post.time}</span>
                          {post.edited && <span className="text-[10px] font-black text-gray-300 uppercase">(Edited)</span>}
                       </div>
                     </div>
                   </div>
                   <button className="p-2 text-gray-300 hover:text-brand-dark1 hover:bg-white rounded-xl transition-all">
                     <MoreHorizontal size={20} />
                   </button>
                 </div>

                 <p className="text-sm font-medium text-gray-600 leading-relaxed mb-6 pl-16 pr-4">
                    {post.content}
                 </p>

                 {/* ATTACHMENTS */}
                 {post.attachments.length > 0 && (
                   <div className="flex flex-wrap gap-3 mb-6 pl-16">
                      {post.attachments.map((file, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-dark1/30 cursor-pointer transition-all">
                           <div className="p-2 bg-white rounded-xl text-brand-dark1 shadow-sm"><Paperclip size={16} /></div>
                           <div>
                              <p className="text-xs font-black text-gray-800 leading-tight">{file.name}</p>
                              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{file.size}</p>
                           </div>
                           <Download size={14} className="text-gray-300 ml-2" />
                        </div>
                      ))}
                   </div>
                 )}

                 {/* ENGAGEMENT METRICS */}
                 <div className="flex items-center justify-between pl-16 pr-4 pt-5 border-t border-gray-50">
                    <div className="flex items-center gap-6">
                       <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-blue-500 transition-colors">
                          <Eye size={16} />
                          <span className="text-[11px] font-black">{post.metrics.views}</span>
                       </div>
                       <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-green-500 transition-colors">
                          <MessageSquare size={16} />
                          <span className="text-[11px] font-black">{post.metrics.comments}</span>
                       </div>
                       <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-orange-500 transition-colors">
                          <Download size={16} />
                          <span className="text-[11px] font-black">{post.metrics.downloads}</span>
                       </div>
                    </div>

                    <div className="flex items-center gap-2">
                       <button className="flex items-center gap-1.5 text-[10px] font-black text-brand-dark1 uppercase tracking-widest hover:underline px-3 py-1.5 hover:bg-brand-dark1/5 rounded-lg transition-all">
                          Read Full Thread <ChevronRight size={14} />
                       </button>
                    </div>
                 </div>
               </motion.div>
             ))}
           </AnimatePresence>
        </div>

        {/* SIDEBAR (SECTION 4) */}
        <div className="space-y-8">
           {/* Upcoming Events Panel */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-8">
                 <Calendar size={20} className="text-brand-dark1" />
                 <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest leading-none mt-1">Academic Events</h2>
              </div>
              
              <div className="space-y-6">
                 {upcomingEvents.map((event, i) => (
                   <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-black ${
                        event.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                        event.color === 'purple' ? 'bg-purple-50 text-purple-600' :
                        'bg-orange-50 text-orange-600'
                      }`}>
                         <span className="text-[10px] leading-none uppercase">{event.date.split(' ')[0]}</span>
                         <span className="text-base leading-none mt-0.5">{event.date.split(' ')[1]}</span>
                      </div>
                      <div className="flex-1">
                         <h4 className="text-sm font-black text-gray-900 group-hover:text-brand-dark1 transition-colors">{event.title}</h4>
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5">Faculty Admin • {event.date}, 09:00 AM</p>
                      </div>
                      <ChevronRight size={16} className="text-gray-300 self-center group-hover:translate-x-1 transition-transform" />
                   </div>
                 ))}
              </div>

              <button className="w-full mt-8 py-3 rounded-2xl border border-dashed border-gray-200 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:border-brand-dark1 hover:text-brand-dark1 transition-all">
                 View Full Calendar <Plus size={14} className="inline ml-1" />
              </button>
           </div>

           {/* Scheduled Announcements Quick Look */}
           <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-xl shadow-gray-900/10">
              <div className="absolute -bottom-6 -right-6 text-white opacity-5 rotate-12 group-hover:rotate-45 transition-transform duration-700">
                 <Bell size={120} />
              </div>
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Scheduled Hub</h4>
              <p className="text-sm font-black leading-tight mb-5">You have 2 posts ready to go live this weekend.</p>
              
              <div className="space-y-3 mb-6">
                 <div className="p-3 bg-white/10 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/80">Lab Extension...</span>
                    <Clock size={12} className="text-orange-400" />
                 </div>
                 <div className="p-3 bg-white/10 rounded-xl flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/80">Weekly Reading...</span>
                    <Clock size={12} className="text-orange-400" />
                 </div>
              </div>

              <button className="w-full py-2.5 bg-white text-gray-900 rounded-xl font-black text-[10px] uppercase tracking-widest hover:translate-y-[-2px] transition-transform">
                 Manage Schedule
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default TeacherAnnouncements;
