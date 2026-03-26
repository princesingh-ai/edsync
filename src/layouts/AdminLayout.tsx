import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, Building2,
  Calendar, FileText, Megaphone, BarChart3, Settings, CreditCard,
  ScrollText, LogOut, ChevronLeft, ChevronRight, Bell, Search,
  Plus, Zap, Send, X, Menu, Shield, UserCheck, ChevronDown,
  Sun, Moon
} from 'lucide-react';
import logoMini from '../assets/edsync.png';
import { useTheme } from '../context/ThemeContext';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Users',
    items: [
      { path: '/admin/users', label: 'User Management', icon: Users },
      { path: '/admin/students', label: 'Students', icon: GraduationCap },
      { path: '/admin/teachers', label: 'Teachers', icon: UserCheck },
      { path: '/admin/parents', label: 'Parents', icon: Users },
    ],
  },
  {
    label: 'Academic',
    items: [
      { path: '/admin/courses', label: 'Courses', icon: BookOpen },
      { path: '/admin/departments', label: 'Departments', icon: Building2 },
      { path: '/admin/schedule', label: 'Schedule', icon: Calendar },
      { path: '/admin/assignments', label: 'Assignments', icon: FileText },
    ],
  },
  {
    label: 'Communication',
    items: [
      { path: '/admin/announcements', label: 'Announcements', icon: Megaphone },
    ],
  },
  {
    label: 'System',
    items: [
      { path: '/admin/analytics', label: 'Reports & Analytics', icon: BarChart3 },
      { path: '/admin/settings', label: 'System Settings', icon: Settings },
      { path: '/admin/billing', label: 'Billing', icon: CreditCard },
      { path: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
    ],
  },
];

const ALL_NAV_ITEMS = NAV_GROUPS.flatMap(g => g.items);

const QUICK_ACTIONS = [
  { label: 'Create user', icon: Plus, action: '/admin/users' },
  { label: 'Create course', icon: BookOpen, action: '/admin/courses' },
  { label: 'Send announcement', icon: Send, action: '/admin/announcements' },
  { label: 'View reports', icon: BarChart3, action: '/admin/analytics' },
];

// ── Sidebar Nav Item ─────────────────────────────────────────────────────────
const SidebarItem: React.FC<{
  path: string; label: string; Icon: React.ElementType;
  expanded: boolean; onClick: () => void;
}> = ({ path, label, Icon, expanded, onClick }) => (
  <NavLink
    to={path}
    onClick={onClick}
    title={!expanded ? label : ''}
    className={({ isActive }) =>
      `relative flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-150 group text-sm font-medium
       ${isActive
         ? 'bg-violet-600/15 text-violet-400'
         : 'text-[#8B8BA0] hover:bg-white/5 hover:text-white'
       }
       ${!expanded ? 'justify-center' : ''}
       active:scale-[0.98]
      `
    }
  >
    {({ isActive }) => (
      <>
        {isActive && (
          <motion.span layoutId="admin-nav-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-violet-500 rounded-r" />
        )}
        <Icon size={17} className={`shrink-0 transition-transform duration-150 ${isActive ? 'text-violet-400' : 'text-[#8B8BA0] group-hover:text-white group-hover:scale-[1.05]'}`} />
        {expanded && <span className="truncate">{label}</span>}
      </>
    )}
  </NavLink>
);

