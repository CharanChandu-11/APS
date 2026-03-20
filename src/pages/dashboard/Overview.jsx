import { School, Hash, FileText, AlertTriangle, TrendingUp, Calendar as CalIcon } from "lucide-react";
import { grid, card, Stat, SH, Lnk, Tag, PRIORITY } from "./StudentDashboard";

export default function Overview({ user, pending, avgScore, todayList, activeDay, homework, toggleHW, setTab }) {
  return (
    <>
      <div style={grid("repeat(auto-fit,minmax(160px,1fr))", 16, 24)}>
        <Stat icon={School} label="Class"         value={user?.class || "10-A"} color="#1e3a8a" />
        <Stat icon={Hash}   label="Roll No."      value={user?.rollNo || "42"}  color="#334155" />
        <Stat icon={FileText} label="Pending HW"  value={pending}               color={pending > 3 ? "#991b1b" : "#166534"} />
        <Stat icon={TrendingUp} label="Mid-term Avg." value={`${avgScore}%`}    color="#92400e" />
        <Stat icon={CalIcon} label="Today's Classes" value={todayList.length}   color="#0f766e" />
      </div>

      <div style={grid("1fr 1fr", 24)}>
        <div style={card}>
          <SH>Today's Schedule — {activeDay}</SH>
          {todayList.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #e2e8f0" }}>
              <div style={{ width: 4, height: 42, borderRadius: 2, background: p.color, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{p.sub}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{p.time} • Room {p.room}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={card}>
          <SH>Pending Homeworks</SH>
          {homework.filter((h) => !h.done).slice(0, 4).map((h) => {
            const p = PRIORITY[h.priority];
            const late = new Date(h.due) < new Date();
            return (
              <div key={h.id} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid #e2e8f0" }}>
                <input type="checkbox" onChange={() => toggleHW(h.id)} style={{ marginTop: 4, cursor: "pointer", accentColor: "#1e3a8a" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{h.subject}</div>
                  <div style={{ fontSize: 13, color: "#475569", marginTop: 2 }}>{h.title}</div>
                  <div style={{ fontSize: 12, color: late ? "#991b1b" : "#64748b", marginTop: 4 }}>Due: {h.due}</div>
                </div>
                <Tag bg={p.bg} border={p.border} color={p.text}>{p.label}</Tag>
              </div>
            );
          })}
          <Lnk onClick={() => setTab("homework")}>View all Homeworks →</Lnk>
        </div>
      </div>
    </>
  );
}