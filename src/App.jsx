import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./styles/global.css";

import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import AcademicsPage from "./pages/AcademicsPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import FacultyPage from "./pages/FacultyPage";
import AdmissionsPage from "./pages/AdmissionsPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import ProfileSettings from "./pages/dashboard/ProfileSettings";
// Your Dashboard Components
import StudentDashboard from "./pages/dashboard/StudentDashboard"; // Used as the shared dashboard
import TeacherDashboard from "./pages/dashboard/TeacherDashboard";
import EmployeeDashboard from "./pages/dashboard/EmployeeDashboard";

// Protected Route updated to accept an array of roles
function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  // Not logged in -> send home
  if (!user) return <Navigate to="/" replace />;

  // Restrict access based on allowed roles
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If they aren't allowed here, route them to their actual dashboard
    const fallbackRoute = ["teacher", "employee"].includes(user.role) 
      ? `/dashboard/${user.role}` 
      : "/dashboard";
    return <Navigate to={fallbackRoute} replace />;
  }

  return children;
}

function AppRoutes() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}

      <Routes>
        {/* Website pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* ── Dashboard Routes ── */}
        
        {/* Shared Dashboard for Admins, Parents, and Students */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["super_admin", "admin", "parent", "student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
      
<Route
  path="/dashboard/profile"
  element={
    <ProtectedRoute allowedRoles={["super_admin", "admin", "teacher", "employee", "parent", "student"]}>
      <ProfileSettings />
    </ProtectedRoute>
  }
/>
        {/* Teacher Dashboard */}
        <Route
          path="/dashboard/teacher"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        {/* Employee Dashboard */}
        <Route
          path="/dashboard/employee"
          element={
            <ProtectedRoute allowedRoles={["employee"]}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!isDashboard && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}