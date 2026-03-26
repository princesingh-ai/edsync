import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, Calendar, Book, 
  Shield, Key, Bell, Upload, Download, FileText, 
  Edit2, Award, GraduationCap, Clock, Camera
} from 'lucide-react';
import { useData } from '../../context/DataContext';

// --- Types ---

interface StudentProfile {
  id: string;
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  nationality: string;
  address: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  academic: {
    program: string;
    department: string;
    year: string;
    semester: string;
    rollNo: string;
    enrollmentYear: string;
    advisor: string;
    cgpa: number;
    credits: number;
    attendance: number;
  };
  documents: { name: string; type: string; date: string }[];
}

// (Hardcoded profile data removed — see useData() hook below)

const InfoRow = ({ icon: Icon, label, value, colorClass = "text-gray-500 bg-gray-50" }: { icon: React.ElementType, label: string, value: string, colorClass?: string }) => (
  <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl hover:shadow-md transition-shadow bg-white">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
      <Icon size={20} />
    </div>
    <div className="flex-1">
      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-gray-800">{value}</p>
    </div>
  </div>
);

const StatCard = ({ icon: Icon, label, value, subtext, color }: { icon: React.ElementType, label: string, value: string | number, subtext: string, color: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
    <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 ${color} bg-opacity-10`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <h3 className="text-3xl font-bold text-gray-800 mb-1">{value}</h3>
    <p className="text-sm font-bold text-gray-600 uppercase tracking-wide">{label}</p>
    <p className="text-xs text-gray-400 mt-1">{subtext}</p>
  </div>
);

const StudentProfile: React.FC = () => {
  const { state } = useData();
  const p = state.profile;
  const cgpa = (state.performanceTrends.reduce((acc, t) => acc + t.gpa, 0) / state.performanceTrends.length).toFixed(2);
  const earnedCredits = state.grades.length * 3;

  const documents = [
    { name: 'Student_ID_Card.pdf', type: 'ID Proof', date: '2021-08-15' },
    { name: `${p.semester}_Transcripts.pdf`, type: 'Academic Record', date: '2024-05-20' },
    { name: 'Enrollment_Certificate.pdf', type: 'Certificate', date: '2021-08-10' }
  ];

  const [activeTab, setActiveTab] = useState<'personal' | 'academic' | 'settings'>('personal');
  const [isEditing, setIsEditing] = useState(false);

  const menuItems: { id: 'personal' | 'academic' | 'settings'; label: string; icon: React.ElementType; desc: string }[] = [
      { id: 'personal', label: 'Personal Info', icon: User, desc: 'Basic details & contact' },
      { id: 'academic', label: 'Academic Info', icon: Book, desc: 'Program & stats' },
      { id: 'settings', label: 'Account Settings', icon: Key, desc: 'Security & notifications' },
   ];

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-8">
      
      {/* 1. Enhanced Header Profile Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-purple-900/5 border border-gray-100 overflow-hidden relative">
        {/* Cover Photo Area */}
        <div className="h-48 bg-gradient-to-r from-brand-dark1 via-brand-dark2 to-purple-600 relative group">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
           {/* Gradient overlay for better text visibility */}
           <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
           
           <div className="absolute top-4 right-6 flex gap-3 z-20">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-black/30 backdrop-blur-md text-white rounded-lg hover:bg-black/40 transition-colors font-medium text-xs border border-white/20">
                 <Camera size={14} /> Change Cover
              </button>
           </div>
        </div>
        
        <div className="px-8 pb-8 flex flex-col lg:flex-row items-center lg:items-start gap-6 -mt-16 relative z-10">
          {/* Profile Picture */}
          <div className="w-32 h-32 rounded-3xl border-4 border-white bg-gray-200 shadow-2xl overflow-hidden relative group cursor-pointer transform hover:scale-105 transition-transform shrink-0">
             <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-gray-400 text-4xl font-bold">
                {p.name.charAt(0)}
             </div>
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Upload size={24} className="text-white" />
             </div>
          </div>
          
          <div className="flex-1 mb-2 text-center lg:text-left pt-4 lg:pt-0 lg:mt-6">
             <h1 className="text-3xl font-bold text-gray-800 lg:text-white lg:drop-shadow-md">{p.name}</h1>
             <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-1">
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 text-brand-dark2 text-xs font-bold border border-purple-100 shadow-sm">
                  <GraduationCap size={14} />
                  {p.program}
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gray-50 text-gray-500 text-xs font-bold border border-gray-100 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                  {p.id}
                </span>
             </div>
          </div>

          <div className="flex gap-3 mb-2 w-full lg:w-auto justify-center mt-4 lg:mt-6">
             <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-700 bg-white rounded-xl hover:bg-gray-50 transition-colors font-bold text-sm shadow-sm hover:shadow">
                <Download size={18} /> ID Card
             </button>
             <button 
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-5 py-2.5 bg-brand-dark2 text-white rounded-xl hover:bg-brand-dark1 transition-all font-bold text-sm shadow-lg shadow-brand-dark2/20 active:scale-95"
             >
                <Edit2 size={16} /> Edit Profile
             </button>
          </div>
        </div>

        {/* Quick Stats in Header */}
        <div className="px-8 pb-8 pt-2 hidden lg:flex border-t border-gray-50 mt-4 justify-around">
           <div className="text-center px-6">
              <p className="text-xs text-gray-400 font-bold uppercase">Current Semester</p>
              <p className="text-xl font-bold text-gray-800">{p.semester}</p>
           </div>
           <div className="w-px bg-gray-100 h-10 self-center"></div>
           <div className="text-center px-6">
              <p className="text-xs text-gray-400 font-bold uppercase">CGPA</p>
              <p className="text-xl font-bold text-brand-dark2">{cgpa}</p>
           </div>
           <div className="w-px bg-gray-100 h-10 self-center"></div>
           <div className="text-center px-6">
              <p className="text-xs text-gray-400 font-bold uppercase">Attendance</p>
              <p className="text-xl font-bold text-green-500">{state.attendanceContext.overallRate}%</p>
           </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
         
         {/* 2. Navigation Sidebar */}
         <div className="w-full lg:w-72 flex flex-col gap-3">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Menu</h3>
               {menuItems.map((item) => (
                  <button
                     key={item.id}
                     onClick={() => setActiveTab(item.id)}
                     className={`flex items-start gap-4 px-4 py-4 rounded-xl transition-all w-full text-left group ${
                        activeTab === item.id 
                           ? 'bg-brand-dark2 text-white shadow-lg shadow-brand-dark2/20' 
                           : 'text-gray-600 hover:bg-gray-50'
                     }`}
                  >
                     <div className={`p-2 rounded-lg ${activeTab === item.id ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-white'}`}>
                        <item.icon size={20} />
                     </div>
                     <div>
                        <p className={`font-bold ${activeTab === item.id ? 'text-white' : 'text-gray-800'}`}>{item.label}</p>
                        <p className={`text-xs ${activeTab === item.id ? 'text-purple-200' : 'text-gray-400'}`}>{item.desc}</p>
                     </div>
                  </button>
               ))}
            </div>
         </div>

         {/* 3. Main Content Area */}
         <div className="flex-1 space-y-8">
            <AnimatePresence mode="wait">
               {activeTab === 'personal' && (
                  <motion.div 
                     key="personal"
                     initial={{ opacity: 0, x: 20 }} 
                     animate={{ opacity: 1, x: 0 }} 
                     exit={{ opacity: 0, x: -20 }}
                     transition={{ duration: 0.3 }}
                     className="space-y-8"
                  >
                     <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
                           <User size={24} className="text-brand-dark2" /> Basic Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <InfoRow icon={Calendar} label="Date of Birth" value="May 15, 2008" colorClass="bg-blue-50 text-blue-600" />
                           <InfoRow icon={User} label="Gender" value="Male" colorClass="bg-purple-50 text-purple-600" />
                           <InfoRow icon={MapPin} label="Nationality" value="American" colorClass="bg-green-50 text-green-600" />
                           <InfoRow icon={FileText} label="Student ID" value={p.id} colorClass="bg-orange-50 text-orange-600" />
                        </div>
                     </div>

                     <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
                           <Phone size={24} className="text-brand-dark2" /> Contact Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <InfoRow icon={Mail} label="Email Address" value={`${p.name.toLowerCase().replace(' ', '.')}@student.edsync.edu`} colorClass="bg-pink-50 text-pink-600" />
                           <InfoRow icon={Phone} label="Phone Number" value="+1 (555) 123-4567" colorClass="bg-indigo-50 text-indigo-600" />
                           <div className="md:col-span-2">
                              <InfoRow icon={MapPin} label="Permanent Address" value="123 Maple Street, Springfield, IL" colorClass="bg-gray-100 text-gray-600" />
                           </div>
                        </div>
                     </div>

                     <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                        <h3 className="text-lg font-bold text-red-700 mb-4 flex items-center gap-2">
                           <Shield size={20} /> Emergency Contact
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           <div>
                              <p className="text-xs text-red-400 font-bold uppercase">Name</p>
                              <p className="text-base font-semibold text-red-900">Jane Doe</p>
                           </div>
                           <div>
                              <p className="text-xs text-red-400 font-bold uppercase">Relationship</p>
                              <p className="text-base font-semibold text-red-900">Mother</p>
                           </div>
                           <div>
                              <p className="text-xs text-red-400 font-bold uppercase">Phone</p>
                              <p className="text-base font-semibold text-red-900">+1 (555) 987-6543</p>
                           </div>
                        </div>
                     </div>
                  </motion.div>
               )}

               {activeTab === 'academic' && (
                  <motion.div 
                     key="academic"
                     initial={{ opacity: 0, x: 20 }} 
                     animate={{ opacity: 1, x: 0 }} 
                     exit={{ opacity: 0, x: -20 }}
                     transition={{ duration: 0.3 }}
                     className="space-y-8"
                  >
                     
                     {/* Stats Grid */}
                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <StatCard icon={Award} label="CGPA" value={cgpa} subtext="Excellent" color="bg-purple-500" />
                        <StatCard icon={Book} label="Credits" value={earnedCredits} subtext="Earned so far" color="bg-blue-500" />
                        <StatCard icon={Clock} label="Attendance" value={`${state.attendanceContext.overallRate}%`} subtext="Overall" color="bg-green-500" />
                     </div>

                     <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
                           <Book size={24} className="text-brand-dark2" /> Program Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <InfoRow icon={Book} label="Program" value={p.program} colorClass="bg-blue-50 text-blue-600" />
                           <InfoRow icon={Book} label="Department" value="School of Engineering" colorClass="bg-indigo-50 text-indigo-600" />
                           <InfoRow icon={Calendar} label="Current Semester" value={p.semester} colorClass="bg-purple-50 text-purple-600" />
                           <InfoRow icon={Calendar} label="Class" value={p.class} colorClass="bg-pink-50 text-pink-600" />
                           <InfoRow icon={FileText} label="Roll Number" value={p.rollNo} colorClass="bg-orange-50 text-orange-600" />
                           <InfoRow icon={User} label="Academic Advisor" value={p.advisor} colorClass="bg-green-50 text-green-600" />
                        </div>
                     </div>

                     <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                           <FileText size={24} className="text-brand-dark2" /> Documents
                        </h3>
                        <div className="space-y-4">
                           {documents.map((doc, idx) => (
                              <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 hover:border-gray-200 transition-all group">
                                 <div className="flex items-center gap-4">
                                    <div className="p-3 bg-red-50 text-red-500 rounded-xl group-hover:scale-110 transition-transform">
                                       <FileText size={24} />
                                    </div>
                                    <div>
                                       <p className="font-bold text-gray-800 text-base">{doc.name}</p>
                                       <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mt-0.5">{doc.type} • {doc.date}</p>
                                    </div>
                                 </div>
                                 <button className="p-3 text-gray-400 hover:text-brand-dark2 hover:bg-white rounded-xl transition-colors shadow-sm">
                                    <Download size={20} />
                                 </button>
                              </div>
                           ))}
                        </div>
                     </div>
                  </motion.div>
               )}

               {activeTab === 'settings' && (
                  <motion.div 
                     key="settings"
                     initial={{ opacity: 0, x: 20 }} 
                     animate={{ opacity: 1, x: 0 }} 
                     exit={{ opacity: 0, x: -20 }}
                     transition={{ duration: 0.3 }}
                     className="space-y-8"
                  >
                     
                     <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                           <Shield size={24} className="text-brand-dark2" /> Security
                        </h3>
                        <div className="space-y-6">
                           <div className="flex items-center justify-between p-5 border border-gray-100 rounded-2xl hover:shadow-sm transition-shadow">
                              <div>
                                 <p className="font-bold text-gray-800 text-lg">Change Password</p>
                                 <p className="text-sm text-gray-500 mt-1">Last changed 3 months ago</p>
                              </div>
                              <button className="px-5 py-2.5 border-2 border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 hover:border-gray-200 transition-all">Update</button>
                           </div>
                           <div className="flex items-center justify-between p-5 border border-gray-100 rounded-2xl hover:shadow-sm transition-shadow">
                              <div>
                                 <p className="font-bold text-gray-800 text-lg">Two-Factor Authentication</p>
                                 <p className="text-sm text-gray-500 mt-1">Add an extra layer of security to your account</p>
                              </div>
                              <div className="relative inline-block w-14 h-8 transition duration-200 ease-in-out rounded-full border-2 border-gray-200 bg-gray-100 cursor-pointer">
                                 <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform" />
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                           <Bell size={24} className="text-brand-dark2" /> Notifications
                        </h3>
                        <div className="space-y-3">
                           {['Email Notifications', 'SMS Alerts', 'New Message Alerts', 'Grade Updates'].map((item, idx) => (
                              <div key={idx} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
                                 <span className="text-base font-semibold text-gray-700">{item}</span>
                                 <div className="relative inline-block w-12 h-7 transition duration-200 ease-in-out rounded-full border-2 border-green-200 bg-green-100 cursor-pointer">
                                    <span className="absolute right-1 top-1 w-4 h-4 bg-green-500 rounded-full shadow-sm transform transition-transform" />
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>

                     <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
                        <h3 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h3>
                        <p className="text-sm text-gray-600 mb-6 max-w-2xl">
                           Once you delete your account, there is no going back. Please be certain. All your data including grades, attendance, and documents will be permanently removed.
                        </p>
                        <button className="px-6 py-3 bg-white text-red-600 font-bold rounded-xl hover:bg-red-50 transition-colors text-sm border border-red-200 shadow-sm hover:shadow-md">
                           Deactivate Account
                        </button>
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </div>
    </div>
  );
};

export default StudentProfile;
