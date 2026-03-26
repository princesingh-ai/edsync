import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Eye, Edit3, X, Users } from 'lucide-react';

const PARENTS = [
  { id: 'PAR-001', name: 'Maria Lopez', email: 'maria@mail.com', children: ['Carlos Lopez STU-012'], contact: '+1-555-0101', status: 'Active', lastLogin: '2 days ago', avatar: 'ML' },
  { id: 'PAR-002', name: 'Robert Chen', email: 'robert@mail.com', children: ['Alex Chen STU-005'], contact: '+1-555-0102', status: 'Active', lastLogin: '5 hr ago', avatar: 'RC' },
  { id: 'PAR-003', name: 'Sarah Murphy', email: 'sarah@mail.com', children: ['Liam Murphy STU-007', 'Grace Murphy STU-021'], contact: '+1-555-0103', status: 'Active', lastLogin: 'Yesterday', avatar: 'SM' },
  { id: 'PAR-004', name: 'Antonio Ruiz', email: 'antonio@mail.com', children: ['Carlos Ruiz STU-004'], contact: '+1-555-0104', status: 'Inactive', lastLogin: '2 weeks ago', avatar: 'AR' },
  { id: 'PAR-005', name: 'Jennifer Davis', email: 'jennifer@mail.com', children: ['Emma Davis STU-003'], contact: '+1-555-0105', status: 'Active', lastLogin: '1 hr ago', avatar: 'JD' },
];

const statusCls = (s: string) => s === 'Active' ? 'text-emerald-400 bg-emerald-500/10' : 'text-red-400 bg-red-500/10';

const AdminParents: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = PARENTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Parent Management</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{PARENTS.length} parent accounts</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white hover:opacity-80"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          <Plus size={12} /> Add Parent
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl mb-5 max-w-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <Search size={13} style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search parents..."
          className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium" />
        {search && <button onClick={() => setSearch('')}><X size={12} style={{ color: 'var(--text-secondary)' }} /></button>}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {['Parent', 'Email', 'Children', 'Contact', 'Status', 'Last Login', 'Actions'].map(h => (
                <th key={h} className="py-3 px-4 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="transition-colors hover:bg-white/[0.03]"
                style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-600 to-orange-600 flex items-center justify-center text-white text-[11px] font-bold shrink-0">
                      {p.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{p.name}</p>
                      <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{p.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4"><span className="text-xs text-gray-500">{p.email}</span></td>
                <td className="py-3 px-4">
                  <div className="flex flex-col gap-0.5">
                    {p.children.map(c => (
                      <span key={c} className="text-[11px] text-violet-400">{c}</span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-4"><span className="text-xs text-gray-500">{p.contact}</span></td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${statusCls(p.status)}`}>{p.status}</span>
                </td>
                <td className="py-3 px-4"><span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{p.lastLogin}</span></td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-0.5">
                    {[{ I: Eye }, { I: Edit3 }, { I: Users }].map(({ I }, idx) => (
                      <button key={idx} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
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

export default AdminParents;
