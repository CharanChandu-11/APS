import { Bus } from "lucide-react";
import { card, grid, SH, Col } from "../StudentDashboard";

export default function Transport({ transport }) {
  if (!transport || Object.keys(transport).length === 0) {
    return (
      <div style={card}>
        <SH>Transport Details</SH>
        <div style={{ color: "#94a3b8", textAlign: "center", padding: "20px" }}>No transport allocation found for this student.</div>
      </div>
    );
  }

  return (
    <div style={card}>
      <SH>Transport Details</SH>
      <div style={{ padding: "24px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <div style={{ background: "#1e3a8a", padding: "12px", borderRadius: "50%", color: "#fff" }}><Bus size={24} /></div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>{transport.route_name || transport.route || "Assigned Route"}</div>
            <div style={{ fontSize: 14, color: "#64748b" }}>Bus No: {transport.bus_no || transport.vehicle_no || "N/A"}</div>
          </div>
        </div>
        <div style={grid("repeat(auto-fit, minmax(150px, 1fr))", 24)}>
          <Col label="Morning Pickup" value={transport.pickup_time || "N/A"} bold />
          <Col label="Evening Drop" value={transport.drop_time || "N/A"} bold />
          <Col label="Driver Name" value={transport.driver_name || "N/A"} />
          <Col label="Driver Contact" value={transport.driver_contact || transport.driver_phone || "N/A"} />
        </div>
      </div>
    </div>
  );
}