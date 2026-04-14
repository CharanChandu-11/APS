import { School, Hash, FileText, TrendingUp, Calendar as CalIcon } from "lucide-react";
import { grid, card, Stat, SH, Lnk, Tag, PRIORITY } from "../StudentDashboard";

export default function Overview({ user, overview, homework, toggleHW, setTab }) {
  // Safe fallbacks to prevent crashes if the API is still loading or returns empty arrays
  const data = overview || {};
  const student = data.student || {};
  const stats = data.quick_stats || {};
  const perf = data.performance_summary || {};
  const events = data.upcoming_events || [];
  const todayClasses = data.today_timetable || [];

  // Check if present safely
  const isPresent = data.today_attendance?.status?.toLowerCase() === "present";

  return (
    <>
      {/* Top Stats Row */}
      <div style={grid("repeat(auto-fit,minmax(160px,1fr))", 16, 24)}>
        <Stat icon={School} label="Class"         value={student.class || user?.class || "N/A"} color="#1e3a8a" />
        <Stat icon={Hash}   label="Roll No."      value={student.roll_number || user?.rollNo || "N/A"} color="#334155" />
        <Stat icon={FileText} label="Pending HW"  value={stats.pending_homework || 0} color={(stats.pending_homework > 3) ? "#991b1b" : "#166534"} />
        <Stat icon={TrendingUp} label="Overall Avg." value={`${perf.average_percentage || 0}%`} color="#92400e" />
        <Stat icon={CalIcon} label="Upcoming Events" value={events.length} color="#0f766e" />
      </div>

      <div style={grid("1fr 1fr", 24)}>
        
        {/* Today's Timetable Box */}
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid #e2e8f0", marginBottom: 16 }}>
            <SH>Today's Schedule</SH>
            <span style={{ fontSize: 12, fontWeight: 600, color: isPresent ? "#166534" : "#64748b" }}>
              Attendance: {data.today_attendance?.status_text || "Not Marked"}
            </span>
          </div>

          {todayClasses.length > 0 ? (
            todayClasses.map((cls, i) => {
              const isBreak = cls.time_slot?.is_break;
              
              return (
                <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #e2e8f0" }}>
                  <div style={{ width: 4, height: 42, borderRadius: 2, background: isBreak ? "#94a3b8" : "#1e3a8a", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>
                      {/* Show "Lunch" if it's a break, otherwise show the subject */}
                      {isBreak ? cls.time_slot?.name : (cls.subject?.name || cls.subject || "Free Period")}
                    </div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
                      {cls.time_slot?.time_range || "N/A"} {!isBreak && cls.room_number ? `• Room ${cls.room_number}` : ""}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ fontSize: 13, color: "#94a3b8", padding: "10px 0", marginBottom: 12 }}>
              No classes scheduled for today.
            </div>
          )}
          <Lnk onClick={() => setTab("timetable")}>View Full Timetable →</Lnk>
        </div>

        {/* Dynamic Column (Homework & Events) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          
          {/* Pending Homework */}
          <div style={{ ...card, marginBottom: 0 }}>
            <SH>Pending Homework</SH>
            {homework && homework.filter((h) => !h.done).length > 0 ? (
              homework.filter((h) => !h.done).slice(0, 3).map((h) => {
                const p = PRIORITY[h.priority?.toLowerCase() || "medium"] || PRIORITY.medium;
                const late = new Date(h.due_date || h.due) < new Date();
                return (
                  <div key={h.id} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid #e2e8f0" }}>
                    <input type="checkbox" onChange={() => toggleHW(h.id)} style={{ marginTop: 4, cursor: "pointer", accentColor: "#1e3a8a" }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{h.subject || h.subject_name}</div>
                      <div style={{ fontSize: 13, color: "#475569", marginTop: 2 }}>{h.title}</div>
                      <div style={{ fontSize: 12, color: late ? "#991b1b" : "#64748b", marginTop: 4 }}>Due: {h.due_date || h.due}</div>
                    </div>
                    <Tag bg={p.bg} border={p.border} color={p.text}>{p.label}</Tag>
                  </div>
                );
              })
            ) : (
              <div style={{ fontSize: 13, color: "#94a3b8", padding: "10px 0", marginBottom: 12 }}>
                No pending homework. Great job!
              </div>
            )}
            <Lnk onClick={() => setTab("homework")}>View all Homework →</Lnk>
          </div>

          {/* Upcoming Events */}
          <div style={{ ...card, marginBottom: 0 }}>
            <SH>Upcoming Events</SH>
            {events.length > 0 ? (
              events.slice(0, 3).map((event, i) => {
                const dateStr = new Date(event.start_date || event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
                return (
                  <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #e2e8f0" }}>
                    <div style={{ width: 4, height: 42, borderRadius: 2, background: "#0f766e", flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{event.title}</div>
                      <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{dateStr} • {event.venue || "School Campus"}</div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div style={{ fontSize: 13, color: "#94a3b8", padding: "10px 0" }}>No upcoming events.</div>
            )}
          </div>
          
        </div>
      </div>
    </>
  );
}