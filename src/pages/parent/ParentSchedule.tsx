import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

const ParentSchedule: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];

  const schedule = [
    { day: 'Monday', time: '09:00', subject: 'Mathematics', room: '101', type: 'Lecture', color: 'blue' },
    { day: 'Monday', time: '11:00', subject: 'Physics Lab', room: 'Lab 2', type: 'Lab', color: 'purple' },
    { day: 'Tuesday', time: '10:00', subject: 'English', room: '204', type: 'Lecture', color: 'green' },
    { day: 'Wednesday', time: '09:00', subject: 'History', room: '105', type: 'Lecture', color: 'orange' },
    { day: 'Thursday', time: '13:00', subject: 'Computer Science', room: 'Lab 1', type: 'Lab', color: 'red' },
    { day: 'Friday', time: '10:00', subject: 'Art', room: 'Studio B', type: 'Workshop', color: 'pink' },
  ];

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 shrink-0">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-brand-dark1 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-bold text-gray-800">October 2024</h2>
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-brand-dark1 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button className="px-4 py-2 bg-white text-brand-dark1 rounded-lg text-sm font-bold shadow-sm">Week View</button>
          <button className="px-4 py-2 text-gray-500 hover:text-gray-700 rounded-lg text-sm font-bold transition-colors">Day View</button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        {/* Days Header */}
        <div className="grid grid-cols-6 border-b border-gray-100 bg-gray-50/50">
          <div className="p-4 border-r border-gray-100"></div> {/* Time column header */}
          {days.map(day => (
            <div key={day} className="p-4 text-center font-bold text-gray-600 border-r border-gray-100 last:border-none">
              {day}
            </div>
          ))}
        </div>

        {/* Schedule Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-6 relative min-h-[600px]">
            {/* Time Column */}
            <div className="border-r border-gray-100 bg-gray-50/30">
              {timeSlots.map(time => (
                <div key={time} className="h-24 border-b border-gray-100 p-2 text-xs font-bold text-gray-400 text-right relative">
                  <span className="-top-3 relative">{time}</span>
                </div>
              ))}
            </div>

            {/* Days Columns */}
            {days.map(day => (
              <div key={day} className="border-r border-gray-100 relative last:border-none">
                {timeSlots.map(time => (
                   <div key={`${day}-${time}`} className="h-24 border-b border-gray-100/50"></div>
                ))}
                
                {/* Classes */}
                {schedule.filter(cls => cls.day === day).map((cls, idx) => {
                   const startHour = parseInt(cls.time.split(':')[0]);
                   const topOffset = (startHour - 8) * 96; // 96px per hour (h-24)
                   
                   return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`absolute left-1 right-1 h-20 rounded-xl p-3 border-l-4 shadow-sm hover:shadow-md transition-all cursor-pointer bg-${cls.color}-50 border-${cls.color}-500 group`}
                        style={{ top: `${topOffset + 4}px` }}
                      >
                         <h4 className={`font-bold text-xs text-${cls.color}-700 truncate`}>{cls.subject}</h4>
                         <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-500 font-medium">
                            <Clock size={10} />
                            <span>{cls.time} - {startHour + 1}:00</span>
                         </div>
                         <div className="flex items-center gap-1 mt-0.5 text-[10px] text-gray-500 font-medium">
                            <MapPin size={10} />
                            <span>{cls.room}</span>
                         </div>
                         <span className={`absolute top-2 right-2 w-2 h-2 rounded-full bg-${cls.color}-400`}></span>
                      </motion.div>
                   );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentSchedule;
