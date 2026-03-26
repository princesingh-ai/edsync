import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit3, Archive, UserCheck, Users, MoreHorizontal, X, LayoutGrid, List } from 'lucide-react';
import toast from 'react-hot-toast';

const COURSES = [
  { id: 'CS301', name: 'Data Structures & Algorithms', dept: 'Computer Science', instructor: 'Dr. Ahmed Patel', students: 142, capacity: 150, progress: 82, status: 'Active', credits: 3 },
  { id: 'MTH201', name: 'Linear Algebra', dept: 'Mathematics', instructor: 'Prof. Li Wei', students: 98, capacity: 120, progress: 67, status: 'Active', credits: 3 },
  { id: 'WEB301', name: 'Web Engineering', dept: 'Computer Science', instructor: 'Dr. Susan Lee', students: 156, capacity: 160, progress: 91, status: 'Active', credits: 4 },
  { id: 'ML401', name: 'Machine Learning Fundamentals', dept: 'Computer Science', instructor: 'Dr. Ahmed Patel', students: 87, capacity: 100, progress: 54, status: 'Active', credits: 4 },
  { id: 'BUS201', name: 'Business Communication', dept: 'Business Admin', instructor: 'Ms. Fatima Malik', students: 120, capacity: 130, progress: 76, status: 'Active', credits: 2 },
  { id: 'ENG201', name: 'Structural Engineering', dept: 'Engineering', instructor: 'Mr. Raj Kumar', students: 45, capacity: 60, progress: 38, status: 'On Hold', credits: 3 },
  { id: 'SS101', name: 'Introduction to Psychology', dept: 'Social Sciences', instructor: 'Prof. Carlos Ramos', students: 200, capacity: 200, progress: 60, status: 'Active', credits: 2 },
];

const statusCls = (s: string) => s === 'Active' ? 'text-emerald-400 bg-emerald-500/10' : s === 'On Hold' ? 'text-amber-400 bg-amber-500/10' : 'text-red-400 bg-red-500/10';
const progressColor = (p: number) => p >= 80 ? '#10B981' : p >= 60 ? '#7C3AED' : '#F59E0B';

const AdminCourses: React.FC = () => {
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const filtered = COURSES.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.dept.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Course Management</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{COURSES.length} courses across all departments</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <button onClick={() => setView('grid')} className={`p-2 transition-colors ${view === 'grid' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}><LayoutGrid size={14} /></button>
            <button onClick={() => setView('list')} className={`p-2 transition-colors ${view === 'list' ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}><List size={14} /></button>
          </div>
          <button 
            onClick={() => {
              toast.promise(
                new Promise(r => setTimeout(r, 500)),
                { loading: 'Opening course form...', success: 'Ready', error: 'Failed' }
              )
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white hover:opacity-80"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            <Plus size={12} /> New Course
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl mb-6 max-w-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <Search size={13} style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..."
          className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium" />
        {search && <button onClick={() => setSearch('')}><X size={12} style={{ color: 'var(--text-secondary)' }} /></button>}
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl p-5 group hover:scale-[1.01] transition-transform cursor-default"
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[10px] font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-md">{c.id}</span>
                  <h3 className="text-sm font-bold text-white mt-2 leading-snug">{c.name}</h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{c.dept}</p>
                </div>
                <button className="text-gray-400 hover:text-white p-1"><MoreHorizontal size={15} /></button>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-sky-600 to-indigo-600 flex items-center justify-center text-white text-[9px] font-bold shrink-0">
                  {c.instructor.split(' ').map(n => n[0]).join('').slice(0,2)}
                </div>
                <span className="text-xs text-gray-500">{c.instructor}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  <Users size={11} />
                  <span>{c.students}/{c.capacity}</span>
                </div>
                <span className="text-[11px] font-bold" style={{ color: progressColor(c.progress) }}>{c.progress}% complete</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden mb-4" style={{ background: 'var(--border-color)' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${c.progress}%` }} transition={{ duration: 0.7, delay: i * 0.05 }}
                  className="h-full rounded-full" style={{ background: progressColor(c.progress) }} />
              </div>
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${statusCls(c.status)}`}>{c.status}</span>
                <div className="flex items-center gap-1">
                  {[{ I: Edit3, t: 'Edit' }, { I: UserCheck, t: 'Assign Teacher' }, { I: Archive, t: 'Archive' }].map(({ I, t }) => (
                    <button key={t} title={t} 
                      onClick={(e) => { e.stopPropagation(); toast.success(`${t} triggered`); }}
                      className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                      <I size={13} />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                {['Course', 'Instructor', 'Enrollment', 'Progress', 'Credits', 'Status', 'Actions'].map(h => (
                  <th key={h} className="py-3 px-4 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id} className="transition-colors hover:bg-white/[0.03]" style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <td className="py-3 px-4">
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{c.id} · {c.dept}</p>
                  </td>
                  <td className="py-3 px-4"><span className="text-xs text-gray-500">{c.instructor}</span></td>
                  <td className="py-3 px-4"><span className="text-xs text-gray-500">{c.students}/{c.capacity}</span></td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 rounded-full" style={{ background: 'var(--border-color)' }}>
                        <div className="h-full rounded-full" style={{ width: `${c.progress}%`, background: progressColor(c.progress) }} />
                      </div>
                      <span className="text-xs font-bold" style={{ color: progressColor(c.progress) }}>{c.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4"><span className="text-xs text-gray-500">{c.credits} cr</span></td>
                  <td className="py-3 px-4"><span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${statusCls(c.status)}`}>{c.status}</span></td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-0.5">
                      {[Edit3, UserCheck, Archive].map((I, idx) => (
                        <button key={idx} 
                          onClick={(e) => { e.stopPropagation(); toast.success('Action triggered'); }}
                          className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"><I size={13} /></button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
};

export default AdminCourses;
