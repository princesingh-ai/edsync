import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';

// Student Imports
import StudentLayout from './layouts/StudentLayout';
import StudentHome from './pages/student/StudentHome';
import StudentCourses from './pages/student/StudentCourses';
import StudentMessages from './pages/student/StudentMessages';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentAssignments from './pages/student/StudentAssignments';
import StudentSchedule from './pages/student/StudentSchedule';
import StudentRequests from './pages/student/StudentRequests';
import StudentResults from './pages/student/StudentResults';
import StudentFees from './pages/student/StudentFees';
import StudentProfile from './pages/student/StudentProfile';
import StudentDoubtSolver from './pages/student/StudentDoubtSolver';

// Teacher Imports
import TeacherLayout from './layouts/TeacherLayout';
import TeacherHome from './pages/teacher/TeacherHome';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherCourses from './pages/teacher/TeacherCourses';
import TeacherStudents from './pages/teacher/TeacherStudents';
import TeacherAssignments from './pages/teacher/TeacherAssignments';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import TeacherSchedule from './pages/teacher/TeacherSchedule';
import TeacherResults from './pages/teacher/TeacherResults';
import TeacherMessages from './pages/teacher/TeacherMessages';
import TeacherAnnouncements from './pages/teacher/TeacherAnnouncements';
import TeacherMaterials from './pages/teacher/TeacherMaterials';
import TeacherAnalytics from './pages/teacher/TeacherAnalytics';
import TeacherRequests from './pages/teacher/TeacherRequests';
import TeacherProfile from './pages/teacher/TeacherProfile';

// Parent Imports
import ParentLayout from './layouts/ParentLayout';
import ParentHome from './pages/parent/ParentHome';
import ParentDashboard from './pages/parent/ParentDashboard';
import ParentStudentProfile from './pages/parent/ParentStudentProfile';
import ParentAttendance from './pages/parent/ParentAttendance';
import ParentAssignments from './pages/parent/ParentAssignments';
import ParentResults from './pages/parent/ParentResults';
import ParentSchedule from './pages/parent/ParentSchedule';
import ParentMessages from './pages/parent/ParentMessages';
import ParentAnnouncements from './pages/parent/ParentAnnouncements';
import ParentFees from './pages/parent/ParentFees';
import ParentRequests from './pages/parent/ParentRequests';
import ParentProfile from './pages/parent/ParentProfile';
import ParentAnalytics from './pages/parent/ParentAnalytics';

// Admin Imports
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStudents from './pages/admin/AdminStudents';
import AdminTeachers from './pages/admin/AdminTeachers';
import AdminParents from './pages/admin/AdminParents';
import AdminCourses from './pages/admin/AdminCourses';
import AdminDepartments from './pages/admin/AdminDepartments';
import AdminSchedule from './pages/admin/AdminSchedule';
import AdminAssignments from './pages/admin/AdminAssignments';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminSettings from './pages/admin/AdminSettings';
import AdminBilling from './pages/admin/AdminBilling';
import AdminAuditLogs from './pages/admin/AdminAuditLogs';

import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <ThemeProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'dark:bg-[#1C1C26] dark:text-[#F5F5F7] dark:border dark:border-[#262636]',
          style: {
            borderRadius: '12px',
            background: '#ffffff',
            color: '#111827',
            padding: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }
        }}
      />
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />

            {/* Student Routes */}
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<Navigate to="/student/home" replace />} />
              <Route path="home" element={<StudentHome />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="courses" element={<StudentCourses />} />
              <Route path="messages" element={<StudentMessages />} />
              <Route path="assignments" element={<StudentAssignments />} />
              <Route path="schedule" element={<StudentSchedule />} />
              <Route path="requests" element={<StudentRequests />} />
              <Route path="results" element={<StudentResults />} />
              <Route path="fees" element={<StudentFees />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="doubt-solver" element={<StudentDoubtSolver />} />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher" element={<TeacherLayout />}>
              <Route index element={<Navigate to="/teacher/home" replace />} />
              <Route path="home" element={<TeacherHome />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="courses" element={<TeacherCourses />} />
              <Route path="students" element={<TeacherStudents />} />
              <Route path="assignments" element={<TeacherAssignments />} />
              <Route path="attendance" element={<TeacherAttendance />} />
              <Route path="schedule" element={<TeacherSchedule />} />
              <Route path="results" element={<TeacherResults />} />
              <Route path="messages" element={<TeacherMessages />} />
              <Route path="announcements" element={<TeacherAnnouncements />} />
              <Route path="materials" element={<TeacherMaterials />} />
              <Route path="analytics" element={<TeacherAnalytics />} />
              <Route path="requests" element={<TeacherRequests />} />
              <Route path="profile" element={<TeacherProfile />} />
            </Route>

            {/* Parent Routes */}
            <Route path="/parent" element={<ParentLayout />}>
              <Route index element={<Navigate to="/parent/dashboard" replace />} />
              <Route path="home" element={<ParentHome />} />
              <Route path="dashboard" element={<ParentDashboard />} />
              <Route path="student-profile" element={<ParentStudentProfile />} />
              <Route path="analytics" element={<ParentAnalytics />} />
              <Route path="attendance" element={<ParentAttendance />} />
              <Route path="assignments" element={<ParentAssignments />} />
              <Route path="results" element={<ParentResults />} />
              <Route path="schedule" element={<ParentSchedule />} />
              <Route path="messages" element={<ParentMessages />} />
              <Route path="announcements" element={<ParentAnnouncements />} />
              <Route path="fees" element={<ParentFees />} />
              <Route path="requests" element={<ParentRequests />} />
              <Route path="profile" element={<ParentProfile />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="teachers" element={<AdminTeachers />} />
              <Route path="parents" element={<AdminParents />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="departments" element={<AdminDepartments />} />
              <Route path="schedule" element={<AdminSchedule />} />
              <Route path="assignments" element={<AdminAssignments />} />
              <Route path="announcements" element={<AdminAnnouncements />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="billing" element={<AdminBilling />} />
              <Route path="audit-logs" element={<AdminAuditLogs />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
