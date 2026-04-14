import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";
import { CheckCircle, AlertTriangle } from "lucide-react";

const NAV = [
  { icon: "📊", label: "Overview",   path: "/dashboard/employee" },
  { icon: "📅", label: "Attendance", path: "/dashboard/employee/attendance" },
  { icon: "💰", label: "Payroll",    path: "/dashboard/employee/payroll" },
  { icon: "📋", label: "Tasks",      path: "/dashboard/employee/tasks" },
  { icon: "📢", label: "Notices",    path: "/dashboard/employee/notices" },
];

const ATTENDANCE_LOG = [
  { date: "2026-03-13", status: "present", in: "8:52 AM", out: "4:05 PM" },
  { date: "2026-03-12", status: "present", in: "8:48 AM", out: "4:10 PM" },
  { date: "2026-03-11", status: "present", in: "9:02 AM", out: "4:00 PM" },
  { date: "2026-03-10", status: "absent",  in: "—",       out: "—"       },
  { date: "2026-03-09", status: "present", in: "8:55 AM", out: "4:15 PM" },
  { date: "2026-03-08", status: "present", in: "8:50 AM", out: "4:00 PM" },
  { date: "2026-03-07", status: "half",    in: "8:55 AM", out: "1:00 PM" },
  { date: "2026-03-06", status: "present", in: "8:49 AM", out: "4:08 PM" },
];

const PAYROLL = [
  { month: "February 2026", gross: 42000, deductions: 4800, net: 37200, status: "Paid", date: "2026-03-01" },
  { month: "January 2026",  gross: 42000, deductions: 4800, net: 37200, status: "Paid", date: "2026-02-01" },
  { month: "December 2025", gross: 42000, deductions: 4800, net: 37200, status: "Paid", date: "2026-01-01" },
  { month: "November 2025", gross: 42000, deductions: 4600, net: 37400, status: "Paid", date: "2025-12-01" },
];

const TASKS = [
  { title: "Prepare monthly accounts report",       due: "2026-03-15", priority: "high",   done: false, from: "Admin Office"  },
  { title: "Update student fee records for March",  due: "2026-03-16", priority: "high",   done: false, from: "Principal"     },
  { title: "File vendor invoices",                  due: "2026-03-14", priority: "medium", done: true,  from: "Accounts Dept."},
  { title: "Inventory count – library books",       due: "2026-03-20", priority: "low",    done: false, from: "Admin Office"  },
  { title: "Reply to parent fee enquiries",         due: "2026-03-13", priority: "medium", done: false, from: "Principal"     },
  { title: "Update staff attendance register",      due: "2026-03-13", priority: "high",   done: true,  from: "HR Dept."      },
];

const NOTICES = [
  { title: "Staff Meeting – March 15 at 3 PM",       date: "2026-03-07", from: "Vice Principal" },
  { title: "Annual Sports Day – Duty Assignment",     date: "2026-03-10", from: "Admin Office"   },
  { title: "Salary Slip for February Released",       date: "2026-03-01", from: "Accounts Dept." },
  { title: "Office Timing Change – March 20",         date: "2026-03-12", from: "Principal"      },
];

const PRIORITY_STYLE = {
  high:   { bg: "#fef2f2", border: "#fecaca", text: "#dc2626", label: "High"   },
  medium: { bg: "#fffbeb", border: "#fde68a", text: "#d97706", label: "Medium" },
  low:    { bg: "#f0fdf4", border: "#bbf7d0", text: "#059669", label: "Low"    },
};

