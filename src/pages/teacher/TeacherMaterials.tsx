import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Folder, FileText, Upload, MoreHorizontal, Grid, List, Search, 
  ChevronRight, ChevronDown, Download, Eye, Clock, File, 
  Plus, Video, Link, HardDrive, Trash2, Edit3, Share2, 
  FileCode, FileImage, FileSignature, Info, X, Filter,
  ArrowRight, FolderPlus, History
} from 'lucide-react';

// --- TYPES ---
type FileType = 'PDF' | 'DOCX' | 'CSV' | 'PPTX' | 'MP4' | 'LINK';

interface Material {
  id: string;
  name: string;
  type: FileType;
  size: string;
  date: string;
  course: string;
  folder: string;
  downloads: number;
  views: number;
  description: string;
  version: string;
}

// --- MOCK DATA ---
const INITIAL_MATERIALS: Material[] = [
  { 
    id: '1', name: 'Lecture 1: Introduction.pdf', type: 'PDF', size: '2.4 MB', 
    date: 'Sep 10, 2024', course: 'CS-401', folder: 'Lectures', 
    downloads: 102, views: 145, version: '1.0',
    description: 'Introduction to graph theory and basic algorithms. Covers BFS and DFS.'
  },
  { 
    id: '2', name: 'Lab Manual v2.docx', type: 'DOCX', size: '1.8 MB', 
    date: 'Sep 15, 2024', course: 'CS-401', folder: 'Labs', 
    downloads: 45, views: 88, version: '2.0',
    description: 'Updated lab manual for Week 3. Includes setup instructions for Python environments.'
  },
  { 
    id: '3', name: 'Graph_Algorithms_Demo.mp4', type: 'MP4', size: '45.2 MB', 
    date: 'Sep 18, 2024', course: 'CS-401', folder: 'Reference', 
    downloads: 12, views: 240, version: '1.0',
    description: 'Video walkthrough of Dijkstra\'s algorithm implementation.'
  },
  { 
    id: '4', name: 'Dataset_Final.csv', type: 'CSV', size: '5.6 MB', 
    date: 'Sep 20, 2024', course: 'CS-302', folder: 'Assignments', 
    downloads: 320, views: 410, version: '1.2',
    description: 'Main dataset for the final database optimization project.'
  },
  { 
    id: '5', name: 'Project Guidelines.pptx', type: 'PPTX', size: '3.1 MB', 
    date: 'Sep 22, 2024', course: 'CS-302', folder: 'Assignments', 
    downloads: 85, views: 120, version: '1.0',
    description: 'Presentation outlining milestones and grading criteria for the course project.'
  },
];

const COURSES = ['CS-401 Advanced Algorithms', 'CS-302 Database Systems'];
const FOLDERS = ['Lectures', 'Labs', 'Reference', 'Assignments', 'Exams'];

