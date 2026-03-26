import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Home, LayoutDashboard, BookOpen, Calendar, Users,
  ClipboardCheck, FileText, Award, Megaphone, MessageSquare,
  FileQuestion, FolderOpen, TrendingUp, LogOut, Menu, X,
  ChevronLeft, ChevronRight, Bell, Search, Settings, Sun, Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import edsync from '../assets/edsync.png';
import { useTheme } from '../context/ThemeContext';

// ── Nav groups ──────────────────────────────────────────────────────────────
const navGroups = [
  {
    label: 'Main',
    items: [
      { path: '/teacher/home', label: 'Home', icon: Home },
      { path: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Teaching',
    items: [
      { path: '/teacher/courses', label: 'Courses', icon: BookOpen },
      { path: '/teacher/students', label: 'Students', icon: Users },
      { path: '/teacher/assignments', label: 'Assignments', icon: FileText },
      { path: '/teacher/schedule', label: 'Schedule', icon: Calendar },
      { path: '/teacher/materials', label: 'Materials', icon: FolderOpen },
    ],
  },
  {
    label: 'Academic',
    items: [
      { path: '/teacher/attendance', label: 'Attendance', icon: ClipboardCheck },
      { path: '/teacher/results', label: 'Grading', icon: Award },
      { path: '/teacher/analytics', label: 'Analytics', icon: TrendingUp },
    ],
  },
  {
    label: 'Communication',
    items: [
      { path: '/teacher/messages', label: 'Messages', icon: MessageSquare },
      { path: '/teacher/announcements', label: 'Announcements', icon: Megaphone },
      { path: '/teacher/requests', label: 'Requests', icon: FileQuestion },
    ],
  },
];

const allNavItems = navGroups.flatMap(g => g.items);

// ── Sidebar Nav Item ─────────────────────────────────────────────────────────
const SidebarItem: React.FC<{
  path: string; label: string; Icon: React.ElementType;
  collapsed: boolean; onClick: () => void;
}> = ({ path, label, Icon, collapsed, onClick }) => (
  <NavLink
    to={path}
    onClick={onClick}
    title={collapsed ? label : ''}
    className={({ isActive }) =>
      `relative flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)] group text-sm font-medium
       ${isActive
         ? 'bg-brand-dark1/10 text-brand-dark1 shadow-inner border-l-[3px] border-brand-dark1 dark:border-[#7C3AED]'
         : 'text-gray-500 hover:bg-gray-100/80 hover:text-gray-800 dark:text-[var(--text-secondary)] dark:hover:bg-transparent dark:hover:text-[var(--text-primary)]'
       }
       ${collapsed ? 'justify-center' : ''}
       active:scale-[0.98]
      `
    }
  >
    {({ isActive }) => (
      <>
        {isActive && (
          <motion.span layoutId="active-indicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-transparent rounded-r" />
        )}
        <Icon size={18} className={`shrink-0 sidebar-icon-interaction ${isActive ? 'text-brand-dark1' : 'text-gray-400 group-hover:text-gray-700'}`} />
        {!collapsed && <span className="truncate">{label}</span>}
      </>
    )}
  </NavLink>
);

// ── Component ────────────────────────────────────────────────────────────────
const TeacherLayout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMobile = () => setIsMobileOpen(false);
  const expanded = isMobileOpen || !isCollapsed;

  const pageTitle = allNavItems.find(i => i.path === location.pathname)?.label
    ?? (location.pathname.includes('profile') ? 'Profile' : 'Teacher Portal');

  return (
    <div className="flex h-screen bg-neutral-offWhite overflow-hidden font-sans" style={{ background: 'var(--bg-primary)' }}>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* ── SIDEBAR ── */}
      <motion.aside
        initial={false}
        animate={{ 
          transform: isMobileOpen ? 'translateX(0)' : (isCollapsed ? 'translateX(0)' : 'translateX(0)'),
          width: expanded ? 240 : 68 
        }}
        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed lg:static inset-y-0 left-0 z-50 border-r shadow-xl lg:shadow-sm flex flex-col overflow-hidden will-change-[width]
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200`}
        style={{ minWidth: expanded ? 240 : 68, background: 'var(--sidebar-bg)', borderColor: 'var(--border-subtle)' }}
      >
        {/* Header */}
        <div className={`h-14 flex items-center border-b border-gray-100 shrink-0 ${expanded ? 'px-4 justify-between' : 'justify-center'}`}>
          {expanded ? (
            <div className="flex items-center gap-2.5">
              <img src={edsync} alt="EdSync" className="h-7 w-7 object-contain" />
              <span className="font-bold text-base text-gray-800 tracking-tight whitespace-nowrap">EdSync</span>
            </div>
          ) : (
            <img src={edsync} alt="EdSync" className="h-7 w-7 object-contain" />
          )}
          <button onClick={closeMobile} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
            <X size={18} />
          </button>
        </div>

        {/* Collapse toggle — desktop */}
        <div className={`hidden lg:flex items-center border-b border-gray-100 dark:border-[var(--border-subtle)] shrink-0 py-2 ${expanded ? 'px-3 justify-end' : 'justify-center'}`}>
          <button
            onClick={() => setIsCollapsed(v => !v)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-transparent text-gray-400 dark:text-[var(--text-secondary)] hover:text-brand-dark1 dark:hover:text-[var(--text-primary)] transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>

        {/* Profile strip */}
        <div className={`border-b border-gray-50 py-3 px-2 shrink-0`}>
          <button
            onClick={() => { navigate('/teacher/profile'); closeMobile(); }}
            className={`w-full flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition-colors group ${!expanded ? 'justify-center' : ''}`}
            title={!expanded ? 'Profile' : ''}
          >
            <div className="relative shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                PA
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 border-2 border-white rounded-full" />
            </div>
            {expanded && (
              <div className="text-left min-w-0 flex-1">
                <p className="text-xs font-bold text-gray-800 truncate">Prof. Anderson</p>
                <p className="text-[10px] text-gray-400 truncate">Computer Science</p>
              </div>
            )}
          </button>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 space-y-0.5 custom-scrollbar">
          {navGroups.map((group, gi) => (
            <div key={gi} className={gi > 0 ? 'pt-2' : ''}>
              {expanded && (
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 pb-1 pt-1">
                  {group.label}
                </p>
              )}
              {!expanded && gi > 0 && <div className="h-px bg-gray-100 mx-2 my-2" />}
              <div className="space-y-0.5">
                {group.items.map(item => (
                  <SidebarItem
                    key={item.path}
                    path={item.path}
                    label={item.label}
                    Icon={item.icon}
                    collapsed={!expanded}
                    onClick={closeMobile}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-100 p-2 shrink-0">
          <button
            onClick={() => navigate('/')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all text-sm font-medium group ${!expanded ? 'justify-center' : ''}`}
            title={!expanded ? 'Sign Out' : ''}
          >
            <LogOut size={16} className="shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            {expanded && <span>Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
        {/* Top Header */}
        <header className="h-14 flex items-center justify-between px-4 lg:px-6 z-30 sticky top-0 shrink-0"
          style={{ background: 'var(--topbar-bg)', borderBottom: '1px solid var(--border-subtle)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileOpen(true)} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-[var(--text-secondary)]">
              <Menu size={20} />
            </button>
            <h1 className="text-base font-bold text-gray-800 dark:text-[var(--text-primary)] hidden sm:block">{pageTitle}</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center bg-gray-100 rounded-xl px-3 py-1.5 gap-2 border border-transparent focus-within:border-brand-dark1/20 focus-within:bg-white transition-all">
              <Search size={15} className="text-gray-400" />
              <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm w-36 text-gray-700 placeholder-gray-400" />
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-gray-400 hover:text-brand-dark1 transition-colors"
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-brand-dark1 transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>
            <button className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-brand-dark1 transition-colors">
              <Settings size={18} />
            </button>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 relative">
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-[35%] h-[35%] rounded-full bg-indigo-200/15 blur-[100px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[35%] h-[35%] rounded-full bg-blue-200/15 blur-[100px]" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, transform: 'translateY(6px)' }}
                  animate={{ opacity: 1, transform: 'translateY(0)' }}
                  exit={{ opacity: 0, transform: 'translateY(-6px)' }}
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherLayout;