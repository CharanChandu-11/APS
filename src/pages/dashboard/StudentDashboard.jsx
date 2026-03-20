import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { BarChart2, Calendar, FileText, TrendingUp, Bell } from "lucide-react";

import Overview from "./Overview";
import Timetable from "./Timetable";
import Homework from "./Homework";
import Results from "./Results";
import Notices from "./Notices";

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

// Inside StudentDashboard.jsx

export const TIMETABLE = {
  Monday: [
    { time: "8:00–8:45", sub: "Mathematics", teacher: "Mr. Ramesh Kumar", room: "101", color: "#1e3a8a" },
    { time: "8:45–9:30", sub: "Physics", teacher: "Mrs. Priya Malhotra", room: "Lab-1", color: "#0f766e" },
    { time: "9:30–10:15", sub: "English", teacher: "Mrs. Kavita Singh", room: "103", color: "#7f1d1d" },
  ],
  Tuesday: [
    { time: "8:00–8:45", sub: "English", teacher: "Mrs. Kavita Singh", room: "103", color: "#7f1d1d" },
    { time: "8:45–9:30", sub: "Mathematics", teacher: "Mr. Ramesh Kumar", room: "101", color: "#1e3a8a" },
  ],
  Wednesday: [
     { time: "8:00–8:45", sub: "Chemistry", teacher: "Mrs. Priya Malhotra", room: "Lab-2", color: "#3f6212" },
     { time: "8:45–9:30", sub: "Mathematics", teacher: "Mr. Ramesh Kumar", room: "101", color: "#1e3a8a" },
  ],
  Thursday: [
    { time: "8:00–8:45", sub: "History", teacher: "Mr. Deepak Sharma", room: "106", color: "#9a3412" },
    { time: "8:45–9:30", sub: "Mathematics", teacher: "Mr. Ramesh Kumar", room: "101", color: "#1e3a8a" },
  ],
  // 👇 MAKE SURE FRIDAY IS DEFINED HERE 👇
  Friday: [
    { time: "8:00–8:45",   sub: "Mathematics",  teacher: "Mr. Ramesh Kumar",    room: "101",       color: "#1e3a8a" },
    { time: "8:45–9:30",   sub: "Chemistry",    teacher: "Mrs. Priya Malhotra", room: "Lab-2",     color: "#3f6212" },
    { time: "9:30–10:15",  sub: "English",      teacher: "Mrs. Kavita Singh",   room: "103",       color: "#7f1d1d" },
    { time: "10:30–11:15", sub: "Computer Sc.", teacher: "Ms. Ritu Arora",      room: "Comp-1",    color: "#334155" },
    { time: "11:15–12:00", sub: "Physics",      teacher: "Mrs. Priya Malhotra", room: "Lab-1",     color: "#0f766e" },
    { time: "12:45–1:30",  sub: "Assembly",     teacher: "All Staff",           room: "Auditorium",color: "#b45309" },
  ],
  Saturday: [
    { time: "8:00–8:45", sub: "PE / Sports", teacher: "Mr. Vikram Bhatt", room: "Ground", color: "#475569" },
  ],
};
export const NAV = [
  { icon: <BarChart2 size={18} />,  label: "Overview",  id: "overview" },
  { icon: <Calendar size={18} />,   label: "Timetable", id: "timetable" },
  { icon: <FileText size={18} />,   label: "Homework",  id: "homework" },
  { icon: <TrendingUp size={18} />, label: "Results",   id: "results" },
  { icon: <Bell size={18} />,       label: "Notices",   id: "notices" },
];
const INITIAL_HOMEWORK = [
  { id: 1, subject: "Mathematics", title: "Chapter 4 – Quadratic Equations", due: "2026-03-15", priority: "high", done: false, teacher: "Mr. Ramesh Kumar", desc: "Complete questions 1–12." },
  { id: 2, subject: "Physics", title: "Numericals: Laws of Motion", due: "2026-03-14", priority: "high", done: false, teacher: "Mrs. Priya Malhotra", desc: "Solve all 8 numericals." },
  { id: 4, subject: "Chemistry", title: "Lab Report: Acid-Base Titration", due: "2026-03-13", priority: "high", done: true, teacher: "Mrs. Priya Malhotra", desc: "Submit complete lab report." },
];

export const RESULTS = [
  { subject: "Mathematics", mid: 88, grade: "A" },
  { subject: "Physics", mid: 82, grade: "A" },
  { subject: "Chemistry", mid: 76, grade: "B+" },
];

export const NOTICES = [
  { title: "Annual Sports Day – March 25", date: "2026-03-10", from: "Principal" },
  { title: "Board Exam Schedule Released", date: "2026-03-05", from: "Exam Cell" },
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
      <div style={{ width: 44, height: 44, borderRadius: 6, background: `${color}15`, color: color, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={24} />
      </div>
      <div>
        <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
        {/* Changed fontFamily to body/normal font below */}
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
      <div style={{ fontSize: 14, fontWeight: bold ? 600 : 400, color: color || "#0f172a" }}>{value}</div>
    </div>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");
  const [homework, setHomework] = useState(INITIAL_HOMEWORK);
  const [activeDay, setActiveDay] = useState(todayKey);

  const toggleHW = (id) => setHomework((p) => p.map((h) => h.id === id ? { ...h, done: !h.done } : h));
  
  const pending = homework.filter((h) => !h.done).length;
  const avgScore = Math.round(RESULTS.reduce((a, r) => a + r.mid, 0) / RESULTS.length);
  const todayList = TIMETABLE[activeDay] || [];

  const navItems = [
    { icon: <BarChart2 size={18} />, label: "Overview",   id: "overview" },
    { icon: <Calendar size={18} />,  label: "Timetable",  id: "timetable" },
    { icon: <FileText size={18} />,  label: "Homework",   id: "homework" },
    { icon: <TrendingUp size={18} />,label: "Results",    id: "results" },
    { icon: <Bell size={18} />,      label: "Notices",    id: "notices" },
  ];

  return (
<DashboardLayout 
      title="Student Dashboard" 
      navItems={NAV} 
      activeTab={tab}           // <--- Add this
      onNavClick={setTab}       // <--- Add this
    >
      <div style={{ fontFamily: fonts.body, color: "#1e293b", maxWidth: "1200px", margin: "0 auto" }}>
        
        {/* Tab bar */}
        <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap", borderBottom: "1px solid #e2e8f0", paddingBottom: 16 }}>
          {navItems.map((item) => {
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
        {tab === "overview" && <Overview user={user} pending={pending} avgScore={avgScore} todayList={todayList} activeDay={activeDay} homework={homework} toggleHW={toggleHW} setTab={setTab} />}
        {tab === "timetable" && <Timetable user={user} activeDay={activeDay} setActiveDay={setActiveDay} />}
        {tab === "homework" && <Homework homework={homework} toggleHW={toggleHW} />}
        {tab === "results" && <Results avgScore={avgScore} />}
        {tab === "notices" && <Notices />}

      </div>
    </DashboardLayout>
  );
}