// ── Admin Layout ─────────────────────────────────────────────────────────────
const AdminLayout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const qaRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const expanded = !isCollapsed || isMobileOpen;
  const closeMobile = () => setIsMobileOpen(false);

  const pageTitle = ALL_NAV_ITEMS.find(i => i.path === location.pathname)?.label ?? 'Admin Portal';

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (qaRef.current && !qaRef.current.contains(e.target as Node)) setShowQuickActions(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const notifications = [
    { id: 1, text: 'New student registration pending approval', time: '2 min ago', dot: 'bg-violet-500' },
    { id: 2, text: 'Course "Data Structures" schedule conflict detected', time: '15 min ago', dot: 'bg-red-500' },
    { id: 3, text: 'Monthly analytics report is ready', time: '1 hr ago', dot: 'bg-green-500' },
    { id: 4, text: 'System backup completed successfully', time: '3 hr ago', dot: 'bg-blue-500' },
  ];

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-primary)', fontFamily: "'Inter', sans-serif" }}>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* ── SIDEBAR ── */}
      <motion.aside
        initial={false}
        animate={{ width: expanded ? 240 : 72 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        className={`admin-sidebar fixed lg:static inset-y-0 left-0 z-50 flex flex-col overflow-hidden will-change-[width]
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200`}
        style={{ background: 'var(--sidebar-bg)', borderRight: '1px solid var(--border-subtle)', minWidth: expanded ? 240 : 72 }}
      >
        {/* Logo */}
        <div className={`h-14 flex items-center shrink-0 border-b ${expanded ? 'px-4 justify-between' : 'justify-center'}`} style={{ borderColor: 'var(--border-subtle)' }}>
          {expanded ? (
            <div className="flex items-center gap-2.5">
              <img src={logoMini} alt="EdSync" className="h-7 w-7 object-contain" />
              <span className="font-bold text-sm text-white tracking-tight whitespace-nowrap">EdSync Admin</span>
            </div>
          ) : (
            <img src={logoMini} alt="EdSync" className="h-7 w-7 object-contain" />
          )}
          <button onClick={closeMobile} className="lg:hidden p-1.5 rounded-lg text-[#8B8BA0] hover:text-white">
            <X size={16} />
          </button>
        </div>

        {/* Collapse toggle — desktop */}
        <div className={`hidden lg:flex items-center border-b py-2 ${expanded ? 'px-3 justify-end' : 'justify-center'}`} style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            onClick={() => setIsCollapsed(v => !v)}
            className="p-1.5 rounded-lg text-[#8B8BA0] hover:text-white hover:bg-white/5 transition-colors"
          >
            {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Admin badge (expanded only) */}
        {expanded && (
          <div className="px-3 pt-4 pb-2 shrink-0">
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shrink-0">
                <Shield size={12} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white truncate">Super Admin</p>
                <p className="text-[10px] text-[#8B8BA0] truncate">admin@edsync.io</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2 px-2 space-y-0" style={{ scrollbarWidth: 'none' }}>
          {NAV_GROUPS.map((group, gi) => (
            <div key={gi} className={gi > 0 ? 'pt-3' : 'pt-1'}>
              {expanded && (
                <p className="text-[10px] font-bold uppercase tracking-widest px-3 pb-1" style={{ color: '#3A3A4A' }}>
                  {group.label}
                </p>
              )}
              {!expanded && gi > 0 && (
                <div className="h-px mx-2 my-2" style={{ background: 'var(--border-subtle)' }} />
              )}
              <div className="space-y-0.5">
                {group.items.map(item => (
                  <SidebarItem
                    key={item.path}
                    path={item.path}
                    label={item.label}
                    Icon={item.icon}
                    expanded={expanded}
                    onClick={closeMobile}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t p-2 shrink-0" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            onClick={() => navigate('/')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all group
              text-[#8B8BA0] hover:bg-red-500/10 hover:text-red-400 ${!expanded ? 'justify-center' : ''}`}
            title={!expanded ? 'Sign Out' : ''}
          >
            <LogOut size={16} className="shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            {expanded && <span>Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* Top Bar */}
        <header className="admin-topbar h-14 flex items-center justify-between px-4 lg:px-6 z-30 shrink-0" style={{ background: 'var(--topbar-bg)', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileOpen(true)} className="lg:hidden p-1.5 rounded-lg text-[#8B8BA0]">
              <Menu size={18} />
            </button>
            <div className="flex items-center gap-2">
              <Shield size={15} className="text-violet-400 hidden sm:block" />
              <h1 className="text-sm font-bold text-white hidden sm:block">{pageTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Global search */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
              <Search size={14} style={{ color: 'var(--text-secondary)' }} />
              <input placeholder="Search..." className="bg-transparent text-sm text-white placeholder:text-[#8B8BA0] outline-none w-44 font-medium"
                style={{ color: 'var(--text-primary)' }} />
              <kbd className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'var(--border-color)', color: 'var(--text-secondary)' }}>⌘K</kbd>
            </div>

            {/* Quick Actions */}
            <div className="relative" ref={qaRef}>
              <button
                onClick={() => { setShowQuickActions(v => !v); setShowNotifications(false); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-80"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
              >
                <Zap size={13} />
                <span className="hidden sm:inline">Quick Actions</span>
                <ChevronDown size={12} />
              </button>
              <AnimatePresence>
                {showQuickActions && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute right-0 top-full mt-2 w-52 rounded-2xl z-50 overflow-hidden shadow-2xl"
                    style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                  >
                    <div className="p-1.5">
                      {QUICK_ACTIONS.map((qa) => (
                        <button
                          key={qa.label}
                          onClick={() => { navigate(qa.action); setShowQuickActions(false); }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#C0C0D0] hover:bg-white/5 hover:text-white transition-all text-left"
                        >
                          <qa.icon size={15} className="text-violet-400 shrink-0" />
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => { setShowNotifications(v => !v); setShowQuickActions(false); }}
                className="relative p-2 rounded-xl transition-colors text-[#8B8BA0] hover:text-white hover:bg-white/5"
              >
                <Bell size={17} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
              </button>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute right-0 top-full mt-2 w-80 rounded-2xl z-50 overflow-hidden shadow-2xl"
                    style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                  >
                    <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
                      <p className="text-sm font-bold text-white">Notifications</p>
                    </div>
                    <div className="divide-y" style={{ '--tw-divide-opacity': 1 } as React.CSSProperties}>
                      {notifications.map(n => (
                        <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer">
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.dot}`} />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#C0C0D0] leading-snug">{n.text}</p>
                            <p className="text-[10px] text-[#8B8BA0] mt-1">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl transition-colors"
              style={{ color: 'var(--text-secondary)' }}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Admin Avatar */}
            <div
              className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:opacity-80 transition-opacity"
              title="Admin Profile"
            >
              A
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="admin-content flex-1 overflow-y-auto" style={{ background: 'var(--bg-primary)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