const TeacherMaterials: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);
  const [selectedFolder, setSelectedFolder] = useState('Lectures');
  const [focusedMaterial, setFocusedMaterial] = useState<Material | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Filter Logic
  const filteredMaterials = INITIAL_MATERIALS.filter(m => 
    m.course.includes(selectedCourse.split(' ')[0]) && 
    (selectedFolder === 'All' || m.folder === selectedFolder) &&
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getFileIcon = (type: FileType) => {
    switch (type) {
      case 'PDF': return <FileSignature className="text-red-500" />;
      case 'DOCX': return <FileText className="text-blue-500" />;
      case 'CSV': return <FileCode className="text-green-500" />;
      case 'PPTX': return <FileImage className="text-orange-500" />;
      case 'MP4': return <Video className="text-purple-500" />;
      case 'LINK': return <Link className="text-indigo-500" />;
      default: return <File className="text-gray-500" />;
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans pb-10">
      
      {/* HEADER: Management Controls */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col xl:row justify-between items-center gap-6">
        <div className="flex flex-col md:flex-row items-center gap-4 w-full xl:w-auto">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" placeholder="Search resources..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-black focus:ring-2 focus:ring-brand-dark1/10 outline-none"
            />
          </div>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl">
             <Filter size={14} className="text-gray-400" />
             <select 
               className="bg-transparent text-[10px] font-black text-gray-700 outline-none uppercase tracking-widest cursor-pointer"
             >
                <option>All Types</option>
                <option>PDF Documents</option>
                <option>Video Resources</option>
                <option>Spreadsheets</option>
             </select>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full xl:w-auto justify-end">
           <div className="flex bg-gray-100/50 p-1 rounded-xl border border-gray-100">
             <button onClick={() => setView('grid')} className={`p-2 rounded-lg transition-all duration-[120ms] active:scale-[0.8] ${view === 'grid' ? 'bg-white text-brand-dark1 shadow-sm' : 'text-gray-400'}`}><Grid size={18}/></button>
             <button onClick={() => setView('list')} className={`p-2 rounded-lg transition-all duration-[120ms] active:scale-[0.8] ${view === 'list' ? 'bg-white text-brand-dark1 shadow-sm' : 'text-gray-400'}`}><List size={18}/></button>
           </div>
           <button className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-dark1 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-[120ms] active:scale-[0.98] hover:-translate-y-[1px] hover:bg-brand-dark2 shadow-xl shadow-brand-dark1/20">
              <Plus size={18} /> New Material
           </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* SECTION 2: COURSE & FOLDER NAVIGATION PANEL */}
        <div className="w-full lg:w-72 shrink-0 space-y-8">
           <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <HardDrive size={14} /> Course Library
              </h3>
              
              <div className="space-y-6">
                 {COURSES.map(course => (
                   <div key={course} className="space-y-3">
                      <button 
                        onClick={() => setSelectedCourse(course)}
                        className={`flex items-center justify-between w-full text-left transition-colors ${selectedCourse === course ? 'text-brand-dark1' : 'text-gray-600 hover:text-brand-dark1'}`}
                      >
                         <span className="text-xs font-black truncate pr-4">{course}</span>
                         <ChevronRight size={14} className={selectedCourse === course ? 'rotate-90 transition-transform' : ''} />
                      </button>
                      
                      {selectedCourse === course && (
                         <div className="pl-4 space-y-2 border-l-2 border-gray-50 flex flex-col">
                            {FOLDERS.map(folder => (
                              <button 
                                key={folder} 
                                onClick={() => setSelectedFolder(folder)}
                                className={`text-[11px] font-bold py-1 px-3 rounded-lg text-left transition-all ${selectedFolder === folder ? 'bg-brand-dark1/5 text-brand-dark1' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'}`}
                              >
                                {folder}
                              </button>
                            ))}
                         </div>
                      )}
                   </div>
                 ))}
              </div>

              <button className="w-full mt-8 py-3 rounded-2xl border border-dashed border-gray-200 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:border-brand-dark1 hover:text-brand-dark1 transition-all flex items-center justify-center gap-2">
                 <FolderPlus size={14} /> Create Folder
              </button>
           </div>

           {/* Quick Upload Indicator */}
           <motion.div 
             whileHover={{ scale: 1.02 }}
             className="bg-brand-dark1 rounded-[2.5rem] p-8 text-white shadow-xl shadow-brand-dark1/10 relative overflow-hidden group cursor-pointer"
           >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-all"><Upload size={60} /></div>
              <h4 className="text-[9px] font-black text-white/50 uppercase tracking-widest mb-1">Upload Center</h4>
              <p className="text-sm font-black leading-tight mb-4 text-white">Drag & drop files here to upload instantly</p>
              <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                 <motion.div className="h-full bg-white w-1/3" initial={{ x: -100 }} animate={{ x: 0 }} transition={{ repeat: Infinity, duration: 2 }} />
              </div>
           </motion.div>
        </div>

        {/* SECTION 3: MATERIALS LIBRARY */}
        <div className="flex-1 flex flex-col gap-6">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                    <span>Library</span> <ChevronRight size={14}/> <span>{selectedCourse.split(' ')[0]}</span> <ChevronRight size={14}/> <span className="text-gray-900">{selectedFolder === 'All' ? 'Everything' : selectedFolder}</span>
                 </div>
              </div>
              <p className="text-[10px] font-black text-brand-dark1 bg-brand-dark1/5 px-2.5 py-1 rounded-full uppercase tracking-wider">{filteredMaterials.length} Items</p>
           </div>

           <AnimatePresence mode="wait">
             {view === 'grid' ? (
               <motion.div 
                 key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
               >
                 {filteredMaterials.map((material, idx) => (
                   <motion.div
                     key={material.id}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: idx * 0.05 }}
                     onClick={() => setFocusedMaterial(material)}
                     className={`bg-white p-5 rounded-[2rem] border transition-all group flex flex-col cursor-pointer relative ${focusedMaterial?.id === material.id ? 'border-brand-dark1 shadow-lg' : 'border-gray-100 hover:shadow-xl hover:translate-y-[-2px]'}`}
                   >
                     <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform">
                           {getFileIcon(material.type)}
                        </div>
                        <button className="p-1.5 text-gray-300 hover:text-brand-dark1 rounded-lg transition-colors">
                           <MoreHorizontal size={18} />
                        </button>
                     </div>
                     
                     <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-gray-900 truncate group-hover:text-brand-dark1 transition-colors" title={material.name}>{material.name}</h4>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{material.type} • {material.size}</p>
                     </div>

                     <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center gap-4">
                           <div className="flex items-center gap-1 text-[10px] font-black text-gray-400"><Eye size={12} /> {material.views}</div>
                           <div className="flex items-center gap-1 text-[10px] font-black text-gray-400"><Download size={12} /> {material.downloads}</div>
                        </div>
                        <Download size={14} className="text-brand-dark1" />
                     </div>
                   </motion.div>
                 ))}
               </motion.div>
             ) : (
               <motion.div 
                 key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden"
               >
                  <div className="p-4 grid grid-cols-12 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-50 bg-gray-50/50">
                     <div className="col-span-6 pl-4">Resource Name</div>
                     <div className="col-span-2">Size & Type</div>
                     <div className="col-span-2">Engagement</div>
                     <div className="col-span-2 text-right pr-4">Actions</div>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {filteredMaterials.map((material) => (
                      <div 
                        key={material.id} 
                        onClick={() => setFocusedMaterial(material)}
                        className={`grid grid-cols-12 items-center p-4 transition-colors duration-200 cursor-pointer group ${focusedMaterial?.id === material.id ? 'bg-brand-dark1/5' : 'hover:bg-gray-50'}`}
                      >
                         <div className="col-span-6 flex items-center gap-3 pl-2">
                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">{getFileIcon(material.type)}</div>
                            <div className="min-w-0">
                               <p className="text-xs font-black text-gray-900 truncate group-hover:text-brand-dark1 transition-colors">{material.name}</p>
                               <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Uploaded: {material.date}</p>
                            </div>
                         </div>
                         <div className="col-span-2">
                            <p className="text-[10px] font-black text-gray-800 uppercase leading-none">{material.type}</p>
                            <p className="text-[9px] font-bold text-gray-400 mt-0.5">{material.size}</p>
                         </div>
                         <div className="col-span-2 flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-blue-500"><Eye size={14}/> {material.views}</div>
                            <div className="flex items-center gap-1.5 text-[10px] font-black text-green-500"><Download size={14}/> {material.downloads}</div>
                         </div>
                         <div className="col-span-2 text-right pr-2">
                            <button className="p-2 text-gray-300 hover:text-brand-dark1 transition-colors"><MoreHorizontal size={20}/></button>
                         </div>
                      </div>
                    ))}
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>

        {/* SECTION 4: FILE DETAILS PANEL */}
        <AnimatePresence>
          {focusedMaterial && (
            <motion.div 
              initial={{ x: 350, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 350, opacity: 0 }}
              className="fixed bottom-0 top-24 right-0 w-full md:w-[400px] bg-white shadow-2xl border-l border-gray-100 z-50 overflow-y-auto font-sans"
            >
               <div className="p-8 space-y-8">
                  <div className="flex items-center justify-between">
                     <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Resource Details</h2>
                     <button onClick={() => setFocusedMaterial(null)} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><X size={20}/></button>
                  </div>

                  <div className="bg-gray-50 rounded-[2rem] p-10 flex flex-col items-center text-center shadow-inner relative overflow-hidden group">
                     {getFileIcon(focusedMaterial.type)}
                     <div className="mt-6">
                        <h3 className="text-sm font-black text-gray-900 leading-tight">{focusedMaterial.name}</h3>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">V{focusedMaterial.version} • {focusedMaterial.size}</p>
                     </div>
                     <div className="absolute inset-0 bg-brand-dark1/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button className="px-6 py-2 bg-white rounded-xl text-[10px] font-black uppercase tracking-widest text-brand-dark1 shadow-xl">Quick Preview</button>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-blue-50/30 rounded-2xl border border-blue-50 text-center">
                        <p className="text-[9px] font-black text-blue-400 uppercase mb-1">Total Downloads</p>
                        <p className="text-xl font-black text-blue-600">{focusedMaterial.downloads}</p>
                     </div>
                     <div className="p-4 bg-green-50/30 rounded-2xl border border-green-50 text-center">
                        <p className="text-[9px] font-black text-green-400 uppercase mb-1">Student Views</p>
                        <p className="text-xl font-black text-green-600">{focusedMaterial.views}</p>
                     </div>
                  </div>

                  <div className="space-y-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Description</label>
                        <div className="bg-gray-50/50 p-4 rounded-2xl text-xs font-bold text-gray-600 leading-relaxed border border-gray-100">
                           {focusedMaterial.description}
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-6 pb-6">
                        <div className="space-y-1">
                           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Uploaded On</p>
                           <p className="text-xs font-bold text-gray-900">{focusedMaterial.date}</p>
                        </div>
                        <div className="space-y-1">
                           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Tagged Course</p>
                           <p className="text-xs font-bold text-brand-dark1">{focusedMaterial.course}</p>
                        </div>
                     </div>

                     <div className="flex flex-col gap-3">
                        <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-brand-dark1 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-dark2 shadow-xl shadow-brand-dark1/20 transition-all">
                           <Download size={18} /> Download Resource
                        </button>
                        <div className="grid grid-cols-2 gap-3">
                           <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 border border-gray-100 transition-all">
                              <Edit3 size={16} /> Edit
                           </button>
                           <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 border border-gray-100 transition-all">
                              <Share2 size={16} /> Share
                           </button>
                        </div>
                        <button className="w-full mt-4 py-3 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all flex items-center justify-center gap-2">
                           <Trash2 size={16} /> Delete Resource
                        </button>
                     </div>

                     <div className="pt-6 border-t border-gray-50">
                        <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                           <History size={14} /> Version History
                        </h4>
                        <div className="space-y-3">
                           {[
                             { v: '2.0', date: 'Sep 15, 2024', author: 'Current' },
                             { v: '1.0', date: 'Sep 10, 2024', author: 'Initial Upload' }
                           ].map(v => (
                             <div key={v.v} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                <div><p className="text-[10px] font-black text-gray-900">Version {v.v}</p><p className="text-[9px] font-bold text-gray-400">{v.author}</p></div>
                                <span className="text-[9px] font-bold text-gray-400 uppercase">{v.date}</span>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default TeacherMaterials;
