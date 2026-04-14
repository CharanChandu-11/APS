import { card, SH, Col, Tag } from "../StudentDashboard";

// Defined locally to completely remove dependencies on static mock files
const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Timetable({ user, activeDay, setActiveDay, liveTimetable }) {
  const dayBtn = (a) => ({ 
    padding: "8px 20px", borderRadius: 4, border: "1px solid", fontSize: 13, 
    fontWeight: 500, cursor: "pointer", background: a ? "#1e3a8a" : "#f8fafc", 
    color: a ? "#fff" : "#475569", borderColor: a ? "#1e3a8a" : "#cbd5e1", 
    transition: "all 0.1s ease" 
  });

  // The API keys are lowercase (e.g., 'monday'), so we convert the activeDay string
  const currentDayKey = activeDay.toLowerCase();
  const dayData = liveTimetable ? liveTimetable[currentDayKey] : null;
  const schedule = dayData ? dayData.slots : [];

  return (
    <div style={card}>
      <SH>Weekly Timetable — Class {user?.class || "N/A"}</SH>
      
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {WEEK_DAYS.map((day) => (
          <button key={day} onClick={() => setActiveDay(day)} style={dayBtn(activeDay === day)}>
            {day}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {schedule.length > 0 ? (
          schedule.map((period, i) => {
            const isBreak = period.time_slot?.is_break;
            const periodName = period.time_slot?.name || `Period ${i + 1}`;
            const timeRange = period.time_slot?.time_range || "N/A";
            
            // If it's a break, label it as such. Otherwise, show the subject or "Free Period"
            const subject = period.subject || (isBreak ? periodName : "Free Period");
            const color = isBreak ? "#94a3b8" : "#1e3a8a"; // Grey for breaks, Blue for classes

            return (
              <div 
                key={period.time_slot?.id || i} 
                style={{ 
                  display: "flex", 
                  borderRadius: 6, 
                  overflow: "hidden", 
                  border: "1px solid #e2e8f0", 
                  background: isBreak ? "#f1f5f9" : "#f8fafc" // Slightly darker background for breaks
                }}
              >
                <div style={{ width: 6, background: color, flexShrink: 0 }} />
                <div style={{ display: "flex", flex: 1, padding: "16px 20px", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
                  <Col label="Time" value={timeRange} bold />
                  <Col label={isBreak ? "Break" : "Subject"} value={subject} color={color} bold />
                  
                  {/* Hide Teacher and Room columns if it's a lunch/break period */}
                  {!isBreak && (
                    <>
                      <Col label="Teacher" value={period.teacher} />
                      <Col label="Room" value={period.room_number} bold />
                    </>
                  )}
                  
                  <Tag bg="#fff" border="#cbd5e1" color="#475569">{periodName}</Tag>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ padding: "30px", textAlign: "center", color: "#94a3b8", fontSize: 14 }}>
            No classes scheduled for {activeDay}.
          </div>
        )}
      </div>
    </div>
  );
}