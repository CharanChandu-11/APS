import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { useStudentData } from "../../hooks/useStudentData";
import { 
  BarChart2, Calendar, FileText, TrendingUp, Bell, 
  User, ClipboardCheck, CreditCard, BookOpen, Bus, Home
} from "lucide-react"; 

// Import all your tab components!
import Overview from "./StudentComponents/Overview";
import Timetable from "./StudentComponents/Timetable";
import Homework from "./StudentComponents/Homework";
import Results from "./StudentComponents/Results";
import Notices from "./StudentComponents/Notices";
import Profile from "./StudentComponents/Profile";
import Attendance from "./StudentComponents/Attendance";
import Fees from "./StudentComponents/Fees";
import Library from "./StudentComponents/Library";
import Transport from "./StudentComponents/Transport";
import Hostel from "./StudentComponents/Hostel";

// --- Constants & Data ---
export const fonts = {
  body: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", sans-serif',
  display: '"Merriweather", "Georgia", "Times New Roman", serif',
};

export const PRIORITY = {
  high:   { bg: "#fef2f2", border: "#fecaca", text: "#991b1b", label: "High"   },
  medium: { bg: "#fffbeb", border: "#fde68a", text: "#92400e", label: "Medium" },
  low:    { bg: "#f0fdf4", border: "#bbf7d0", text: "#166534", label: "Low"    },
};

export const NAV = [
  { icon: <BarChart2 size={18} />,      label: "Overview",       id: "overview" },
  { icon: <User size={18} />,           label: "Profile",        id: "profile" },
  { icon: <ClipboardCheck size={18} />, label: "Attendance",     id: "attendance" },
  { icon: <Calendar size={18} />,       label: "Timetable",      id: "timetable" },
  { icon: <FileText size={18} />,       label: "Homework",       id: "homework" },
  { icon: <TrendingUp size={18} />,     label: "Exams & Results",id: "results" },
  { icon: <CreditCard size={18} />,     label: "Fees",           id: "fees" },
  { icon: <BookOpen size={18} />,       label: "Library",        id: "library" },
  { icon: <Bus size={18} />,            label: "Transport",      id: "transport" },
  { icon: <Home size={18} />,           label: "Hostel",         id: "hostel" },
];

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const todayIndex = new Date().getDay();
const todayKey = DAYS[todayIndex === 0 ? 0 : todayIndex - 1] || "Monday";

// --- Shared UI Helpers ---
export const card = { background: "#fff", borderRadius: 8, padding: "32px", border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", marginBottom: 24 };
export const grid = (cols, gap, mb = 0) => ({ display: "grid", gridTemplateColumns: cols, gap, marginBottom: mb });

export function Stat({ icon: Icon, label, value, color }) {
  return (
    <div style={{ background: "#fff", borderRadius: 6, padding: "20px 24px", border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 44, height: 44, borderRadius: 6, background: `${color}15`, color: color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={24} />
      </div>
      <div>
        <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: fonts.body, lineHeight: 1 }}>{value}</div>
      </div>
    </div>
  );
}

export function Tag({ bg = "#f1f5f9", border, color = "#475569", children }) {
  return (
    <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 4, background: bg, color, fontWeight: 600, border: border ? `1px solid ${border}` : "none", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: 0.5 }}>
      {children}
    </span>
  );
}

export function SH({ children }) {
  return <h3 style={{ fontFamily: fonts.display, fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 24, paddingBottom: 16, borderBottom: "1px solid #e2e8f0", marginTop: 0 }}>{children}</h3>;
}

export function Lnk({ onClick, children }) {
  return <button onClick={onClick} style={{ background: "none", border: "none", color: "#1e40af", fontSize: 14, fontWeight: 500, cursor: "pointer", padding: "16px 0 0", display: "block", textDecoration: "underline", textUnderlineOffset: 4 }}>{children}</button>;
}

export function Col({ label, value, color, bold }) {
  return (
    <div style={{ minWidth: 100 }}>
      <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: bold ? 600 : 400, color: color || "#0f172a" }}>{value || "—"}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════

export default function StudentDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const [activeDay, setActiveDay] = useState(todayKey);

  const { 
    overview, timetable: liveTimetable, homework: liveHomework, results: liveResults,
    profile, attendance, fees, library, transport, hostel,
    loading 
  } = useStudentData();

  const [localHW, setLocalHW] = useState([]);
  
  if (liveHomework?.homework?.length > 0 && localHW.length === 0) {
    setLocalHW(liveHomework.homework); 
  }

  const toggleHW = (id) => setLocalHW((p) => p.map((h) => h.id === id ? { ...h, done: !h.done } : h));

  // ── THE FIX: Fallback for Today's Timetable ──
  // If overview.today_timetable is empty, we manually extract today's slots from liveTimetable
  const currentDayKey = todayKey.toLowerCase();
  const fallbackTodayClasses = liveTimetable?.[currentDayKey]?.slots || [];
  
  const dashboardOverview = {
    ...overview,
    today_timetable: overview?.today_timetable?.length > 0 ? overview.today_timetable : fallbackTodayClasses
  };

  return (
    <DashboardLayout 
      title="Student Dashboard" 
      navItems={NAV} 
      activeTab={tab} 
      onNavClick={setTab} 
    >
      <div style={{ fontFamily: fonts.body, color: "#1e293b", maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Tab bar */}
        <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap", borderBottom: "1px solid #e2e8f0", paddingBottom: 16 }}>
          {NAV.map((item) => {
            const active = tab === item.id;
            return (
              <button 
                key={item.id} 
                onClick={() => setTab(item.id)} 
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 6, border: "1px solid", fontSize: 14, fontWeight: 600, cursor: "pointer", background: active ? "#0f172a" : "#fff", color: active ? "#fff" : "#475569", borderColor: active ? "#0f172a" : "#cbd5e1", transition: "all 0.15s ease", boxShadow: active ? "0 2px 4px rgba(0,0,0,0.1)" : "none" }}
              >
                {item.icon} {item.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Component Rendering */}
        {loading ? (
          <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8" }}>Loading your dashboard...</div>
        ) : (
          <>
            {/* Notice we pass dashboardOverview instead of overview here! */}
            {tab === "overview" && <Overview user={user} overview={dashboardOverview} homework={localHW} toggleHW={toggleHW} setTab={setTab} />}
            {tab === "timetable" && <Timetable user={user} activeDay={activeDay} setActiveDay={setActiveDay} liveTimetable={liveTimetable} />}
            {tab === "homework" && <Homework homework={localHW} stats={liveHomework?.stats} toggleHW={toggleHW} />}
            {tab === "results" && <Results results={liveResults} avgScore={overview?.performance_summary?.average_percentage || 0} />}
            {tab === "notices" && <Notices />}
            {tab === "profile" && <Profile user={user} profile={profile} />}
            {tab === "attendance" && <Attendance attendance={attendance} overview={overview} />}
            {tab === "fees" && <Fees fees={fees} />}
            {tab === "library" && <Library library={library} />}
            {tab === "transport" && <Transport transport={transport} />}
            {tab === "hostel" && <Hostel hostel={hostel} />}
          </>
        )}

      </div>
    </DashboardLayout>
  );
}