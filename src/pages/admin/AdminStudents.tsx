import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Download, MoreHorizontal, Eye, Edit3, ShieldOff, Upload, Send, X } from 'lucide-react';

const STUDENTS = [
  { id: 'STU-001', name: 'Sara Khan', program: 'Computer Science', year: 3, attendance: 94, performance: 88, status: 'Active', avatar: 'SK' },
  { id: 'STU-002', name: 'James Wilson', program: 'Engineering', year: 2, attendance: 71, performance: 65, status: 'Suspended', avatar: 'JW' },
  { id: 'STU-003', name: 'Emma Davis', program: 'Business Admin', year: 4, attendance: 89, performance: 82, status: 'Active', avatar: 'ED' },
  { id: 'STU-004', name: 'Carlos Ruiz', program: 'Social Sciences', year: 1, attendance: 61, performance: 58, status: 'Pending', avatar: 'CR' },
  { id: 'STU-005', name: 'Alex Chen', program: 'Engineering', year: 2, attendance: 97, performance: 93, status: 'Active', avatar: 'AC' },
  { id: 'STU-006', name: 'Priya Sharma', program: 'Mathematics', year: 3, attendance: 85, performance: 79, status: 'Active', avatar: 'PS' },
  { id: 'STU-007', name: 'Liam Murphy', program: 'Computer Science', year: 1, attendance: 78, performance: 72, status: 'Active', avatar: 'LM' },
  { id: 'STU-008', name: 'Aya Tanaka', program: 'Business Admin', year: 4, attendance: 91, performance: 87, status: 'Active', avatar: 'AT' },
  { id: 'STU-009', name: 'Zaid Hassan', program: 'Mathematics', year: 2, attendance: 80, performance: 76, status: 'Active', avatar: 'ZH' },
  { id: 'STU-010', name: 'Nina Brown', program: 'Social Sciences', year: 3, attendance: 67, performance: 55, status: 'Suspended', avatar: 'NB' },
];

const perfColor = (v: number) => v >= 85 ? 'text-emerald-400' : v >= 70 ? 'text-violet-400' : v >= 55 ? 'text-amber-400' : 'text-red-400';
const atndColor = (v: number) => v >= 90 ? 'text-emerald-400' : v >= 75 ? 'text-violet-400' : v >= 60 ? 'text-amber-400' : 'text-red-400';
const statusCls = (s: string) => s === 'Active' ? 'text-emerald-400 bg-emerald-500/10' : s === 'Suspended' ? 'text-red-400 bg-red-500/10' : 'text-amber-400 bg-amber-500/10';

const AdminStudents: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = STUDENTS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.program.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = () => setSelected(selected.length === filtered.length ? [] : filtered.map(s => s.id));

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Student Management</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{STUDENTS.length} students enrolled</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 hover:bg-white/5 transition-colors" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <Upload size={12} /> Import
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 hover:bg-white/5 transition-colors" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <Download size={12} /> Export
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 hover:bg-white/5 transition-colors" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <Send size={12} /> Notify
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white hover:opacity-80 transition-opacity" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            <Plus size={12} /> Add Student
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 max-w-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <Search size={13} style={{ color: 'var(--text-secondary)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search students..."
            className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium" />
          {search && <button onClick={() => setSearch('')}><X size={12} style={{ color: 'var(--text-secondary)' }} /></button>}
        </div>
      </div>

      {selected.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl mb-4"
          style={{ background: '#2A1F4A', border: '1px solid rgba(124,58,237,0.35)' }}>
          <span className="text-xs font-bold text-violet-300">{selected.length} selected</span>
          <div className="h-3 w-px" style={{ background: '#4C1D95' }} />
          <button className="text-xs font-medium text-gray-500 hover:text-white">Bulk Notify</button>
          <button className="text-xs font-medium text-amber-400 hover:text-amber-300">Suspend</button>
          <button className="text-xs font-medium text-sky-400 hover:text-sky-300">Export Selected</button>
          <button onClick={() => setSelected([])} className="ml-auto"><X size={13} className="text-gray-400" /></button>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th className="py-3 px-4 text-left">
                <input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0}
                  onChange={toggleAll} className="w-3.5 h-3.5 accent-violet-600" />
              </th>
              {['Student ID', 'Name', 'Program', 'Year', 'Attendance', 'Performance', 'Status', 'Actions'].map(h => (
                <th key={h} className="py-3 px-4 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id} className="transition-colors hover:bg-white/[0.03]"
                style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                <td className="py-3 px-4">
                  <input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggle(s.id)}
                    className="w-3.5 h-3.5 accent-violet-600" />
                </td>
                <td className="py-3 px-4">
                  <span className="text-xs font-mono text-violet-400">{s.id}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                      {s.avatar}
                    </div>
                    <span className="text-sm font-medium text-white">{s.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4"><span className="text-xs text-gray-500">{s.program}</span></td>
                <td className="py-3 px-4"><span className="text-xs font-medium text-gray-500">Year {s.year}</span></td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                      <div className="h-full rounded-full" style={{ width: `${s.attendance}%`, background: s.attendance >= 90 ? '#10B981' : s.attendance >= 75 ? '#7C3AED' : '#F59E0B' }} />
                    </div>
                    <span className={`text-xs font-bold ${atndColor(s.attendance)}`}>{s.attendance}%</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-xs font-bold ${perfColor(s.performance)}`}>{s.performance}%</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${statusCls(s.status)}`}>{s.status}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-0.5">
                    {[{ Icon: Eye, tip: 'View' }, { Icon: Edit3, tip: 'Edit' }, { Icon: ShieldOff, tip: 'Suspend' }].map(({ Icon, tip }) => (
                      <button key={tip} title={tip}
                        className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                        <Icon size={13} />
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

export default AdminStudents;
