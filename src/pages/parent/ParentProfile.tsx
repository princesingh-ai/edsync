import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Lock, Bell, LogOut, Shield } from 'lucide-react';

const ParentProfile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-brand-dark1 flex items-center justify-center text-4xl font-bold text-white shadow-lg">
          JD
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-800">John Doe</h1>
          <p className="text-gray-500 font-medium">Parent / Guardian</p>
          <p className="text-xs text-gray-400 mt-1">Member since 2020</p>
        </div>
        <button className="px-6 py-2 bg-gray-50 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-100 transition-colors">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Personal Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6"
        >
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <User size={20} className="text-brand-dark1" /> Contact Information
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Mail size={20} className="text-gray-400" />
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Email</p>
                <p className="font-semibold text-gray-800">john.doe@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Phone size={20} className="text-gray-400" />
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Phone</p>
                <p className="font-semibold text-gray-800">+1 (555) 987-6543</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6"
        >
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Shield size={20} className="text-brand-dark1" /> Account Settings
          </h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-3">
                <Lock size={20} className="text-gray-400 group-hover:text-brand-dark1 transition-colors" />
                <span className="font-semibold text-gray-700">Change Password</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-gray-400 group-hover:text-brand-dark1 transition-colors" />
                <span className="font-semibold text-gray-700">Notification Preferences</span>
              </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors group">
              <div className="flex items-center gap-3 text-red-600">
                <LogOut size={20} />
                <span className="font-semibold">Sign Out</span>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ParentProfile;
