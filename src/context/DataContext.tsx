import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// --- Types ---

export interface Grade {
  course: string;
  midTerm: number;
  final: number;
  assignments: number;
  total: number;
  grade: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
  reason?: string;
  type?: string;
}

export interface SubjectAttendance {
  subject: string;
  total: number;
  attended: number;
  percentage: number;
  status: 'Excellent' | 'Good' | 'Warning' | 'Low';
}

export interface Assignment {
  id: number;
  title: string;
  subject: string;
  due: string;
  type: 'urgent' | 'normal' | 'late';
  status: 'Pending' | 'Completed' | 'Late';
}

export interface FeeTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'Paid' | 'Due';
}

export interface StudentProfile {
  id: string;
  name: string;
  class: string;
  rollNo: string;
  advisor: string;
  program: string;
  semester: string;
}

export interface GlobalState {
  profile: StudentProfile;
  grades: Grade[];
  attendanceContext: {
    overallRate: number;
    totalAbsences: number;
    daysPresent: number;
    tardies: number;
    records: AttendanceRecord[];
    subjectBreakdown: SubjectAttendance[];
    monthlyTrend: { name: string; attendance: number }[];
  };
  assignments: Assignment[];
  fees: {
    total: number;
    paid: number;
    due: number;
    transactions: FeeTransaction[];
  };
  performanceTrends: { month: string; gpa: number; avg: number }[];
}

export interface DataContextType {
  state: GlobalState;
  updateGrade: (course: string, type: 'midTerm'|'final'|'assignments', newScore: number) => void;
  markAttendance: (date: string, status: 'Present' | 'Absent' | 'Late' | 'Excused') => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- Initial Data ---

const initialState: GlobalState = {
  profile: {
    id: "2023001",
    name: "Alex Morgan",
    class: "Grade 10-A",
    rollNo: "42",
    advisor: "Mr. Smith",
    program: "B.Sc. Computer Science",
    semester: "Fall 2024"
  },
  grades: [
    { course: "Math", midTerm: 88, final: 92, assignments: 95, total: 91, grade: "A" },
    { course: "Science", midTerm: 82, final: 85, assignments: 88, total: 84, grade: "B" },
    { course: "English", midTerm: 90, final: 88, assignments: 92, total: 90, grade: "A-" },
    { course: "History", midTerm: 85, final: 89, assignments: 86, total: 87, grade: "B+" },
    { course: "CS", midTerm: 95, final: 98, assignments: 100, total: 97, grade: "A+" }
  ],
  attendanceContext: {
    overallRate: 92,
    totalAbsences: 6,
    daysPresent: 142,
    tardies: 2,
    records: [
      { date: 'Feb 15, 2025', reason: 'Sick Leave', type: 'Full Day', status: 'Excused' },
      { date: 'Dec 12, 2024', reason: 'Family Emergency', type: 'Half Day', status: 'Excused' },
      { date: 'Nov 05, 2024', reason: 'Missed Bus', type: 'Late Arrival (1h)', status: 'Absent' },
    ],
    subjectBreakdown: [
      { subject: 'Math', total: 40, attended: 38, percentage: 95, status: 'Excellent' },
      { subject: 'Science', total: 35, attended: 28, percentage: 80, status: 'Warning' },
      { subject: 'English', total: 38, attended: 36, percentage: 94, status: 'Good' },
      { subject: 'History', total: 30, attended: 29, percentage: 96, status: 'Excellent' },
    ],
    monthlyTrend: [
      { name: 'Sep', attendance: 96 },
      { name: 'Oct', attendance: 98 },
      { name: 'Nov', attendance: 93 },
      { name: 'Dec', attendance: 88 },
      { name: 'Jan', attendance: 95 },
      { name: 'Feb', attendance: 92 },
    ]
  },
  assignments: [
    { id: 1, title: 'Calculus Problem Set 3', due: 'Tomorrow', subject: 'Math', type: 'urgent', status: 'Pending' },
    { id: 2, title: 'Physics Lab Report', due: 'Mar 12', subject: 'Science', type: 'normal', status: 'Pending' },
    { id: 3, title: 'History Essay Draft', due: 'Mar 15', subject: 'History', type: 'normal', status: 'Pending' },
  ],
  fees: {
    total: 2600,
    paid: 2450,
    due: 150,
    transactions: [
      { id: 'TXN-1004', date: 'Jan 10, 2025', description: 'Tuition Fee - Term 2', amount: 1200, status: 'Paid' },
      { id: 'TXN-1003', date: 'Nov 01, 2024', description: 'Transportation Fee', amount: 150, status: 'Due' },
      { id: 'TXN-1002', date: 'Oct 05, 2024', description: 'Lab & Supply Fee', amount: 50, status: 'Paid' },
      { id: 'TXN-1001', date: 'Sep 01, 2024', description: 'Tuition Fee - Term 1', amount: 1200, status: 'Paid' },
    ]
  },
  performanceTrends: [
    { month: 'Sep', gpa: 3.5, avg: 3.2 },
    { month: 'Oct', gpa: 3.7, avg: 3.2 },
    { month: 'Nov', gpa: 3.6, avg: 3.3 },
    { month: 'Dec', gpa: 3.8, avg: 3.3 },
    { month: 'Jan', gpa: 3.8, avg: 3.4 },
    { month: 'Feb', gpa: 3.9, avg: 3.4 },
  ]
};

// --- Helper Functions ---
const calculateGradeLetter = (total: number) => {
  if (total >= 95) return 'A+';
  if (total >= 90) return 'A';
  if (total >= 85) return 'A-';
  if (total >= 80) return 'B+';
  if (total >= 75) return 'B';
  if (total >= 70) return 'C';
  return 'F';
};

const calculateGPA = (grades: Grade[]) => {
  const sum = grades.reduce((acc, curr) => {
    if (curr.total >= 90) return acc + 4.0;
    if (curr.total >= 80) return acc + 3.0;
    if (curr.total >= 70) return acc + 2.0;
    return acc + 1.0;
  }, 0);
  return (sum / grades.length).toFixed(1);
};


export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GlobalState>(initialState);

