import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, BookOpen, TrendingUp, Plus, Edit3, Terminal, Briefcase, Settings, Calculator, Globe2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DEPARTMENTS = [
  { id: 1, name: 'Computer Science', head: 'Dr. Ahmed Patel', teachers: 12, students: 1240, courses: 18, avgGpa: 3.4, color: 'from-violet-600 to-purple-600', icon: Terminal },
  { id: 2, name: 'Business Administration', head: 'Ms. Fatima Malik', teachers: 8, students: 890, courses: 12, avgGpa: 3.2, color: 'from-sky-600 to-blue-600', icon: Briefcase },
  { id: 3, name: 'Engineering', head: 'Mr. Raj Kumar', teachers: 15, students: 1050, courses: 22, avgGpa: 3.1, color: 'from-emerald-600 to-green-600', icon: Settings },
  { id: 4, name: 'Mathematics', head: 'Prof. Li Wei', teachers: 9, students: 410, courses: 14, avgGpa: 3.5, color: 'from-amber-600 to-orange-600', icon: Calculator },
  { id: 5, name: 'Social Sciences', head: 'Prof. Carlos Ramos', teachers: 7, students: 628, courses: 10, avgGpa: 3.3, color: 'from-pink-600 to-rose-600', icon: Globe2 },
];

const AdminDepartments: React.FC = () => (
  <div className="p-6 max-w-[1400px] mx-auto">
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-xl font-bold text-white">Departments</h2>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{DEPARTMENTS.length} academic departments</p>
      </div>
      <button 
        onClick={() => {
          toast.promise(
            new Promise(resolve => setTimeout(resolve, 800)),
            { loading: 'Opening department form...', success: 'Ready to create department', error: 'Error' }
          );
        }}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white hover:opacity-80"
        style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
        <Plus size={12} /> New Department
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
      {DEPARTMENTS.map((d, i) => (
        <motion.div key={d.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
          className="rounded-2xl overflow-hidden group hover:scale-[1.01] transition-transform cursor-default"
          style={{ border: '1px solid var(--border-color)' }}>
          <div className={`h-2 bg-gradient-to-r ${d.color}`} />
          <div className="p-5" style={{ background: 'var(--card-bg)' }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-[10px] bg-[#16161F] text-[#A1A1AA] group-hover:text-purple-500 transition-colors shrink-0 flex items-center justify-center">
                  <d.icon size={22} className="stroke-[1.5]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mt-0.5 leading-tight">{d.name}</h3>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Head: {d.head}</p>
                </div>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toast.success(`Editing ${d.name}`);
                }}
                className="p-1.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors opacity-0 group-hover:opacity-100 shrink-0">
                <Edit3 size={13} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Users, label: 'Teachers', value: d.teachers, color: 'text-sky-400' },
                { icon: BookOpen, label: 'Courses', value: d.courses, color: 'text-violet-400' },
                { icon: Building2, label: 'Students', value: d.students.toLocaleString(), color: 'text-emerald-400' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="text-center p-2 rounded-xl" style={{ background: 'var(--border-color)' }}>
                  <Icon size={14} className={`${color} mx-auto mb-1`} />
                  <p className="text-sm font-bold text-white">{value}</p>
                  <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <TrendingUp size={12} className="text-emerald-400" />
                <span className="text-xs font-bold text-emerald-400">Avg GPA: {d.avgGpa}</span>
              </div>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full text-emerald-400 bg-emerald-500/10">Active</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Summary Table */}
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
      className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
      <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
        <h3 className="text-sm font-bold text-white">Department Summary</h3>
      </div>
      <table className="w-full">
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
            {['Department', 'Head', 'Faculty', 'Students', 'Courses', 'Avg GPA'].map(h => (
              <th key={h} className="py-3 px-5 text-left text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DEPARTMENTS.map((d, i) => (
            <tr key={d.id} className="hover:bg-white/[0.03] transition-colors"
              style={{ borderBottom: i < DEPARTMENTS.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
              <td className="py-3 px-5">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${d.color}`} />
                  <span className="text-sm font-medium text-white">{d.name}</span>
                </div>
              </td>
              <td className="py-3 px-5"><span className="text-xs text-gray-500">{d.head}</span></td>
              <td className="py-3 px-5"><span className="text-xs text-gray-500">{d.teachers}</span></td>
              <td className="py-3 px-5"><span className="text-xs text-gray-500">{d.students.toLocaleString()}</span></td>
              <td className="py-3 px-5"><span className="text-xs text-gray-500">{d.courses}</span></td>
              <td className="py-3 px-5"><span className="text-xs font-bold text-violet-400">{d.avgGpa}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  </div>
);

export default AdminDepartments;
