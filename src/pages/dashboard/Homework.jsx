import { ClipboardList, CheckCircle, Clock, Flame } from "lucide-react";
import { grid, card, Stat, SH, Tag, PRIORITY } from "./StudentDashboard";

export default function Homework({ homework, toggleHW }) {
  return (
    <>
      <div style={grid("repeat(auto-fit,minmax(140px,1fr))", 16, 24)}>
        <Stat icon={ClipboardList} label="Total"     value={homework.length} color="#1e3a8a" />
        <Stat icon={CheckCircle}   label="Completed" value={homework.filter((h) => h.done).length} color="#166534" />
        <Stat icon={Clock}         label="Pending"   value={homework.filter((h) => !h.done).length} color="#92400e" />
      </div>

      <div style={card}>
        <SH>Homeworks</SH>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {homework.map((hw) => {
            const p = PRIORITY[hw.priority];
            const late = !hw.done && new Date(hw.due) < new Date();
            return (
              <div key={hw.id} style={{ border: `1px solid ${hw.done ? "#e2e8f0" : p.border}`, borderRadius: 8, padding: "20px 24px", background: hw.done ? "#f8fafc" : p.bg, opacity: hw.done ? 0.6 : 1, transition: "all 0.2s" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <input type="checkbox" checked={hw.done} onChange={() => toggleHW(hw.id)} style={{ marginTop: 4, cursor: "pointer", accentColor: "#1e3a8a", width: 18, height: 18 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                      <Tag bg={hw.done ? "#cbd5e1" : "#1e293b"} color={hw.done ? "#475569" : "#fff"}>{hw.subject}</Tag>
                      <Tag bg={p.bg} border={p.border} color={p.text}>{p.label} Priority</Tag>
                      {hw.done && <Tag bg="#f0fdf4" border="#86efac" color="#166534">Completed</Tag>}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", textDecoration: hw.done ? "line-through" : "none", marginBottom: 6 }}>{hw.title}</div>
                    <div style={{ fontSize: 14, color: "#475569", lineHeight: 1.6, marginBottom: 12 }}>{hw.desc}</div>
                    <div style={{ display: "flex", gap: 20, fontSize: 13, color: "#64748b" }}>
                      <span>Instructor: {hw.teacher}</span>
                      <span style={{ color: late ? "#991b1b" : "#64748b", fontWeight: late ? 600 : 400 }}>Due Date: {hw.due}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}