  // --- External Actions ---
  
  const updateGrade = (courseName: string, type: 'midTerm'|'final'|'assignments', newScore: number) => {
    setState(prevState => {
      const updatedGrades = prevState.grades.map(g => {
        if (g.course !== courseName) return g;
        
        const updated = { ...g, [type]: newScore };
        // Recalculate total simply as average of the three components for proxy
        // Weighting: Mid=30%, Final=50%, Assign=20%
        const newTotal = Math.round((updated.midTerm * 0.3) + (updated.final * 0.5) + (updated.assignments * 0.2));
        
        return {
          ...updated,
          total: newTotal,
          grade: calculateGradeLetter(newTotal)
        };
      });

      // Update the performance trend for the current month if grades change
      const newGPA = parseFloat(calculateGPA(updatedGrades));
      const updatedTrends = [...prevState.performanceTrends];
      updatedTrends[updatedTrends.length - 1].gpa = newGPA;

      return {
        ...prevState,
        grades: updatedGrades,
        performanceTrends: updatedTrends
      };
    });
  };

  const markAttendance = (date: string, status: 'Present' | 'Absent' | 'Late' | 'Excused') => {
    setState(prevState => {
      let overrides = { ...prevState.attendanceContext };
      
      if (status === 'Absent' || status === 'Excused' || status === 'Late') {
        overrides.records = [
          { date, reason: 'Teacher Marked', status, type: 'Unknown' },
          ...prevState.attendanceContext.records
        ];
        if(status === 'Absent') overrides.totalAbsences += 1;
        if(status === 'Late') overrides.tardies += 1;
      }
      
      return {
        ...prevState,
        attendanceContext: overrides
      };
    });
  };

  return (
    <DataContext.Provider value={{ state, updateGrade, markAttendance }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
