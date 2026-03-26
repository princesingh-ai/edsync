import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, X, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const ASSIGNMENTS = [
  { id: 'A001', title: 'Data Structures Lab 5', course: 'CS301', teacher: 'Dr. Ahmed Patel', due: 'Mar 12', submitted: 98, total: 142, status: 'Active', type: 'Lab' },
  { id: 'A002', title: 'Linear Algebra Problem Set 3', course: 'MTH201', teacher: 'Prof. Li Wei', due: 'Mar 14', submitted: 45, total: 98, status: 'Active', type: 'Problem Set' },
  { id: 'A003', title: 'Web App Final Project', course: 'WEB301', teacher: 'Dr. Susan Lee', due: 'Mar 20', submitted: 12, total: 156, status: 'Active', type: 'Project' },
  { id: 'A004', title: 'ML Case Study Report', course: 'ML401', teacher: 'Dr. Ahmed Patel', due: 'Mar 8', submitted: 87, total: 87, status: 'Closed', type: 'Report' },
  { id: 'A005', title: 'Business Proposal Draft', course: 'BUS201', teacher: 'Ms. Fatima Malik', due: 'Mar 18', submitted: 34, total: 120, status: 'Active', type: 'Assignment' },
  { id: 'A006', title: 'Structural Analysis Quiz', course: 'ENG201', teacher: 'Mr. Raj Kumar', due: 'Mar 11', submitted: 44, total: 45, status: 'Active', type: 'Quiz' },
];

const typeCls: Record<string, string> = {
  Lab: 'text-sky-400 bg-sky-500/10',
  'Problem Set': 'text-violet-400 bg-violet-500/10',
  Project: 'text-pink-400 bg-pink-500/10',
  Report: 'text-amber-400 bg-amber-500/10',
  Assignment: 'text-emerald-400 bg-emerald-500/10',
  Quiz: 'text-indigo-400 bg-indigo-500/10',
};

const AdminAssignments: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = ASSIGNMENTS.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.course.toLowerCase().includes(search.toLowerCase())
  );

  const totalPending = ASSIGNMENTS.reduce((acc, a) => acc + (a.total - a.submitted), 0);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Assignments Overview</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{ASSIGNMENTS.length} active assignments · {totalPending} submissions pending</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Assignments', value: ASSIGNMENTS.length, icon: FileText, color: 'text-violet-400 bg-violet-500/10' },
          { label: 'Pending Submissions', value: totalPending, icon: Clock, color: 'text-amber-400 bg-amber-500/10' },
          { label: 'Fully Submitted', value: ASSIGNMENTS.filter(a => a.submitted === a.total).length, icon: CheckCircle2, color: 'text-emerald-400 bg-emerald-500/10' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="rounded-2xl p-4 flex items-center gap-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
              <s.icon size={18} />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{s.value}</p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl mb-5 max-w-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <Search size={13} style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assignments..."
          className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium" />
        {search && <button onClick={() => setSearch('')}><X size={12} style={{ color: 'var(--text-secondary)' }} /></button>}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {['Assignment', 'Course', 'Teacher', 'Due Date', 'Submissions', 'Status', 'Type'].map(h => (
                <th key={h} className="py-3 px-4 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, i) => {
              const pct = Math.round((a.submitted / a.total) * 100);
              return (
                <tr key={a.id} className="hover:bg-white/[0.03] transition-colors"
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <td className="py-3 px-4">
                    <p className="text-sm font-semibold text-white">{a.title}</p>
                    <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{a.id}</p>
                  </td>
                  <td className="py-3 px-4"><span className="text-xs font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-md">{a.course}</span></td>
                  <td className="py-3 px-4"><span className="text-xs text-gray-500">{a.teacher}</span></td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <Clock size={11} />
                      {a.due}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct === 100 ? '#10B981' : pct > 60 ? '#7C3AED' : '#F59E0B' }} />
                      </div>
                      <span className="text-xs text-gray-500">{a.submitted}/{a.total}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className={`inline-flex items-center gap-1 text-[11px] font-bold ${a.status === 'Active' ? 'text-emerald-400' : 'text-gray-400'}`}>
                      {a.status === 'Active' ? <AlertCircle size={10} /> : <CheckCircle2 size={10} />}
                      {a.status}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-lg text-[11px] font-bold ${typeCls[a.type] ?? 'text-gray-500 bg-white/5'}`}>{a.type}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default AdminAssignments;
