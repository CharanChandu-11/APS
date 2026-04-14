import { ClipboardCheck, CheckCircle, XCircle } from "lucide-react";
import { grid, card, Stat, SH, Tag } from "../StudentDashboard";

export default function Attendance({ attendance, overview }) {
  // API returns records directly in the data array
  const records = Array.isArray(attendance?.data) ? attendance.data : [];
  
  // Grab the cool summary stats from the dashboard overview API!
  const summary = overview?.attendance_summary?.monthly || {};
  const overall = overview?.attendance_summary?.overall || {};
  
  return (
    <>
      <div style={grid("repeat(auto-fit,minmax(200px,1fr))", 16, 24)}>
        <Stat icon={ClipboardCheck} label="Overall Attendance" value={`${overall.percentage || 0}%`} color="#0f766e" />
        <Stat icon={CheckCircle} label={`${summary.month || "This"} Month Present`} value={summary.present || 0} color="#166534" />
        <Stat icon={XCircle} label={`${summary.month || "This"} Month Absent`} value={summary.absent || 0} color="#991b1b" />
      </div>
      
      <div style={card}>
        <SH>Recent Attendance Records</SH>
        {records.length > 0 ? records.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>{r.date}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{r.type || r.remarks || "Regular"}</div>
            </div>
            <div>
              <Tag bg={r.status?.toLowerCase() === "present" ? "#f0fdf4" : "#fef2f2"} color={r.status?.toLowerCase() === "present" ? "#166534" : "#991b1b"}>
                {r.status || "N/A"}
              </Tag>
            </div>
          </div>
        )) : (
          <div style={{ color: "#94a3b8", textAlign: "center", padding: "20px" }}>No recent attendance records found.</div>
        )}
      </div>
    </>
  );
}