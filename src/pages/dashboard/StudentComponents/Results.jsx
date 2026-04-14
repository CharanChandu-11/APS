import { TrendingUp, BookOpen, Award } from "lucide-react";
import { grid, card, SH, Stat } from "../StudentDashboard";

export default function Results({ results, avgScore }) {
  // Safely extract data from the new schema
  const resultsData = results || {};
  const resultsArray = resultsData.results || [];
  const totalExams = resultsData.total_exams || 0;
  
  // Use the API's overall average if it exists, otherwise fallback
  const overallAvg = resultsData.overall_average || avgScore || 0;

  return (
    <>
      {/* ── Top Statistics Row ── */}
      <div style={grid("repeat(auto-fit,minmax(200px,1fr))", 16, 24)}>
        <Stat icon={BookOpen} label="Exams Taken" value={totalExams} color="#1e3a8a" />
        <Stat icon={TrendingUp} label="Overall Average" value={`${overallAvg}%`} color="#0f766e" />
        <Stat 
          icon={Award} 
          label="Performance Status" 
          value={overallAvg >= 75 ? "Excellent" : overallAvg >= 50 ? "Good" : "Needs Work"} 
          color={overallAvg >= 75 ? "#166534" : "#d97706"} 
        />
      </div>

      <div style={card}>
        <SH>Examination Results</SH>

        {resultsArray.length > 0 ? (
          <div style={grid("repeat(auto-fit,minmax(220px,1fr))", 16)}>
            {resultsArray.map((r, i) => {
              // Gracefully handle different potential keys from the backend
              const score = r.obtained_marks || r.score || r.marks || 0; 
              const total = r.total_marks || r.total || 100;
              const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
              const clr = percentage >= 90 ? "#166534" : percentage >= 75 ? "#1e3a8a" : "#92400e";

              return (
                <div key={r.id || r.subject || i} style={{ background: "#f8fafc", borderRadius: 8, padding: "20px 24px", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a", marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    {r.subject || r.subject_name || "Subject"}
                  </div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 12 }}>
                    <span style={{ fontSize: 36, fontWeight: 700, color: clr, lineHeight: 1 }}>{score}</span>
                    <span style={{ fontSize: 14, color: "#64748b" }}>/{total}</span>
                    <span style={{ marginLeft: "auto", fontSize: 24, fontWeight: 700, color: clr }}>{r.grade || "N/A"}</span>
                  </div>

                  <div style={{ height: 4, background: "#e2e8f0", borderRadius: 2 }}>
                    <div style={{ width: `${percentage}%`, height: "100%", background: clr, borderRadius: 2 }} />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: "30px", textAlign: "center", color: "#94a3b8", fontSize: 14 }}>
            <Award size={32} color="#cbd5e1" style={{ margin: "0 auto 12px" }} />
            No examination results available yet.
          </div>
        )}

        {/* Bottom Highlight Bar */}
        <div style={{ marginTop: 24, padding: "24px 32px", background: "#0f172a", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ color: "#cbd5e1", fontSize: 15, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase" }}>
            Overall Institutional Average
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#facc15" }}>
            {overallAvg}%
          </div>
        </div>
      </div>
    </>
  );
}