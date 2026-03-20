import { card, SH, Col, Tag, DAYS, TIMETABLE } from "./StudentDashboard";

export default function Timetable({ user, activeDay, setActiveDay }) {
  const dayBtn = (a) => ({ padding: "8px 20px", borderRadius: 4, border: "1px solid", fontSize: 13, fontWeight: 500, cursor: "pointer", background: a ? "#1e3a8a" : "#f8fafc", color: a ? "#fff" : "#475569", borderColor: a ? "#1e3a8a" : "#cbd5e1", transition: "all 0.1s ease" });

  return (
    <div style={card}>
      <SH>Weekly Timetable — Class {user?.class || "10-A"}</SH>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {DAYS.map((day) => (
          <button key={day} onClick={() => setActiveDay(day)} style={dayBtn(activeDay === day)}>{day}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {(TIMETABLE[activeDay] || []).map((period, i) => (
          <div key={i} style={{ display: "flex", borderRadius: 6, overflow: "hidden", border: "1px solid #e2e8f0", background: "#f8fafc" }}>
            <div style={{ width: 6, background: period.color, flexShrink: 0 }} />
            <div style={{ display: "flex", flex: 1, padding: "16px 20px", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
              <Col label="Time" value={period.time} bold />
              <Col label="Subject" value={period.sub} color={period.color} bold />
              <Col label="Teacher" value={period.teacher} />
              <Col label="Room" value={period.room} bold />
              <Tag bg="#fff" border="#cbd5e1" color="#475569">Period {i + 1}</Tag>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}