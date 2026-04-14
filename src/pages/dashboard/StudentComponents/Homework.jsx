import { FileText, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { card, grid, SH, Tag, PRIORITY, Stat } from "../StudentDashboard";

export default function Homework({ homework, stats, toggleHW }) {
  // Safe fallbacks
  const hwArray = Array.isArray(homework) ? homework : [];
  const hwStats = stats || {};

  return (
    <>
      {/* ── Top Statistics Row ── */}
      <div style={grid("repeat(auto-fit,minmax(200px,1fr))", 16, 24)}>
        <Stat icon={FileText} label="Total Assigned" value={hwStats.total || "0"} color="#1e3a8a" />
        <Stat icon={Clock} label="Pending" value={hwStats.pending || "0"} color="#d97706" />
        <Stat icon={AlertTriangle} label="Overdue" value={hwStats.overdue || "0"} color={hwStats.overdue > 0 ? "#991b1b" : "#64748b"} />
        <Stat icon={CheckCircle} label="Submitted" value={hwStats.submitted || "0"} color="#166534" />
      </div>

      {/* ── Homework List ── */}
      <div style={card}>
        <SH>Pending & Completed Homework</SH>
        {hwArray.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {hwArray.map((h) => {
              const p = PRIORITY[h.priority?.toLowerCase() || "medium"] || PRIORITY.medium;
              const isLate = h.is_overdue || new Date(h.due_date || h.due) < new Date();
              
              return (
                <div key={h.id} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "16px 20px", border: "1px solid #e2e8f0", borderRadius: 8, background: h.done ? "#f8fafc" : "#fff" }}>
                  <input 
                    type="checkbox" 
                    checked={h.done || false} 
                    onChange={() => toggleHW(h.id)} 
                    style={{ marginTop: 4, width: 16, height: 16, cursor: "pointer", accentColor: "#1e3a8a" }} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6, flexWrap: "wrap", gap: 8 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: h.done ? "#64748b" : "#0f172a" }}>
                        {h.subject || h.subject_name || "Subject"} — {h.title}
                      </div>
                      <Tag bg={p.bg} border={p.border} color={p.text}>{p.label}</Tag>
                    </div>
                    <div style={{ fontSize: 13, color: h.done ? "#94a3b8" : "#475569", lineHeight: 1.5, marginBottom: 10 }}>
                      {h.description || h.desc}
                    </div>
                    <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#64748b", flexWrap: "wrap" }}>
                      <span style={{ color: isLate && !h.done ? "#991b1b" : "inherit", fontWeight: isLate && !h.done ? 600 : 400 }}>
                        📅 Due: {h.due_date || h.due}
                      </span>
                      <span>👨‍🏫 By: {h.teacher || h.assigned_by || "Teacher"}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: "30px", textAlign: "center", color: "#94a3b8", fontSize: 14 }}>
            <CheckCircle size={32} color="#cbd5e1" style={{ margin: "0 auto 12px" }} />
            No homework assigned right now. You're all caught up!
          </div>
        )}
      </div>
    </>
  );
}