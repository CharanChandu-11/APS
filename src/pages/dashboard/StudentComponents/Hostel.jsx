import { Home } from "lucide-react";
import { card, grid, SH, Col } from "../StudentDashboard";

export default function Hostel({ hostel }) {
  if (!hostel || Object.keys(hostel).length === 0) {
    return (
      <div style={card}>
        <SH>Hostel Allocation</SH>
        <div style={{ color: "#94a3b8", textAlign: "center", padding: "20px" }}>No hostel allocation found for this student.</div>
      </div>
    );
  }

  return (
    <div style={card}>
      <SH>Hostel Allocation</SH>
      <div style={{ padding: "24px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <div style={{ background: "#0f766e", padding: "12px", borderRadius: "50%", color: "#fff" }}><Home size={24} /></div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>{hostel.block_name || hostel.hostel_name || "Assigned Block"}</div>
            <div style={{ fontSize: 14, color: "#64748b" }}>Room {hostel.room_no || "N/A"} • {hostel.room_type || "Standard"}</div>
          </div>
        </div>
        <div style={grid("repeat(auto-fit, minmax(150px, 1fr))", 24)}>
          <Col label="Warden Name" value={hostel.warden_name || "N/A"} bold />
          <Col label="Warden Contact" value={hostel.warden_contact || hostel.warden_phone || "N/A"} />
          <Col label="Mess Timing" value={hostel.mess_timing || "N/A"} />
        </div>
      </div>
    </div>
  );
}