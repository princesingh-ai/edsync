import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, Shield, Mail, Palette, ChevronRight, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const SECTIONS = [
  { id: 'institution', label: 'Institution Details', icon: Building2 },
  { id: 'academic', label: 'Academic Year', icon: Calendar },
  { id: 'permissions', label: 'User Permissions', icon: Shield },
  { id: 'email', label: 'Email Notifications', icon: Mail },
  { id: 'theme', label: 'Theme Settings', icon: Palette },
];

const notifOptions = [
  { id: 'n1', label: 'New user registration', desc: 'Notify admin when a new user joins', enabled: true },
  { id: 'n2', label: 'Assignment submissions', desc: 'Send digest of daily submissions', enabled: false },
  { id: 'n3', label: 'Schedule conflicts', desc: 'Immediate alert on conflicts', enabled: true },
  { id: 'n4', label: 'System maintenance', desc: 'Maintenance window reminders', enabled: true },
  { id: 'n5', label: 'Low attendance alerts', desc: 'When student attendance < 75%', enabled: false },
];

const Toggle: React.FC<{ enabled: boolean; onChange: () => void }> = ({ enabled, onChange }) => (
  <button onClick={onChange}
    className={`relative w-9 h-5 rounded-full transition-colors duration-200 ${enabled ? 'bg-violet-600' : 'bg-gray-300 dark:bg-[#1E1E2A]'}`}>
    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${enabled ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
  </button>
);

const AdminSettings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('institution');
  const [notifications, setNotifications] = useState(notifOptions);
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const toggleNotif = (id: string) => setNotifications(ns => ns.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">System Settings</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Configure your institution's platform</p>
        </div>
        <button onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all ${saved ? 'bg-emerald-600' : ''}`}
          style={saved ? {} : { background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
          {saved ? <><Check size={13} /> Saved!</> : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl p-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', height: 'fit-content' }}>
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5
                ${activeSection === s.id ? 'bg-violet-600/15 text-violet-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
              <div className="flex items-center gap-2.5">
                <s.icon size={15} />
                {s.label}
              </div>
              <ChevronRight size={13} className={activeSection === s.id ? 'text-violet-400' : 'text-gray-300'} />
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div key={activeSection} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="xl:col-span-3 rounded-2xl p-6 space-y-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>

          {activeSection === 'institution' && (
            <>
              <h3 className="text-sm font-bold text-white">Institution Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Institution Name', placeholder: 'EdSync University', val: 'EdSync University' },
                  { label: 'Institution Code', placeholder: 'EDSU-001', val: 'EDSU-001' },
                  { label: 'Admin Email', placeholder: 'admin@edsync.io', val: 'admin@edsync.io' },
                  { label: 'Contact Number', placeholder: '+1 555-0000', val: '+1 555-0100' },
                  { label: 'Website', placeholder: 'https://...', val: 'https://edsync.io' },
                  { label: 'Address', placeholder: 'Street, City, Country', val: '123 Campus Drive, New York' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="text-[11px] font-bold uppercase tracking-widest mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>{f.label}</label>
                    <input defaultValue={f.val} placeholder={f.placeholder}
                      className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none font-medium"
                      style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}
                      onFocus={e => e.target.style.borderColor = '#7C3AED'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-color)'} />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === 'academic' && (
            <>
              <h3 className="text-sm font-bold text-white">Academic Year Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Academic Year', val: '2023–2024' },
                  { label: 'Current Semester', val: 'Spring 2024' },
                  { label: 'Semester Start', val: '2024-01-15' },
                  { label: 'Semester End', val: '2024-05-30' },
                  { label: 'Exam Period Start', val: '2024-05-15' },
                  { label: 'Exam Period End', val: '2024-05-28' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="text-[11px] font-bold uppercase tracking-widest mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>{f.label}</label>
                    <input defaultValue={f.val}
                      className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none font-medium"
                      style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}
                      onFocus={e => e.target.style.borderColor = '#7C3AED'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-color)'} />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === 'email' && (
            <>
              <h3 className="text-sm font-bold text-white">Email Notification Settings</h3>
              <div className="space-y-3">
                {notifications.map(n => (
                  <div key={n.id} className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}>
                    <div>
                      <p className="text-sm font-semibold text-white">{n.label}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{n.desc}</p>
                    </div>
                    <Toggle enabled={n.enabled} onChange={() => toggleNotif(n.id)} />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === 'theme' && (
            <>
              <h3 className="text-sm font-bold text-white">Theme Settings</h3>
              <p className="text-xs mt-0.5 mb-5" style={{ color: 'var(--text-secondary)' }}>
                Choose the visual appearance for the entire EDSYNC platform.
              </p>
              <div className="grid grid-cols-2 gap-4 max-w-sm">
                {([
                  { id: 'light' as const, label: 'Light Mode', bgPreview: '#F6F7FB', previewCard: '#FFFFFF', accent: '#7C3AED' },
                  { id: 'dark' as const, label: 'Dark Mode', bgPreview: '#0B0B0F', previewCard: '#16161F', accent: '#7C3AED' },
                ] as const).map(t => (
                  <button key={t.id} onClick={() => setTheme(t.id)}
                    className={`p-4 rounded-xl text-left transition-all ${theme === t.id ? 'ring-2 ring-violet-500' : ''}`}
                    style={{ background: 'var(--input-bg)', border: `1px solid ${theme === t.id ? '#7C3AED' : 'var(--border-color)'}` }}>
                    <div className="h-16 rounded-lg mb-3 p-2 flex flex-col gap-1.5" style={{ background: t.bgPreview }}>
                      <div className="h-2.5 w-full rounded-sm" style={{ background: t.previewCard, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }} />
                      <div className="h-2.5 w-3/4 rounded-sm" style={{ background: t.previewCard, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }} />
                      <div className="mt-auto flex justify-end">
                        <div className="w-4 h-4 rounded" style={{ background: t.accent }} />
                      </div>
                    </div>
                    <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{t.label}</p>
                    {theme === t.id && <p className="text-[10px] text-violet-400 mt-0.5 flex items-center justify-center gap-1"><Check size={10} /> Active</p>}
                  </button>
                ))}
              </div>
            </>
          )}

          {activeSection === 'permissions' && (
            <>
              <h3 className="text-sm font-bold text-white">User Role Permissions</h3>
              <div className="space-y-3">
                {[
                  { role: 'Admin', perms: ['Manage Users', 'Configure System', 'View Analytics', 'Send Announcements', 'Manage Billing'], color: 'text-emerald-400 bg-emerald-500/10' },
                  { role: 'Teacher', perms: ['Manage Courses', 'Grade Assignments', 'View Students', 'Send Announcements'], color: 'text-sky-400 bg-sky-500/10' },
                  { role: 'Student', perms: ['View Courses', 'Submit Assignments', 'View Results'], color: 'text-violet-400 bg-violet-500/10' },
                  { role: 'Parent', perms: ['View Child Performance', 'View Schedule', 'Contact Teachers'], color: 'text-amber-400 bg-amber-500/10' },
                ].map(r => (
                  <div key={r.role} className="p-4 rounded-xl" style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${r.color}`}>{r.role}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {r.perms.map(p => (
                        <span key={p} className="px-2 py-0.5 rounded-md text-[11px] font-medium text-gray-500" style={{ background: 'var(--border-color)' }}>{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminSettings;
