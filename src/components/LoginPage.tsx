import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Mail, Lock, Eye, EyeOff, GraduationCap, BookOpen, Users, ShieldCheck, Sun, Moon,
  BarChart3, Calendar, ClipboardList, Award, TrendingUp
} from 'lucide-react';
import logo from '../assets/logo.png';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

type Role = 'student' | 'teacher' | 'parent' | 'admin';

interface RoleData {
  id: Role;
  label: string;
  description: string;
  icon: React.ElementType;
}

const ROLES: RoleData[] = [
  { id: 'student', label: 'Student', description: 'Access courses and assignments', icon: GraduationCap },
  { id: 'teacher', label: 'Teacher', description: 'Manage classes and students', icon: BookOpen },
  { id: 'parent', label: 'Parent', description: 'Track academic progress', icon: Users },
  { id: 'admin', label: 'Admin', description: 'Manage institution systems', icon: ShieldCheck },
];

// ── Floating UI card data ────────────────────────────────────────────────────
const FLOAT_CARDS = [
  {
    id: 1, x: '8%', y: '18%', delay: 0, duration: 10, range: 14,
    parallax: 0.04,
    content: (
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
          <BarChart3 size={14} className="text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Avg Score</p>
          <p className="text-base font-extrabold text-white leading-none">87.4%</p>
        </div>
        <div className="ml-2 text-emerald-300 text-[10px] font-bold">↑ 3.2%</div>
      </div>
    ),
  },
  {
    id: 2, x: '55%', y: '10%', delay: 1.5, duration: 12, range: 10,
    parallax: 0.06,
    content: (
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <Calendar size={11} className="text-white/70" />
          <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest">Today's Schedule</p>
        </div>
        <div className="space-y-1">
          {['CS-301 · 9:00 AM', 'Math · 11:30 AM'].map(s => (
            <div key={s} className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-violet-300" />
              <span className="text-[10px] font-semibold text-white/80">{s}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 3, x: '62%', y: '60%', delay: 3, duration: 9, range: 12,
    parallax: 0.05,
    content: (
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
          <TrendingUp size={14} className="text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Attendance</p>
          <p className="text-base font-extrabold text-white leading-none">94.1%</p>
        </div>
      </div>
    ),
  },
  {
    id: 4, x: '5%', y: '65%', delay: 2, duration: 11, range: 10,
    parallax: 0.035,
    content: (
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <ClipboardList size={11} className="text-white/70" />
          <p className="text-[9px] font-bold text-white/60 uppercase tracking-widest">Assignments</p>
        </div>
        <div className="flex items-end gap-1 h-8">
          {[5, 8, 6, 10, 7, 9, 11].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-white/30" style={{ height: `${(h / 11) * 100}%` }} />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 5, x: '30%', y: '82%', delay: 4, duration: 13, range: 8,
    parallax: 0.025,
    content: (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-violet-400/50 flex items-center justify-center">
          <Award size={12} className="text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-white/80">Top Performer</p>
          <p className="text-[9px] text-white/50">Sara K. — 98.2%</p>
        </div>
      </div>
    ),
  },
];

// ── Floating card component ───────────────────────────────────────────────────
const FloatingCard: React.FC<{
  card: typeof FLOAT_CARDS[number];
  mouseX: number;
}> = ({ card, mouseX }) => {
  return (
    <motion.div
      className="absolute select-none pointer-events-none"
      style={{ left: card.x, top: card.y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: mouseX * card.parallax * -60,
        y: [0, -card.range, 0, -card.range * 0.6, 0],
      }}
      transition={{
        opacity: { duration: 0.8, delay: 0.5 + card.delay * 0.3 },
        scale: { duration: 0.6, delay: 0.5 + card.delay * 0.3 },
        x: { duration: 0.8, ease: 'easeOut' },
        y: {
          duration: card.duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: card.delay,
        },
      }}
    >
      <div className="px-3 py-2.5 rounded-xl backdrop-blur-md border border-white/15 bg-white/10 shadow-lg min-w-[120px]">
        {card.content}
      </div>
    </motion.div>
  );
};

// ── Animated ellipsis dots component ─────────────────────────────────────────
const AnimatedDots: React.FC = () => {
  return (
    <span className="inline-flex gap-[2px] items-end ml-0.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="inline-block w-[3px] h-[3px] rounded-full bg-current"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.18,
          }}
        />
      ))}
    </span>
  );
};

// ── Main component ───────────────────────────────────────────────────────────
const LoginPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeRole, setActiveRole] = useState<Role | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Cursor glow & parallax
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const [mouseNorm, setMouseNorm] = useState({ x: 0.5, y: 0.5 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = leftPanelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    setMouseNorm({ x: rx * 2 - 1, y: ry * 2 - 1 });
    setGlowPos({ x: rx * 100, y: ry * 100 });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!activeRole) {
      toast.error('Please select a workspace role.');
      setError('Please select a workspace role.');
      return;
    }

    setIsLoading(true);

    const routes: Record<Role, string> = {
      student: '/student/home', teacher: '/teacher/home',
      parent: '/parent/home', admin: '/admin/dashboard',
    };

    // Simulate authentication API call
    await new Promise((resolve) => setTimeout(resolve, 2200));

    setIsLoading(false);
    navigate(routes[activeRole]);
  };

  // Page-load: stagger entrance
  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <div
      className="h-screen flex lg:overflow-hidden font-['Inter',sans-serif] selection:bg-purple-100/50 relative"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* ── Keyframe animations ──────────────────────────────────────────────── */}
      <style>{`
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50%       { opacity: 0.75; transform: scale(1.06); }
        }
        @keyframes shimmerSweep {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes progressBar {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

      {/* Logo (Extreme Top Left) */}
      <motion.div
        className="absolute top-4 left-4 lg:top-5 lg:left-5 z-50"
        initial={{ opacity: 0, y: -3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <img src={logo} alt="EdSync Logo" className="h-10 lg:h-12 transition-all duration-500 hover:brightness-110 object-contain" />
      </motion.div>

      {/* ── LEFT PANEL ────────────────────────────────────────────────────── */}
      <div
        ref={leftPanelRef}
        onMouseMove={handleMouseMove}
        className="hidden lg:flex lg:w-1/2 relative flex-col justify-center items-center px-16 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #3B0A57 0%, #4C1D95 50%, #6D28D9 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradientShift 25s ease infinite',
        }}
      >
        {/* Cursor glow */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 280px at ${glowPos.x}% ${glowPos.y}%, rgba(167,139,250,0.18) 0%, transparent 70%)`,
          }}
        />

        {/* Ambient orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute w-96 h-96 rounded-full opacity-[0.07]"
            style={{ background: 'radial-gradient(circle, #A78BFA, transparent)', top: '-10%', right: '-10%' }}
            animate={{ scale: [1, 1.12, 1], rotate: [0, 20, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-64 h-64 rounded-full opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #818CF8, transparent)', bottom: '-5%', left: '-5%' }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          />
        </div>

        {/* Floating feature cards */}
        {FLOAT_CARDS.map(card => (
          <FloatingCard key={card.id} card={card} mouseX={mouseNorm.x} />
        ))}

        {/* Hero text */}
        <div className="relative z-20 max-w-lg text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="text-[48px] xl:text-[52px] font-bold text-white leading-tight tracking-[-0.03em] mb-4"
          >
            Welcome to EDSYNC
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="text-base text-purple-100/70 leading-relaxed font-medium max-w-sm"
          >
            The unified platform for modern academic collaboration.
            Manage courses, track performance, and connect in one intelligent ecosystem.
          </motion.p>
        </div>

        {/* Bottom dashboard preview */}
        <motion.div
          className="absolute inset-x-0 bottom-[-5%] h-[45%] pointer-events-none select-none opacity-30 blur-[1px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 0.3, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B0A57] via-transparent to-transparent z-10" />
          <div className="mx-auto w-[80%] transform rotate-[-3deg] translate-y-6">
            <div className="bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[2rem] p-8 h-80 shadow-2xl">
              <div className="flex justify-between items-center mb-10">
                <div className="flex gap-4">
                  <div className="h-3 w-20 bg-white/30 rounded-full" />
                  <div className="h-3 w-12 bg-white/20 rounded-full" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-full bg-white/10 border border-white/20" />
                  <div className="h-8 w-8 rounded-full bg-white/10 border border-white/20" />
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-end gap-3 h-32 px-4">
                  {[40, 75, 50, 90, 60, 85, 45, 70, 55, 80].map((h, i) => (
                    <div key={i} className="flex-1 bg-white/30 rounded-t-xl" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4 px-4">
                  <div className="h-4 w-full bg-white/20 rounded-full" />
                  <div className="h-4 w-1/2 bg-white/10 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── RIGHT PANEL ───────────────────────────────────────────────────── */}
      <motion.div
        className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-0 relative overflow-y-auto lg:overflow-hidden h-full"
        style={{ background: 'var(--sidebar-bg)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="absolute top-5 right-5 p-2 rounded-xl transition-colors hover:scale-105 z-20"
          style={{ color: 'var(--text-secondary)', background: 'var(--surface-raised)' }}
          title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          disabled={isLoading}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <motion.div
          className="w-full max-w-[420px] flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Heading */}
          <motion.div variants={itemVariants} className="w-full space-y-1 mb-6 text-center lg:text-left">
            <h2 className="text-[28px] font-bold tracking-tight transition-colors duration-150" style={{ color: 'var(--text-primary)' }}>Sign in to EDSYNC</h2>
            <p className="text-sm font-medium transition-colors duration-150" style={{ color: 'var(--text-secondary)' }}>Choose your workspace role.</p>
          </motion.div>

          {/* Role Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-4 w-full mb-6"
            role="radiogroup"
            aria-label="Select workspace role"
          >
            {ROLES.map((role, idx) => {
              const isSelected = activeRole === role.id;
              return (
                <motion.button
                  key={role.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  disabled={isLoading}
                  onClick={() => { if (!isLoading) { setActiveRole(role.id); setError(null); } }}
                  onKeyDown={(e) => {
                    if (isLoading) return;
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveRole(role.id); setError(null);
                    }
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                      e.preventDefault();
                      const next = ROLES[(idx + 1) % ROLES.length];
                      setActiveRole(next.id); setError(null);
                    }
                    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                      e.preventDefault();
                      const prev = ROLES[(idx - 1 + ROLES.length) % ROLES.length];
                      setActiveRole(prev.id); setError(null);
                    }
                  }}
                  whileHover={!isLoading ? { y: -2, transition: { duration: 0.13, ease: [0.4, 0, 0.2, 1] } } : {}}
                  whileTap={!isLoading ? { scale: 0.97 } : {}}
                  className={`flex flex-col gap-2 p-4 rounded-xl text-left transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 relative overflow-hidden ${isLoading ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  style={{
                    border: isSelected ? '1px solid #7C3AED' : '1px solid var(--border-color)',
                    background: isSelected ? 'rgba(124,58,237,0.08)' : 'var(--card-bg)',
                    boxShadow: isLoading && isSelected
                      ? '0 0 0 3px rgba(124,58,237,0.14), 0 0 18px rgba(124,58,237,0.18)'
                      : isSelected
                        ? '0 0 0 3px rgba(124,58,237,0.10), 0 4px 14px rgba(124,58,237,0.10)'
                        : '0 1px 2px rgba(0,0,0,0.04)',
                    opacity: isLoading && !isSelected ? 0.5 : 1,
                  }}
                >
                  {/* Breathing glow behind selected card when loading */}
                  {isLoading && isSelected && (
                    <div
                      className="absolute inset-0 rounded-xl pointer-events-none"
                      style={{
                        background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.18) 0%, transparent 70%)',
                        animation: 'breathe 3s ease-in-out infinite',
                      }}
                    />
                  )}

                  {/* Icon container */}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-150 shrink-0"
                    style={{
                      background: isSelected ? '#7C3AED' : 'var(--surface-raised)',
                      transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    }}
                  >
                    <role.icon
                      size={16}
                      className="transition-colors duration-150"
                      style={{ color: isSelected ? '#FFFFFF' : 'var(--text-secondary)' }}
                    />
                  </div>

                  {/* Text */}
                  <div>
                    <h3
                      className="text-[13px] font-bold leading-none transition-colors duration-150"
                      style={{ color: isSelected ? '#7C3AED' : 'var(--text-primary)' }}
                    >
                      {role.label}
                    </h3>
                    <p className="text-[11px] font-medium leading-snug mt-1.5 transition-colors duration-150" style={{ color: 'var(--text-secondary)' }}>
                      {role.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Form */}
          <motion.form variants={itemVariants} onSubmit={handleSubmit} className="w-full space-y-4">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3 bg-red-50 border border-red-100 rounded-lg text-[11px] font-bold text-red-600 text-center overflow-hidden"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3">
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-purple-600 transition-colors duration-150" style={{ color: 'var(--text-secondary)' }}>
                  <Mail size={16} />
                </div>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  disabled={isLoading}
                  className="w-full h-11 pl-11 pr-4 border rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-purple-600/10 focus:border-purple-600 transition-all duration-150 font-medium placeholder-opacity-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
              </div>

              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-purple-600 transition-colors duration-150" style={{ color: 'var(--text-secondary)' }}>
                  <Lock size={16} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  disabled={isLoading}
                  className="w-full h-11 pl-11 pr-11 border rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-purple-600/10 focus:border-purple-600 transition-all duration-150 font-medium placeholder-opacity-50 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: 'var(--input-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
                <button
                  type="button" onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors hover:brightness-125 disabled:opacity-40"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-0.5">
              <label className={`flex items-center gap-2 group ${isLoading ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer'}`}>
                <input type="checkbox" disabled={isLoading} className="w-3.5 h-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-600 transition-all" />
                <span className="text-[11px] font-semibold group-hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>Remember me</span>
              </label>
              <a href="#" className={`text-[11px] font-bold text-purple-600 hover:text-purple-800 transition-colors ${isLoading ? 'opacity-40 pointer-events-none' : ''}`}>Forgot Password?</a>
            </div>

            {/* Button area with ambient glow when loading */}
            <div className="relative mt-2">
              {/* Breathing glow beneath button */}
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute -inset-3 rounded-2xl pointer-events-none"
                    style={{
                      background: 'radial-gradient(ellipse at center, rgba(109,40,217,0.28) 0%, rgba(124,58,237,0.12) 45%, transparent 72%)',
                      animation: 'breathe 3.5s ease-in-out infinite',
                    }}
                  />
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={!isLoading ? { y: -2, boxShadow: '0 12px 28px rgba(124,58,237,0.35)', transition: { duration: 0.13 } } : {}}
                whileTap={!isLoading ? { scale: 0.98, y: 0 } : {}}
                className="w-full h-11 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-500 text-white rounded-lg font-bold text-[13px] shadow-lg shadow-purple-600/20 relative overflow-hidden flex items-center justify-center gap-2 transition-opacity duration-300"
                style={{
                  backgroundSize: '200% 100%',
                  opacity: isLoading ? 0.82 : 1,
                }}
              >
                {/* Shimmer sweep across button when loading */}
                {isLoading && (
                  <span
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 45%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.18) 55%, transparent 100%)',
                      animation: 'shimmerSweep 2s ease-in-out infinite',
                    }}
                  />
                )}
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10"
                    >
                      Signing you in...
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10"
                    >
                      Sign in to EDSYNC
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Gradient shimmer progress line under button */}
              <div
                className="mt-2 h-[2px] w-full rounded-full overflow-hidden"
                style={{
                  background: isLoading ? 'rgba(124,58,237,0.10)' : 'transparent',
                  transition: 'background 0.4s',
                }}
              >
                <AnimatePresence>
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="h-full w-full relative overflow-hidden"
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          background: 'linear-gradient(90deg, transparent 0%, #7C3AED 30%, #A78BFA 50%, #6366F1 70%, transparent 100%)',
                          animation: 'progressBar 1.6s ease-in-out infinite',
                          boxShadow: '0 0 6px rgba(124,58,237,0.5)',
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Status text with animated dots */}
              <AnimatePresence>
                {isLoading && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                    className="text-center text-[11px] font-medium mt-2 flex items-center justify-center gap-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Authenticating your workspace
                    <AnimatedDots />
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>

          {/* SSO */}
          <motion.div variants={itemVariants} className="w-full pt-6">
            <div className="flex items-center gap-3 text-[10px] font-bold mb-4" style={{ color: 'var(--text-muted)' }}>
              <div className="h-px flex-1" style={{ background: 'var(--border-color)' }} />
              <span className="tracking-widest">OR CONTINUE WITH</span>
              <div className="h-px flex-1" style={{ background: 'var(--border-color)' }} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <motion.button
                type="button"
                disabled={isLoading}
                whileHover={!isLoading ? { y: -1, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: { duration: 0.12 } } : {}}
                className={`flex items-center justify-center gap-2 h-10 border rounded-lg font-bold text-[13px] transition-all ${isLoading ? 'opacity-40 cursor-not-allowed' : 'hover:brightness-95 dark:hover:brightness-110 cursor-pointer'}`}
                style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.9 0 3.53.66 4.87 1.92l3.65-3.65c-2.31-2.15-5.35-3.45-8.52-3.45C7.22 0 3.19 2.42 1.07 6.07l4.13 3.21C6.2 6.85 8.9 5.04 12 5.04z" />
                  <path fill="#4285F4" d="M23.64 12.2c0-.86-.07-1.7-.22-2.52H12v4.77h6.52c-.28 1.51-1.13 2.78-2.42 3.65l3.92 3.03c2.29-2.11 3.62-5.22 3.62-8.93z" />
                  <path fill="#FBBC05" d="M5.2 14.5c-.27-.8-.42-1.66-.42-2.5 0-.84.15-1.7.42-2.5L1.07 6.27C.38 7.97 0 9.85 0 11.8c0 1.95.38 3.83 1.07 5.53l4.13-3.03z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.92-3.03c-1.11.74-2.53 1.18-4.02 1.18-3.1 0-5.8-1.81-6.8-4.43l-4.13 3.21C3.19 21.58 7.22 24 12 24z" />
                </svg>
                Google
              </motion.button>
              <motion.button
                type="button"
                disabled={isLoading}
                whileHover={!isLoading ? { y: -1, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: { duration: 0.12 } } : {}}
                className={`flex items-center justify-center gap-2 h-10 border rounded-lg font-bold text-[13px] transition-all ${isLoading ? 'opacity-40 cursor-not-allowed' : 'hover:brightness-95 dark:hover:brightness-110 cursor-pointer'}`}
                style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#00A4EF" d="M0 0h11.4v11.4H0z" />
                  <path fill="#7FBA00" d="M12.6 0H24v11.4H12.6z" />
                  <path fill="#F25022" d="M0 12.6h11.4V24H0z" />
                  <path fill="#FFB900" d="M12.6 12.6H24V24H12.6z" />
                </svg>
                Microsoft
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
