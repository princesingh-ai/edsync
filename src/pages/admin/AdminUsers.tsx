import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Plus, Filter, MoreHorizontal, Edit3, ShieldOff, Trash2,
  RefreshCw, ChevronDown, X, Download, GraduationCap, UserCheck, Users, Shield
} from 'lucide-react';
import toast from 'react-hot-toast';

const ROLES = ['All Roles', 'Student', 'Teacher', 'Parent', 'Admin'];
const DEPARTMENTS = ['All Departments', 'Computer Science', 'Business Admin', 'Engineering', 'Mathematics', 'Social Sciences'];
const STATUSES = ['All Status', 'Active', 'Suspended', 'Pending'];

const USERS = [
  { id: 'U001', name: 'Sara Khan', email: 'sara@edsync.io', role: 'Student', dept: 'Computer Science', status: 'Active', lastActive: '2 min ago', avatar: 'SK' },
  { id: 'U002', name: 'Dr. Ahmed Patel', email: 'ahmed@edsync.io', role: 'Teacher', dept: 'Computer Science', status: 'Active', lastActive: '15 min ago', avatar: 'AP' },
  { id: 'U003', name: 'Maria Lopez', email: 'maria@edsync.io', role: 'Parent', dept: '—', status: 'Active', lastActive: '1 hr ago', avatar: 'ML' },
  { id: 'U004', name: 'James Wilson', email: 'james@edsync.io', role: 'Student', dept: 'Engineering', status: 'Suspended', lastActive: '3 days ago', avatar: 'JW' },
  { id: 'U005', name: 'Prof. Li Wei', email: 'li@edsync.io', role: 'Teacher', dept: 'Mathematics', status: 'Active', lastActive: '30 min ago', avatar: 'LW' },
  { id: 'U006', name: 'Emma Davis', email: 'emma@edsync.io', role: 'Student', dept: 'Business Admin', status: 'Active', lastActive: '5 hr ago', avatar: 'ED' },
  { id: 'U007', name: 'Dr. Priya Nair', email: 'priya@edsync.io', role: 'Admin', dept: '—', status: 'Active', lastActive: 'Just now', avatar: 'PN' },
  { id: 'U008', name: 'Carlos Ruiz', email: 'carlos@edsync.io', role: 'Student', dept: 'Social Sciences', status: 'Pending', lastActive: 'Never', avatar: 'CR' },
  { id: 'U009', name: 'Ms. Fatima Malik', email: 'fatima@edsync.io', role: 'Teacher', dept: 'Business Admin', status: 'Active', lastActive: '2 hr ago', avatar: 'FM' },
  { id: 'U010', name: 'Alex Chen', email: 'alex@edsync.io', role: 'Student', dept: 'Engineering', status: 'Active', lastActive: '1 day ago', avatar: 'AC' },
];

const roleIcon: Record<string, React.ElementType> = {
  Student: GraduationCap, Teacher: UserCheck, Parent: Users, Admin: Shield
};
const roleColor: Record<string, string> = {
  Student: 'text-violet-400 bg-violet-500/10',
  Teacher: 'text-sky-400 bg-sky-500/10',
  Parent: 'text-amber-400 bg-amber-500/10',
  Admin: 'text-emerald-400 bg-emerald-500/10',
};
const statusColor: Record<string, string> = {
  Active: 'text-emerald-400 bg-emerald-500/10',
  Suspended: 'text-red-400 bg-red-500/10',
  Pending: 'text-amber-400 bg-amber-500/10',
};

const FilterChip: React.FC<{ label: string; options: string[]; value: string; onChange: (v: string) => void }> = ({ label, options, value, onChange }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all hover:bg-white/5"
        style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: value === options[0] ? 'var(--text-secondary)' : 'var(--text-muted)' }}
      >
        <Filter size={12} />
        {value}
        <ChevronDown size={11} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }} transition={{ duration: 0.1 }}
            className="absolute top-full left-0 mt-1.5 w-44 rounded-xl z-20 overflow-hidden shadow-2xl"
            style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
          >
            {options.map(opt => (
              <button key={opt} onClick={() => { onChange(opt); setOpen(false); }}
                className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors hover:bg-white/5 ${opt === value ? 'text-violet-400' : 'text-gray-500'}`}
              >{opt}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AdminUsers: React.FC = () => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [selected, setSelected] = useState<string[]>([]);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  const filtered = USERS.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'All Roles' || u.role === roleFilter;
    const matchDept = deptFilter === 'All Departments' || u.dept === deptFilter;
    const matchStatus = statusFilter === 'All Status' || u.status === statusFilter;
    return matchSearch && matchRole && matchDept && matchStatus;
  });

  const toggleAll = () => setSelected(selected.length === filtered.length ? [] : filtered.map(u => u.id));
  const toggle = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">User Management</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{USERS.length} total users across all roles</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
             onClick={() => {
               toast.promise(
                 new Promise(r => setTimeout(r, 600)),
                 { loading: 'Preparing export...', success: 'Export downloaded!', error: 'Failed' }
               )
             }}
             className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-500 transition-all hover:bg-white/5"
            style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <Download size={13} /> Export
          </button>
          <button 
            onClick={() => {
               toast.promise(
                 new Promise(r => setTimeout(r, 500)),
                 { loading: 'Opening user form...', success: 'Ready', error: 'Failed' }
               )
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-80"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            <Plus size={13} /> Create User
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[200px]"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <Search size={14} style={{ color: 'var(--text-secondary)' }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="bg-transparent text-sm text-white placeholder:text-gray-400/70 outline-none flex-1 font-medium"
          />
          {search && <button onClick={() => setSearch('')}><X size={13} style={{ color: 'var(--text-secondary)' }} /></button>}
        </div>
        <FilterChip label="Role" options={ROLES} value={roleFilter} onChange={setRoleFilter} />
        <FilterChip label="Department" options={DEPARTMENTS} value={deptFilter} onChange={setDeptFilter} />
        <FilterChip label="Status" options={STATUSES} value={statusFilter} onChange={setStatusFilter} />
      </div>

      {/* Bulk actions */}
      {selected.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl mb-4"
          style={{ background: '#2A1F4A', border: '1px solid rgba(124,58,237,0.35)' }}>
          <span className="text-xs font-bold text-violet-300">{selected.length} selected</span>
          <div className="h-3 w-px" style={{ background: '#4C1D95' }} />
          <button className="text-xs font-medium text-gray-500 hover:text-white transition-colors">Suspend</button>
          <button className="text-xs font-medium text-red-400 hover:text-red-300 transition-colors">Delete</button>
          <button className="text-xs font-medium text-gray-500 hover:text-white transition-colors">Reset Password</button>
          <button onClick={() => setSelected([])} className="ml-auto"><X size={14} className="text-gray-400" /></button>
        </motion.div>
      )}

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th className="py-3 px-4 text-left">
                <input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0}
                  onChange={toggleAll} className="w-3.5 h-3.5 accent-violet-600" />
              </th>
              {['Name', 'Role', 'Department', 'Status', 'Last Active', 'Actions'].map(h => (
                <th key={h} className="py-3 px-4 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => {
              const RIcon = roleIcon[user.role] ?? Users;
              return (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="transition-colors hover:bg-white/[0.03]"
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}
                >
                  <td className="py-3 px-4">
                    <input type="checkbox" checked={selected.includes(user.id)} onChange={() => toggle(user.id)}
                      className="w-3.5 h-3.5 accent-violet-600" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-[11px] font-bold shrink-0">
                        {user.avatar}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                        <p className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${roleColor[user.role]}`}>
                      <RIcon size={11} />
                      {user.role}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-gray-500">{user.dept}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${statusColor[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{user.lastActive}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="relative">
                      <button onClick={() => setActionMenu(actionMenu === user.id ? null : user.id)}
                        className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                        <MoreHorizontal size={15} />
                      </button>
                      <AnimatePresence>
                        {actionMenu === user.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.1 }}
                            className="absolute right-0 top-full mt-1 w-44 rounded-xl z-20 shadow-2xl overflow-hidden"
                            style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                          >
                            {[
                              { icon: Edit3, label: 'Edit user', color: 'text-gray-500' },
                              { icon: ShieldOff, label: 'Suspend user', color: 'text-amber-400' },
                              { icon: RefreshCw, label: 'Reset password', color: 'text-sky-400' },
                              { icon: Trash2, label: 'Delete user', color: 'text-red-400' },
                            ].map(a => (
                              <button key={a.label} onClick={(e) => { e.stopPropagation(); setActionMenu(null); toast.success(`${a.label} successfully.`); }}
                                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-colors hover:bg-white/5 ${a.color}`}>
                                <a.icon size={13} /> {a.label}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>No users match your filters</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminUsers;