const ATTEND_STYLE = {
  present: { bg: "#f0fdf4", text: "#059669", border: "#bbf7d0", label: "Present"  },
  absent:  { bg: "#fef2f2", text: "#dc2626", border: "#fecaca", label: "Absent"   },
  half:    { bg: "#fffbeb", text: "#d97706", border: "#fde68a", label: "Half Day" },
};

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const [tab,   setTab]   = useState("overview");
  const [tasks, setTasks] = useState(TASKS);

  const toggleTask = (i) => setTasks((p) => p.map((t, j) => j === i ? { ...t, done: !t.done } : t));
  const presentDays = ATTENDANCE_LOG.filter((a) => a.status === "present").length;
  const pendingTasks = tasks.filter((t) => !t.done).length;

  return (
    <DashboardLayout title="Employee Dashboard" navItems={NAV}>

      <div style={tabBar}>
        {[["overview","📊","Overview"],["attendance","📅","Attendance"],["payroll","💰","Payroll"],["tasks","📋","My Tasks"],["notices","📢","Notices"]].map(([k,icon,label]) => (
          <button key={k} onClick={() => setTab(k)} style={tabBtn(tab === k)}>{icon} {label}</button>
        ))}
      </div>

      {/* ════════════════ OVERVIEW ════════════════ */}
      {tab === "overview" && (
        <>
          <div style={grid("repeat(auto-fit,minmax(160px,1fr))", 14, 24)}>
            <Stat icon="🏢" label="Department"    value={user.department} color="#d97706" />
            <Stat icon="🎫" label="Employee ID"   value={user.empId}      color="#2563eb" />
<Stat
  icon={<CheckCircle className="w-5 h-5 text-green-600" />}
  label="Present Days"
  value={`${presentDays}/${ATTENDANCE_LOG.length}`}
  color="#059669"
/>            <Stat icon="📋" label="Pending Tasks" value={pendingTasks}    color={pendingTasks > 2 ? "#dc2626" : "#059669"} />
          </div>

          <div style={grid("1fr 1fr", 20)}>
            {/* Recent attendance */}
            <div style={card}>
              <SH>📅 Recent Attendance</SH>
              {ATTENDANCE_LOG.slice(0, 5).map((a, i) => {
                const s = ATTEND_STYLE[a.status];
                return (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#0a1628" }}>{a.date}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8" }}>In: {a.in} &nbsp;·&nbsp; Out: {a.out}</div>
                    </div>
                    <span style={{ fontSize: 11, padding: "2px 9px", borderRadius: 100, background: s.bg, color: s.text, fontWeight: 700, border: `1px solid ${s.border}` }}>{s.label}</span>
                  </div>
                );
              })}
              <Lnk onClick={() => setTab("attendance")}>View full log →</Lnk>
            </div>

            {/* Pending tasks */}
            <div style={card}>
              <SH>📋 Pending Tasks</SH>
              {tasks.filter((t) => !t.done).slice(0, 4).map((t, i) => {
                const p = PRIORITY_STYLE[t.priority];
                return (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                    <input type="checkbox" onChange={() => toggleTask(tasks.indexOf(t))} style={{ marginTop: 3, cursor: "pointer", accentColor: "#0a1628" }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#0a1628", lineHeight: 1.3 }}>{t.title}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 3 }}>Due: {t.due} · {t.from}</div>
                    </div>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 100, background: p.bg, color: p.text, fontWeight: 700, border: `1px solid ${p.border}`, whiteSpace: "nowrap" }}>{p.label}</span>
                  </div>
                );
              })}
              <Lnk onClick={() => setTab("tasks")}>View all tasks →</Lnk>
            </div>
          </div>

          {/* Latest payslip */}
          <div style={card}>
            <SH>💰 Latest Salary — {PAYROLL[0].month}</SH>
            <div style={grid("repeat(auto-fit,minmax(140px,1fr))", 14)}>
              {[
                { label: "Gross Salary",  value: `₹${PAYROLL[0].gross.toLocaleString()}`,      color: "#0a1628" },
                { label: "Deductions",    value: `-₹${PAYROLL[0].deductions.toLocaleString()}`, color: "#dc2626" },
                { label: "Net Pay",       value: `₹${PAYROLL[0].net.toLocaleString()}`,         color: "#059669" },
                { label: "Payment Date",  value: PAYROLL[0].date,                               color: "#2563eb" },
              ].map(({ label, value, color }) => (
                <div key={label} style={{ background: "#f8faff", borderRadius: 12, padding: "16px 18px", border: "1px solid #e2e8f0", textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>{label}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ════════════════ ATTENDANCE ════════════════ */}
      {tab === "attendance" && (
        <div style={card}>
          <SH>📅 Attendance Log — March 2026</SH>

          {/* Monthly summary */}
          <div style={grid("repeat(auto-fit,minmax(120px,1fr))", 12, 24)}>
            {[
              { label: "Present",      val: ATTENDANCE_LOG.filter((a) => a.status === "present").length, color: "#059669" },
              { label: "Absent",       val: ATTENDANCE_LOG.filter((a) => a.status === "absent").length,  color: "#dc2626" },
              { label: "Half Day",     val: ATTENDANCE_LOG.filter((a) => a.status === "half").length,    color: "#d97706" },
              { label: "Total Logged", val: ATTENDANCE_LOG.length,                                       color: "#2563eb" },
            ].map(({ label, val, color }) => (
              <div key={label} style={{ background: "#f8faff", borderRadius: 10, padding: "14px", textAlign: "center", border: "1px solid #e2e8f0" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 900, color }}>{val}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Day-by-day rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ATTENDANCE_LOG.map((a, i) => {
              const s = ATTEND_STYLE[a.status];
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", border: "1px solid #e2e8f0", borderRadius: 12, background: "#fff", flexWrap: "wrap", gap: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#0a1628", minWidth: 120 }}>{a.date}</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>In: <strong>{a.in}</strong></div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>Out: <strong>{a.out}</strong></div>
                  <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: s.bg, color: s.text, fontWeight: 700, border: `1px solid ${s.border}` }}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ════════════════ PAYROLL ════════════════ */}
      {tab === "payroll" && (
        <div style={card}>
          <SH>💰 Salary Slips</SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {PAYROLL.map((p, i) => (
              <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: "20px 24px", background: i === 0 ? "#f8faff" : "#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, color: "#0a1628" }}>{p.month}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Payment credited: {p.date}</div>
                  </div>
                  <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 100, background: "#f0fdf4", color: "#059669", fontWeight: 700, border: "1px solid #bbf7d0" }}>✓ {p.status}</span>
                </div>
                <div style={grid("repeat(auto-fit,minmax(130px,1fr))", 12)}>
                  {[
                    { label: "Gross Salary",  value: `₹${p.gross.toLocaleString()}`,      color: "#0a1628" },
                    { label: "PF + Tax",      value: `-₹${p.deductions.toLocaleString()}`, color: "#dc2626" },
                    { label: "Net Pay",       value: `₹${p.net.toLocaleString()}`,         color: "#059669" },
                  ].map(({ label, value, color }) => (
                    <div key={label} style={{ background: "#f1f5f9", borderRadius: 10, padding: "12px 16px" }}>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>{label}</div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 800, color }}>{value}</div>
                    </div>
                  ))}
                </div>
                <button style={{ marginTop: 14, background: "#0a1628", color: "#fff", border: "none", borderRadius: 8, padding: "7px 18px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                  📄 Download Slip
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════ TASKS ════════════════ */}
      {tab === "tasks" && (
        <>
          <div style={grid("repeat(auto-fit,minmax(140px,1fr))", 14, 20)}>
            <Stat icon="📋" label="Total"     value={tasks.length}                         color="#2563eb" />
<Stat
  icon={<CheckCircle className="w-5 h-5 text-green-600" />}
  label="Completed"
  value={tasks.filter((t) => t.done).length}
  color="#059669"
/>            <Stat icon="⏳" label="Pending"   value={tasks.filter((t) => !t.done).length}  color="#d97706" />
          </div>

          <div style={card}>
            <SH>📋 All Tasks</SH>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {tasks.map((t, i) => {
                const p    = PRIORITY_STYLE[t.priority];
                const late = !t.done && new Date(t.due) < new Date();
                return (
                  <div key={i} style={{ border: `1px solid ${t.done ? "#e2e8f0" : p.border}`, borderRadius: 12, padding: "14px 18px", background: t.done ? "#f8faff" : p.bg, opacity: t.done ? 0.72 : 1, display: "flex", gap: 12, alignItems: "flex-start", transition: "all 0.2s" }}>
                    <input type="checkbox" checked={t.done} onChange={() => toggleTask(i)} style={{ marginTop: 3, cursor: "pointer", accentColor: "#0a1628", width: 16, height: 16 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#0a1628", textDecoration: t.done ? "line-through" : "none", marginBottom: 4 }}>{t.title}</div>
                      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 11, color: late ? "#dc2626" : "#94a3b8", fontWeight: late ? 700 : 400 }}>📅 Due: {t.due}</span>
                        <span style={{ fontSize: 11, color: "#64748b" }}>👤 {t.from}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 10, padding: "2px 9px", borderRadius: 100, background: p.bg, color: p.text, fontWeight: 700, border: `1px solid ${p.border}`, whiteSpace: "nowrap" }}>{p.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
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
                <span style={{ fontSize: 10, padding: "2px 9px", borderRadius: 100, background: "#fffbeb", color: "#d97706", fontWeight: 700, border: "1px solid #fde68a" }}>Staff</span>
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

function Lnk({ onClick, children }) {
  return <button onClick={onClick} style={{ background: "none", border: "none", color: "#2563eb", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", padding: "8px 0 0", display: "block" }}>{children}</button>;
}

const card   = { background: "#fff", borderRadius: 16, padding: "22px 24px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", marginBottom: 20 };
const tabBar = { display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" };
const tabBtn = (a) => ({ padding: "9px 18px", borderRadius: 9, border: "1px solid", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)", background: a ? "#0a1628" : "#fff", color: a ? "#fff" : "#64748b", borderColor: a ? "#0a1628" : "#e2e8f0", transition: "all 0.18s" });
const grid   = (cols, gap, mb = 0) => ({ display: "grid", gridTemplateColumns: cols, gap, marginBottom: mb });