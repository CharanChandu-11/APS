import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  CalendarDays,
  FileText,
  CheckCircle,
  GraduationCap,
  Megaphone
} from "lucide-react";
import {
  BookOpen,
  School,
  Users
} from "lucide-react";
const NAV = [
  { icon: "📊", label: "Overview",    path: "/dashboard/teacher" },
  { icon: "📅", label: "My Classes",  path: "/dashboard/teacher/classes" },
  { icon: "📝", label: "Assignments", path: "/dashboard/teacher/assignments" },
{
  icon: <CheckCircle className="w-5 h-5 text-green-600" />,
  label: "Attendance",
  path: "/dashboard/teacher/attendance"
},  { icon: "🎓", label: "Students",    path: "/dashboard/teacher/students" },
  { icon: "📢", label: "Notices",     path: "/dashboard/teacher/notices" },
];

const MY_CLASSES = [
  { class: "X-A",  subject: "Mathematics", students: 42, time: "8:00 AM",  room: "101",  days: "Mon / Wed / Fri" },
  { class: "X-B",  subject: "Mathematics", students: 40, time: "9:30 AM",  room: "102",  days: "Mon / Wed / Fri" },
  { class: "IX-A", subject: "Mathematics", students: 44, time: "11:15 AM", room: "101",  days: "Tue / Thu / Sat" },
  { class: "IX-B", subject: "Mathematics", students: 41, time: "12:45 PM", room: "103",  days: "Tue / Thu / Sat" },
];

const ASSIGNMENTS = [
  { class: "X-A",  title: "Quadratic Equations – Ex 4.3", due: "2026-03-15", submitted: 38, total: 42, status: "active"    },
  { class: "X-B",  title: "Quadratic Equations – Ex 4.3", due: "2026-03-15", submitted: 35, total: 40, status: "active"    },
  { class: "IX-A", title: "Linear Equations – Ch. 3",     due: "2026-03-13", submitted: 44, total: 44, status: "closed"    },
  { class: "IX-B", title: "Linear Equations – Ch. 3",     due: "2026-03-13", submitted: 40, total: 41, status: "closed"    },
  { class: "X-A",  title: "Polynomials – Practice Set",   due: "2026-03-20", submitted:  0, total: 42, status: "upcoming"  },
];

const ATTENDANCE = [
  { class: "X-A",  present: 40, absent: 2, total: 42 },
  { class: "X-B",  present: 37, absent: 3, total: 40 },
  { class: "IX-A", present: 42, absent: 2, total: 44 },
  { class: "IX-B", present: 39, absent: 2, total: 41 },
];

const NOTICES = [
  { title: "Staff Meeting – March 15 at 3 PM",        date: "2026-03-07", from: "Vice Principal" },
  { title: "Exam paper submission deadline – Mar 18",  date: "2026-03-10", from: "Exam Cell" },
  { title: "Annual Sports Day duty roaster released",  date: "2026-03-11", from: "Admin Office" },
  { title: "New academic calendar uploaded on portal", date: "2026-03-12", from: "Principal" },
];

const STUDENTS_SAMPLE = ["Arjun Sharma","Priya Singh","Rohan Verma","Sneha Gupta","Aman Patel","Pooja Rani","Karan Mehta","Divya Rao","Rahul Khanna","Simran Kaur","Varun Nair","Ananya Joshi","Deepak Tiwari","Shreya Mishra","Manish Dubey","Kavya Reddy"];

