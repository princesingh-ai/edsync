import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollText, Search, X, UserPlus, BookOpen, Megaphone, Settings, Trash2, Edit3, ShieldOff } from 'lucide-react';

const ACTION_ICONS: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  'User Created': { icon: UserPlus, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  'Course Modified': { icon: BookOpen, color: 'text-sky-400', bg: 'bg-sky-500/10' },
  'Announcement Sent': { icon: Megaphone, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  'Settings Changed': { icon: Settings, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  'User Deleted': { icon: Trash2, color: 'text-red-400', bg: 'bg-red-500/10' },
  'User Suspended': { icon: ShieldOff, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  'Course Edited': { icon: Edit3, color: 'text-blue-400', bg: 'bg-blue-500/10' },
};

const LOGS = [
  { id: 'LOG-001', action: 'User Created', admin: 'Dr. Priya Nair', entity: 'New student: Carlos Ruiz (STU-008)', timestamp: 'Mar 8, 2024 · 22:14:05' },
  { id: 'LOG-002', action: 'Course Modified', admin: 'Dr. Priya Nair', entity: 'CS301 — Schedule updated for Spring 2024', timestamp: 'Mar 8, 2024 · 21:50:12' },
  { id: 'LOG-003', action: 'Announcement Sent', admin: 'Dr. Priya Nair', entity: 'Mid-term Exam Schedule released to All Users', timestamp: 'Mar 8, 2024 · 20:30:44' },
  { id: 'LOG-004', action: 'User Suspended', admin: 'Dr. Priya Nair', entity: 'Student: James Wilson (STU-002)', timestamp: 'Mar 7, 2024 · 15:22:01' },
  { id: 'LOG-005', action: 'Settings Changed', admin: 'Dr. Priya Nair', entity: 'Email notification preferences updated', timestamp: 'Mar 7, 2024 · 14:10:33' },
  { id: 'LOG-006', action: 'Course Edited', admin: 'Dr. Priya Nair', entity: 'ML401 — Capacity increased from 80 to 100', timestamp: 'Mar 6, 2024 · 11:45:18' },
  { id: 'LOG-007', action: 'User Created', admin: 'Dr. Priya Nair', entity: 'New faculty: Dr. Susan Lee (TCH-005)', timestamp: 'Mar 6, 2024 · 10:00:21' },
  { id: 'LOG-008', action: 'User Deleted', admin: 'Dr. Priya Nair', entity: 'Guest account: temp@edsync.io', timestamp: 'Mar 5, 2024 · 09:12:55' },
  { id: 'LOG-009', action: 'Announcement Sent', admin: 'Dr. Priya Nair', entity: 'Library Extended Hours sent to Students', timestamp: 'Mar 3, 2024 · 16:55:02' },
  { id: 'LOG-010', action: 'Course Modified', admin: 'Dr. Priya Nair', entity: 'ENG201 — Status changed to On Hold', timestamp: 'Mar 2, 2024 · 08:40:10' },
];

const AdminAuditLogs: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = LOGS.filter(l =>
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.entity.toLowerCase().includes(search.toLowerCase()) ||
    l.admin.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Audit Logs</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Full record of administrative actions</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-violet-400 bg-violet-500/10">
          <ScrollText size={13} />
          {LOGS.length} entries
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl mb-5 max-w-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <Search size={13} style={{ color: 'var(--text-secondary)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search logs..."
          className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium" />
        {search && <button onClick={() => setSearch('')}><X size={12} style={{ color: 'var(--text-secondary)' }} /></button>}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {['Action', 'Details', 'Admin', 'Timestamp'].map(h => (
                <th key={h} className="py-3 px-5 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((log, i) => {
              const meta = ACTION_ICONS[log.action] ?? { icon: ScrollText, color: 'text-gray-400', bg: 'bg-white/5' };
              const ActionIcon = meta.icon;
              return (
                <motion.tr key={log.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="hover:bg-white/[0.03] transition-colors"
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${meta.bg}`}>
                        <ActionIcon size={13} className={meta.color} />
                      </div>
                      <span className={`text-xs font-bold ${meta.color}`}>{log.action}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <p className="text-xs text-gray-500 max-w-sm leading-snug">{log.entity}</p>
                    <p className="text-[10px] mt-0.5 font-mono" style={{ color: 'var(--text-dim)' }}>{log.id}</p>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-[9px] font-bold shrink-0">
                        {log.admin.split(' ').filter(Boolean).map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="text-xs font-medium text-gray-500">{log.admin}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>{log.timestamp}</span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>No log entries match your search</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminAuditLogs;
