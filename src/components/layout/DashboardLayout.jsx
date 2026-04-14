import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LogOut, Home, ChevronLeft, ChevronRight } from "lucide-react";
// Import the new Notification Bell!
import NotificationBell from "./NotificationBell";

const ROLE_COLORS = { student: "#1e3a8a", teacher: "#0f766e", admin: "#991b1b", employee: "#92400e" };
const ROLE_BG     = { student: "#eff6ff", teacher: "#f0fdf4", admin: "#fef2f2",  employee: "#fffbeb" };

export default function DashboardLayout({ title, navItems, activeTab, onNavClick, children }) {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user) { navigate("/"); return null; }

  const color = ROLE_COLORS[user.role] || "#1e293b";
  const bg    = ROLE_BG[user.role] || "#f1f5f9";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "var(--font-body)" }}>

      {/* ── Sidebar ── */}
      <aside style={{ width: sidebarOpen ? 240 : 68, flexShrink: 0, background: "#0f172a", transition: "width 0.28s ease", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh", overflow: "hidden", boxShadow: "4px 0 20px rgba(0,0,0,0.05)" }}>
    
        {/* Logo row */}
        <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 6, background: "linear-gradient(135deg,#c9a84c,#e2c27a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "#0f172a", flexShrink: 0, fontFamily: "var(--font-display)" }}>A</div>
          {sidebarOpen && <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>APS<br /><span style={{ color: "#c9a84c", fontSize: 11, fontWeight: 600 }}>Portal</span></div>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ marginLeft: "auto", background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", padding: 4, flexShrink: 0 }}>
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

        {/* User card */}
        <div style={{ padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, color: "#fff", fontWeight: 600 }}>{user.avatar || user.name.charAt(0)}</div>
            {sidebarOpen && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{user.name}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>{user.role}</div>
              </div>
            )}
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => onNavClick(item.id)}
                style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "12px 14px", borderRadius: 6, border: "none", background: active ? `${color}` : "transparent", color: active ? "#fff" : "#94a3b8", cursor: "pointer", marginBottom: 4, transition: "all 0.15s ease", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: active ? 600 : 500, textAlign: "left", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#fff"; } }}
                onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; } }}
              >
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 20, flexShrink: 0 }}>
                  {item.icon}
                </span>
                {sidebarOpen && item.label}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <button onClick={() => { logout(); navigate("/"); }}
            style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "12px 14px", borderRadius: 6, border: "none", background: "transparent", color: "#64748b", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500, transition: "all 0.15s ease", whiteSpace: "nowrap" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(153,27,27,0.15)"; e.currentTarget.style.color = "#f87171"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#64748b"; }}
          >
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 20, flexShrink: 0 }}>
              <LogOut size={18} />
            </span>
            {sidebarOpen && "Sign Out"}
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Topbar */}
        <header style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "0 32px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 2px rgba(0,0,0,0.02)" }}>
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "#0f172a", lineHeight: 1, margin: 0 }}>{title}</h1>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 4, fontWeight: 500 }}>
              {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            
            {/* 🔔 NEW NOTIFICATION BELL MOUNTED HERE */}
            <NotificationBell />

            <div style={{ background: bg, border: `1px solid ${color}30`, borderRadius: 6, padding: "8px 16px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 16 }}>{user.avatar}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{user.name}</div>
                <div style={{ fontSize: 11, color, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 600, marginTop: 2 }}>{user.role} {user.empId || user.rollNo ? `• ${user.empId || user.rollNo}` : ""}</div>
              </div>
            </div>
            <button onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 6, background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: 6, padding: "8px 16px", fontSize: 13, color: "#475569", cursor: "pointer", fontFamily: "var(--font-body)", fontWeight: 600, transition: "all 0.15s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#e2e8f0"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#f8fafc"; }}
            >
              <Home size={16} />
              <span>Back to Site</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
          {children}
        </main>
      </div>
    </div>
  );
}   