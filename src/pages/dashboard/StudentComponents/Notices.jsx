// 1. Remove NOTICES from this import
import { card, SH, Tag } from "../StudentDashboard";
// 2. Import the live data hook
import { useDashboardData } from "../../../hooks/useDashboardData";

export default function Notices() {
  // 3. Grab the live notifications from the API
  const { notifications, loading } = useDashboardData();

  return (
    <div style={card}>
      <SH>Official School Notices</SH>
      
      {/* 4. Add a loading and empty state fallback */}
      {loading ? (
        <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8" }}>
          Loading notices...
        </div>
      ) : notifications && notifications.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {notifications.map((n, i) => (
            <div 
              key={n.id || i} 
              style={{ 
                border: "1px solid #e2e8f0", 
                borderRadius: 8, 
                padding: "20px 24px", 
                background: "#f8fafc", 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                gap: 16, 
                flexWrap: "wrap" 
              }}
            >
              <div>
                {/* Fallback to n.message if the backend uses 'message' instead of 'title' */}
                <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", marginBottom: 8 }}>
                  {n.title || n.message}
                </div>
                <div style={{ fontSize: 13, color: "#64748b" }}>
                  Date: {n.date || n.created_at || "Recently"} &nbsp;|&nbsp; Issued By: {n.from || "Administration"}
                </div>
              </div>
              <Tag bg="#e0e7ff" border="#c7d2fe" color="#3730a3">Official Notice</Tag>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8" }}>
          No official notices at this time.
        </div>
      )}
    </div>
  );
}