import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Award, Shield, BookOpen } from 'lucide-react';
import { useData } from '../../context/DataContext';

const ParentStudentProfile: React.FC = () => {
  const { state } = useData();
  const { profile } = state;

  const InfoRow = ({
    icon: Icon,
    label,
    value,
    colorClass = 'text-gray-500 bg-gray-50',
  }: {
    icon: React.ElementType;
    label: string;
    value: string;
    colorClass?: string;
  }) => (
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
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-orange-400 to-red-500"></div>
        <div className="px-8 pb-8 flex flex-col md:flex-row items-center md:items-end gap-6 -mt-12">
          <div className="w-24 h-24 rounded-3xl border-4 border-white bg-brand-dark1 shadow-lg overflow-hidden flex items-center justify-center text-3xl font-bold text-white">
            {profile.name.charAt(0)}
          </div>
          <div className="flex-1 text-center md:text-left mb-2">
            <h1 className="text-2xl font-bold text-gray-800">{profile.name}</h1>
            <p className="text-gray-500 font-medium">
              {profile.program} • Roll No: {profile.rollNo}
            </p>
          </div>
          <div className="mb-4">
            <span className="px-4 py-2 bg-green-50 text-green-600 rounded-xl font-bold text-sm border border-green-100">
              Active Student
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Academic Details from DataContext */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <User size={20} className="text-brand-dark1" /> Academic Details
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <InfoRow icon={Award} label="Student ID" value={profile.id} colorClass="bg-purple-50 text-purple-600" />
            <InfoRow icon={BookOpen} label="Program" value={profile.program} colorClass="bg-blue-50 text-blue-600" />
            <InfoRow icon={User} label="Faculty Advisor" value={profile.advisor} colorClass="bg-green-50 text-green-600" />
            <InfoRow icon={MapPin} label="Current Semester" value={profile.semester} colorClass="bg-orange-50 text-orange-600" />
          </div>
        </motion.div>

        {/* Guardian Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Shield size={20} className="text-brand-dark1" /> Guardian Information
          </h2>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                J
              </div>
              <div>
                <h3 className="font-bold text-gray-800">John Doe</h3>
                <p className="text-sm text-gray-500">Father</p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-50">
              <div className="flex items-center gap-3 text-gray-600">
                <Phone size={18} className="text-gray-400" />
                <span className="text-sm font-medium">+1 (555) 987-6543</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Mail size={18} className="text-gray-400" />
                <span className="text-sm font-medium">john.doe@parent.edsync.edu</span>
              </div>
            </div>

            <button className="w-full py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">
              Edit Contact Info
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParentStudentProfile;
