import { card, SH, Tag, NOTICES } from "./StudentDashboard";

export default function Notices() {
  return (
    <div style={card}>
      <SH>Official School Notices</SH>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {NOTICES.map((n, i) => (
          <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 8, padding: "20px 24px", background: "#f8fafc", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", marginBottom: 8 }}>{n.title}</div>
              <div style={{ fontSize: 13, color: "#64748b" }}>Date: {n.date} &nbsp;|&nbsp; Issued By: {n.from}</div>
            </div>
            <Tag bg="#e0e7ff" border="#c7d2fe" color="#3730a3">Official Notice</Tag>
          </div>
        ))}
      </div>
    </div>
  );
}