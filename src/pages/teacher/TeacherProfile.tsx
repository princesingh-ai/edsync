import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Briefcase, BookOpen, Award, Camera, Shield, Key, Bell, LogOut } from 'lucide-react';

const TeacherProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'personal' | 'academic' | 'settings'>('personal');
  const [isEditing, setIsEditing] = useState(false);

  const teacherData = {
    fullName: 'Dr. Robert Anderson',
    id: 'T-2024-001',
    email: 'robert.anderson@university.edu',
    phone: '+1 (555) 987-6543',
    department: 'Computer Science',
    designation: 'Senior Professor',
    specialization: 'Artificial Intelligence, Machine Learning',
    office: 'Room 304, Science Block A',
    joiningDate: 'Aug 15, 2015',
    courses: ['CS-401', 'CS-302', 'SE-201', 'WD-101'],
    qualifications: ['Ph.D. in Computer Science (MIT)', 'M.Sc. in Data Science (Stanford)'],
    publications: 15,
    awards: 3
  };

  const menuItems: { id: 'personal' | 'academic' | 'settings'; label: string; icon: React.ElementType; desc: string }[] = [
      { id: 'personal', label: 'Personal Info', icon: User, desc: 'Basic details & contact' },
      { id: 'academic', label: 'Academic Profile', icon: Briefcase, desc: 'Experience & qualifications' },
      { id: 'settings', label: 'Account Settings', icon: Key, desc: 'Security & notifications' },
   ];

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

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-8">
      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 overflow-hidden relative">
        <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative group">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
           <div className="absolute top-4 right-6 flex gap-3 z-20">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-black/30 backdrop-blur-md text-white rounded-lg hover:bg-black/40 transition-colors font-medium text-xs border border-white/20">
                 <Camera size={14} /> Change Cover
              </button>
           </div>
        </div>
        
        <div className="px-8 pb-8 flex flex-col lg:flex-row items-center lg:items-start gap-6 -mt-16 relative z-10">
          <div className="w-32 h-32 rounded-3xl border-4 border-white bg-gray-200 shadow-2xl overflow-hidden relative group cursor-pointer transform hover:scale-105 transition-transform shrink-0">
             <img 
               src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
               alt="Profile" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={24} className="text-white" />
             </div>
          </div>
          
          <div className="flex-1 mb-2 text-center lg:text-left pt-4 lg:pt-0 lg:mt-6">
             <h1 className="text-3xl font-bold text-gray-800 lg:text-white lg:drop-shadow-md">{teacherData.fullName}</h1>
             <p className="text-gray-500 lg:text-white/90 lg:font-medium mt-1">{teacherData.designation} • {teacherData.department}</p>
          </div>

          <div className="flex gap-3 mb-2 w-full lg:w-auto justify-center mt-4 lg:mt-6">
             <button 
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-5 py-2.5 bg-brand-dark1 text-white rounded-xl hover:bg-brand-dark2 transition-all font-bold text-sm shadow-lg shadow-brand-dark1/20 active:scale-95"
             >
                {isEditing ? 'Save Changes' : 'Edit Profile'}
             </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
         {/* Navigation Sidebar */}
         <div className="w-full lg:w-72 flex flex-col gap-3">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Menu</h3>
               {menuItems.map((item) => (
                  <button
                     key={item.id}
                     onClick={() => setActiveTab(item.id)}
                     className={`flex items-start gap-4 px-4 py-4 rounded-xl transition-all w-full text-left group ${
                        activeTab === item.id 
                           ? 'bg-brand-dark1 text-white shadow-lg shadow-brand-dark1/20' 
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

         {/* Main Content Area */}
         <div className="flex-1 space-y-8">
            {activeTab === 'personal' && (
              <motion.div 
                 initial={{ opacity: 0, x: 20 }} 
                 animate={{ opacity: 1, x: 0 }} 
                 className="space-y-8"
              >
                 <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
                       <User size={24} className="text-brand-dark1" /> Basic Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <InfoRow icon={User} label="Full Name" value={teacherData.fullName} colorClass="bg-blue-50 text-blue-600" />
                       <InfoRow icon={Briefcase} label="Employee ID" value={teacherData.id} colorClass="bg-purple-50 text-purple-600" />
                       <InfoRow icon={Mail} label="Email Address" value={teacherData.email} colorClass="bg-pink-50 text-pink-600" />
                       <InfoRow icon={Phone} label="Phone Number" value={teacherData.phone} colorClass="bg-indigo-50 text-indigo-600" />
                       <div className="md:col-span-2">
                          <InfoRow icon={MapPin} label="Office Location" value={teacherData.office} colorClass="bg-gray-100 text-gray-600" />
                       </div>
                    </div>
                 </div>
              </motion.div>
            )}

            {activeTab === 'academic' && (
              <motion.div 
                 initial={{ opacity: 0, x: 20 }} 
                 animate={{ opacity: 1, x: 0 }} 
                 className="space-y-8"
              >
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                       <BookOpen size={32} className="mx-auto text-blue-500 mb-2" />
                       <h3 className="text-2xl font-bold text-gray-800">{teacherData.courses.length}</h3>
                       <p className="text-xs font-bold text-gray-400 uppercase">Courses</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                       <Award size={32} className="mx-auto text-orange-500 mb-2" />
                       <h3 className="text-2xl font-bold text-gray-800">{teacherData.awards}</h3>
                       <p className="text-xs font-bold text-gray-400 uppercase">Awards</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                       <Briefcase size={32} className="mx-auto text-purple-500 mb-2" />
                       <h3 className="text-2xl font-bold text-gray-800">{teacherData.publications}</h3>
                       <p className="text-xs font-bold text-gray-400 uppercase">Publications</p>
                    </div>
                 </div>

                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                       <Award size={24} className="text-brand-dark1" /> Qualifications
                    </h3>
                    <ul className="space-y-4">
                       {teacherData.qualifications.map((qual, idx) => (
                          <li key={idx} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                             <div className="w-2 h-2 rounded-full bg-brand-dark1"></div>
                             <span className="font-semibold text-gray-700">{qual}</span>
                          </li>
                       ))}
                    </ul>
                 </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                 initial={{ opacity: 0, x: 20 }} 
                 animate={{ opacity: 1, x: 0 }} 
                 className="space-y-8"
              >
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                       <Shield size={24} className="text-brand-dark1" /> Security Settings
                    </h3>
                    <div className="space-y-4">
                       <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                          <span className="font-bold text-gray-700">Change Password</span>
                          <Key size={18} className="text-gray-400" />
                       </button>
                       <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                          <span className="font-bold text-gray-700">Two-Factor Authentication</span>
                          <div className="w-10 h-6 bg-gray-300 rounded-full relative">
                             <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
                          </div>
                       </button>
                    </div>
                 </div>

                 <button className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors border border-red-200 w-full justify-center">
                    <LogOut size={18} /> Sign Out of All Devices
                 </button>
              </motion.div>
            )}
         </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
