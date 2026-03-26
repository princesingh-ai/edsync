import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, BookOpen, BarChart3, Edit3, X, Star } from 'lucide-react';

const TEACHERS = [
  { id: 'TCH-001', name: 'Dr. Ahmed Patel', dept: 'Computer Science', courses: ['CS301', 'CS401'], workload: 8, status: 'Active', avatar: 'AP', rating: 4.8 },
  { id: 'TCH-002', name: 'Prof. Li Wei', dept: 'Mathematics', courses: ['MTH201', 'MTH301'], workload: 6, status: 'Active', avatar: 'LW', rating: 4.6 },
  { id: 'TCH-003', name: 'Ms. Fatima Malik', dept: 'Business Admin', courses: ['BUS101', 'BUS201', 'BUS301'], workload: 9, status: 'Active', avatar: 'FM', rating: 4.9 },
  { id: 'TCH-004', name: 'Mr. Raj Kumar', dept: 'Engineering', courses: ['ENG201'], workload: 4, status: 'On Leave', avatar: 'RK', rating: 4.3 },
  { id: 'TCH-005', name: 'Dr. Susan Lee', dept: 'Computer Science', courses: ['CS101', 'CS201', 'CS501'], workload: 10, status: 'Active', avatar: 'SL', rating: 4.7 },
  { id: 'TCH-006', name: 'Prof. Carlos Ramos', dept: 'Social Sciences', courses: ['SS101', 'SS201'], workload: 6, status: 'Active', avatar: 'CR', rating: 4.5 },
  { id: 'TCH-007', name: 'Ms. Aisha Khan', dept: 'Mathematics', courses: ['MTH101'], workload: 3, status: 'Active', avatar: 'AK', rating: 4.4 },
];

const statusCls = (s: string) => s === 'Active' ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10';
const workloadColor = (w: number) => w >= 9 ? '#EF4444' : w >= 7 ? '#F59E0B' : '#10B981';

const AdminTeachers: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = TEACHERS.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.dept.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Teacher Management</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{TEACHERS.length} faculty members</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white hover:opacity-80"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          <Plus size={12} /> Add Teacher
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl mb-5 max-w-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <Search size={13} style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teachers..."
          className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium" />
        {search && <button onClick={() => setSearch('')}><X size={12} style={{ color: 'var(--text-secondary)' }} /></button>}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {['Teacher', 'Department', 'Courses', 'Workload', 'Rating', 'Status', 'Actions'].map(h => (
                <th key={h} className="py-3 px-4 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={t.id} className="transition-colors hover:bg-white/[0.03]"
                style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 flex items-center justify-center text-white text-[11px] font-bold shrink-0">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{t.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4"><span className="text-xs text-gray-500">{t.dept}</span></td>
                <td className="py-3 px-4">
                  <div className="flex flex-wrap gap-1">
                    {t.courses.map(c => (
                      <span key={c} className="px-1.5 py-0.5 rounded-md text-[10px] font-bold text-sky-400 bg-sky-500/10">{c}</span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                      <div className="h-full rounded-full" style={{ width: `${(t.workload / 12) * 100}%`, background: workloadColor(t.workload) }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: workloadColor(t.workload) }}>{t.workload}h/w</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-lg">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs font-bold text-white">{t.rating}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${statusCls(t.status)}`}>{t.status}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-0.5">
                    {[{ I: BookOpen, tip: 'Assign Course' }, { I: BarChart3, tip: 'Analytics' }, { I: Edit3, tip: 'Edit' }].map(({ I, tip }) => (
                      <button key={tip} title={tip}
                        className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                        <I size={13} />
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default AdminTeachers;
