import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Send, Users, GraduationCap, UserCheck, Building2, Paperclip, X, ChevronDown } from 'lucide-react';

const PAST_ANNOUNCEMENTS = [
  { id: 1, title: 'Mid-term Examination Schedule Released', audience: 'All Users', date: 'Mar 5', sent: true },
  { id: 2, title: 'Library Extended Hours - March', audience: 'Students Only', date: 'Mar 3', sent: true },
  { id: 3, title: 'Faculty Meeting Reminder', audience: 'Teachers Only', date: 'Feb 28', sent: true },
  { id: 4, title: 'System Maintenance Window', audience: 'All Users', date: 'Feb 25', sent: true },
];

const AUDIENCE_OPTIONS = [
  { value: 'all', label: 'All Users', icon: Users, color: 'text-violet-400' },
  { value: 'students', label: 'Students Only', icon: GraduationCap, color: 'text-sky-400' },
  { value: 'teachers', label: 'Teachers Only', icon: UserCheck, color: 'text-emerald-400' },
  { value: 'department', label: 'Specific Department', icon: Building2, color: 'text-amber-400' },
];

const AdminAnnouncements: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [audience, setAudience] = useState('all');
  const [audienceOpen, setAudienceOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!title || !description) return;
    setSent(true);
    setTimeout(() => { setSent(false); setTitle(''); setDescription(''); }, 3000);
  };

  const selectedAudience = AUDIENCE_OPTIONS.find(o => o.value === audience);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">Announcements</h2>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Send institution-wide communications</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Compose Panel */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="xl:col-span-3 rounded-2xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
              <Megaphone size={15} className="text-white" />
            </div>
            <h3 className="text-sm font-bold text-white">New Announcement</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest mb-2 block" style={{ color: 'var(--text-secondary)' }}>Title</label>
              <input
                value={title} onChange={e => setTitle(e.target.value)}
                placeholder="Announcement title..."
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all font-medium placeholder:text-gray-400/60"
                style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = '#7C3AED'}
                onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest mb-2 block" style={{ color: 'var(--text-secondary)' }}>Message</label>
              <textarea
                value={description} onChange={e => setDescription(e.target.value)}
                placeholder="Write your announcement..."
                rows={5}
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none resize-none font-medium placeholder:text-gray-400/60"
                style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}
                onFocus={e => e.target.style.borderColor = '#7C3AED'}
                onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest mb-2 block" style={{ color: 'var(--text-secondary)' }}>Target Audience</label>
              <div className="relative">
                <button
                  onClick={() => setAudienceOpen(v => !v)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-white transition-colors"
                  style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)' }}
                >
                  <div className="flex items-center gap-2">
                    {selectedAudience && <selectedAudience.icon size={15} className={selectedAudience.color} />}
                    {selectedAudience?.label}
                  </div>
                  <ChevronDown size={14} style={{ color: 'var(--text-secondary)' }} />
                </button>
                {audienceOpen && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 mt-1 rounded-xl z-10 overflow-hidden shadow-2xl"
                    style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
                    {AUDIENCE_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => { setAudience(opt.value); setAudienceOpen(false); }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-all hover:bg-white/5 text-left ${opt.value === audience ? 'text-violet-400' : 'text-gray-500'}`}>
                        <opt.icon size={14} className={opt.color} />
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-gray-500 hover:bg-white/5 transition-colors"
                style={{ border: '1px solid var(--border-color)' }}>
                <Paperclip size={13} /> Attach File
              </button>
              <button
                onClick={handleSend}
                disabled={!title || !description}
                className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white transition-all hover:opacity-80 disabled:opacity-30 disabled:cursor-not-allowed ml-auto"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
                <Send size={13} /> Send Announcement
              </button>
            </div>

            {sent && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10">
                ✓ Announcement sent successfully!
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Past Announcements */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="xl:col-span-2 rounded-2xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <h3 className="text-sm font-bold text-white mb-4">Recent Announcements</h3>
          <div className="space-y-2">
            {PAST_ANNOUNCEMENTS.map((a) => (
              <div key={a.id} className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
                style={{ border: '1px solid var(--border-color)' }}>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-white leading-snug">{a.title}</p>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-white shrink-0">
                    <X size={12} />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md text-violet-400 bg-violet-500/10 font-bold">{a.audience}</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{a.date}</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md font-bold ml-auto">Sent</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminAnnouncements;