const STATUS_STYLE = {
  active:   { bg: "#eff6ff", text: "#2563eb", border: "#bfdbfe", label: "Active"    },
  closed:   { bg: "#f0fdf4", text: "#059669", border: "#bbf7d0", label: "Closed"    },
  upcoming: { bg: "#fffbeb", text: "#d97706", border: "#fde68a", label: "Upcoming"  },
};

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("overview");

  const totalStudents = MY_CLASSES.reduce((a, c) => a + c.students, 0);
  const activeAssign  = ASSIGNMENTS.filter((a) => a.status === "active").length;

  return (
    <DashboardLayout title="Teacher Dashboard" navItems={NAV}>

      <div style={tabBar}>
        {[["overview", LayoutDashboard, "Overview"],
  ["classes", CalendarDays, "My Classes"],
  ["assignments", FileText, "Assignments"],
  ["attendance", CheckCircle, "Attendance"],
  ["students", GraduationCap, "Students"],
  ["notices", Megaphone, "Notices"]].map(([k,icon,label]) => (
          <button key={k} onClick={() => setTab(k)} style={tabBtn(tab === k)}>{icon} {label}</button>
        ))}
      </div>

      {/* ════════════════ OVERVIEW ════════════════ */}
      {tab === "overview" && (
        <>
          

<div style={grid("repeat(auto-fit,minmax(160px,1fr))", 14, 24)}>
  <Stat
    icon={<BookOpen className="w-5 h-5 text-green-600" />}
    label="Subject"
    value={user.subject}
    color="#059669"
  />
  <Stat
    icon={<School className="w-5 h-5 text-blue-600" />}
    label="Classes Assigned"
    value={MY_CLASSES.length}
    color="#2563eb"
  />
  <Stat
    icon={<Users className="w-5 h-5 text-purple-600" />}
    label="Total Students"
    value={totalStudents}
    color="#7c3aed"
  />
  <Stat
    icon={<FileText className="w-5 h-5 text-orange-600" />}
    label="Active Tasks"
    value={activeAssign}
    color="#d97706"
  />
</div>

          <div style={grid("1fr 1fr", 20)}>
            {/* Today's classes */}
            <div style={card}>
              <SH>📅 Today's Classes</SH>
              {MY_CLASSES.map((c, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628" }}>Class {c.class}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8" }}>{c.time} · Room {c.room} · {c.days}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#059669" }}>{c.students} students</div>
                    <div style={{ fontSize: 11, color: "#94a3b8" }}>{c.subject}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Attendance snapshot */}
            <div style={card}>
<SH className="flex items-center gap-2">
  <CheckCircle className="w-5 h-5 text-green-600" />
  Today's Attendance
</SH>              {ATTENDANCE.map((a, i) => {
                const pct = Math.round((a.present / a.total) * 100);
                return (
                  <div key={i} style={{ padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#0a1628" }}>Class {a.class}</span>
                      <span style={{ fontSize: 13, color: "#059669", fontWeight: 600 }}>{a.present}/{a.total}</span>
                    </div>
                    <div style={{ height: 6, background: "#e2e8f0", borderRadius: 3 }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: pct >= 90 ? "#059669" : "#d97706", borderRadius: 3 }} />
                    </div>
                    {a.absent > 0 && <div style={{ fontSize: 11, color: "#dc2626", marginTop: 3 }}>{a.absent} absent today</div>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Assignment status */}
          <div style={card}>
            <SH>📝 Assignment Submissions (Active)</SH>
            <div style={grid("repeat(auto-fit,minmax(280px,1fr))", 14)}>
              {ASSIGNMENTS.filter((a) => a.status === "active").map((a, i) => {
                const pct = Math.round((a.submitted / a.total) * 100);
                return (
                  <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#0a1628", marginBottom: 4 }}>Class {a.class} — {a.title}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 10 }}>Due: {a.due}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginBottom: 5 }}>
                      <span>Submissions</span>
                      <span style={{ fontWeight: 700, color: "#0a1628" }}>{a.submitted}/{a.total} ({pct}%)</span>
                    </div>
                    <div style={{ height: 6, background: "#e2e8f0", borderRadius: 3 }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? "#059669" : "#2563eb", borderRadius: 3 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ════════════════ MY CLASSES ════════════════ */}
      {tab === "classes" && (
        <div style={card}>
          <SH>📚 Assigned Classes</SH>
          <div style={grid("repeat(auto-fit,minmax(260px,1fr))", 18)}>
            {MY_CLASSES.map((c, i) => (
              <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
                <div style={{ background: "#0a1628", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 900, color: "#c9a84c" }}>Class {c.class}</div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: "#fff", fontFamily: "var(--font-display)" }}>{c.students}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)" }}>students</div>
                  </div>
                </div>
                <div style={{ padding: "16px 20px", background: "#f8faff" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628", marginBottom: 10 }}>{c.subject}</div>
                  {[["⏰", c.time], ["🚪", `Room ${c.room}`], ["📅", c.days]].map(([ico, val]) => (
                    <div key={val} style={{ fontSize: 13, color: "#64748b", marginBottom: 5 }}>{ico} {val}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════ ASSIGNMENTS ════════════════ */}
      {tab === "assignments" && (
        <div style={card}>
          <SH>📝 All Assignments</SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ASSIGNMENTS.map((a, i) => {
              const s   = STATUS_STYLE[a.status];
              const pct = a.total > 0 ? Math.round((a.submitted / a.total) * 100) : 0;
              return (
                <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "16px 20px", background: "#fff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 3 }}>Class {a.class} · Mathematics</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628" }}>{a.title}</div>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>Due: {a.due}</div>
                    </div>
                    <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: s.bg, color: s.text, fontWeight: 700, border: `1px solid ${s.border}` }}>{s.label}</span>
                  </div>
                  {a.status !== "upcoming" && (
                    <>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginBottom: 6 }}>
                        <span>Submissions</span>
                        <span style={{ fontWeight: 700, color: "#0a1628" }}>{a.submitted} / {a.total} ({pct}%)</span>
                      </div>
                      <div style={{ height: 6, background: "#e2e8f0", borderRadius: 3 }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? "#059669" : "#2563eb", borderRadius: 3 }} />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ════════════════ ATTENDANCE ════════════════ */}
      {tab === "attendance" && (
        <div style={card}>
          <SH className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Class Attendance — Today
          </SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {ATTENDANCE.map((a, i) => {
              const pct = Math.round((a.present / a.total) * 100);
              return (
                <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "18px 22px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color: "#0a1628" }}>Class {a.class}</div>
                    <div style={{ display: "flex", gap: 16, fontSize: 13 }}>
                      <span style={{ color: "#059669", fontWeight: 700 }}>✓ Present: {a.present}</span>
                      <span style={{ color: "#dc2626", fontWeight: 700 }}>✗ Absent: {a.absent}</span>
                      <span style={{ color: "#64748b" }}>Total: {a.total}</span>
                    </div>
                  </div>
                  <div style={{ height: 10, background: "#e2e8f0", borderRadius: 5 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: pct >= 90 ? "#059669" : "#d97706", borderRadius: 5 }} />
                  </div>
                  <div style={{ fontSize: 12, color: pct >= 90 ? "#059669" : "#d97706", fontWeight: 700, marginTop: 5 }}>{pct}% attendance</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ════════════════ STUDENTS ════════════════ */}
      {tab === "students" && (
        <div>
          {MY_CLASSES.map((cls, ci) => (
            <div key={ci} style={{ ...card, marginBottom: 20 }}>
              <SH>Class {cls.class} — {cls.students} Students</SH>
              <div style={grid("repeat(auto-fill,minmax(190px,1fr))", 10)}>
                {STUDENTS_SAMPLE.slice(0, 12).map((name, si) => (
                  <div key={si} style={{ display: "flex", alignItems: "center", gap: 10, background: "#f8faff", borderRadius: 10, padding: "10px 12px", border: "1px solid #e2e8f0" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#0a1628", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#c9a84c", fontWeight: 800, fontFamily: "var(--font-display)", flexShrink: 0 }}>
                      {si + 1 + ci * 16}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#0a1628", lineHeight: 1.2 }}>{name}</div>
                      <div style={{ fontSize: 10, color: "#94a3b8" }}>Roll: {(ci + 1) * 100 + si + 1}</div>
                    </div>
                  </div>
                ))}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "#f1f5f9", borderRadius: 10, padding: "10px", border: "1px dashed #cbd5e1", fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>
                  +{cls.students - 12} more
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ════════════════ NOTICES ════════════════ */}
      {tab === "notices" && (
        <div style={card}>
          <SH>📢 Staff Notices</SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {NOTICES.map((n, i) => (
              <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "16px 20px", background: "#f8faff", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628", marginBottom: 6 }}>{n.title}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>📅 {n.date} &nbsp;·&nbsp; By: {n.from}</div>
                </div>
                <span style={{ fontSize: 10, padding: "2px 9px", borderRadius: 100, background: "#eff6ff", color: "#2563eb", fontWeight: 700, border: "1px solid #bfdbfe" }}>Staff</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </DashboardLayout>
  );
}

function Stat({ icon, label, value, color }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", border: "1px solid #e2e8f0", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
        <div style={{ fontSize: 20, fontWeight: 900, color, fontFamily: "var(--font-display)", lineHeight: 1.2 }}>{value}</div>
      </div>
    </div>
  );
}

function SH({ children }) {
  return <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "#0a1628", marginBottom: 18, paddingBottom: 12, borderBottom: "2px solid #f1f5f9" }}>{children}</h3>;
}

const card   = { background: "#fff", borderRadius: 16, padding: "22px 24px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", marginBottom: 20 };
const tabBar = { display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" };
const tabBtn = (a) => ({ padding: "9px 18px", borderRadius: 9, border: "1px solid", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", background: a ? "#0a1628" : "#fff", color: a ? "#fff" : "#64748b", borderColor: a ? "#0a1628" : "#e2e8f0", transition: "all 0.18s" });
const grid   = (cols, gap, mb = 0) => ({ display: "grid", gridTemplateColumns: cols, gap, marginBottom: mb });