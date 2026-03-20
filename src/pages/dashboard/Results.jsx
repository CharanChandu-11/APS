import { grid, card, SH, RESULTS } from "./StudentDashboard";

export default function Results({ avgScore }) {
  return (
    <div style={card}>
      <SH>Mid-Term Examination Results</SH>

      <div style={grid("repeat(auto-fit,minmax(220px,1fr))", 16)}>
        {RESULTS.map((r) => {
          const clr = r.mid >= 90 ? "#166534" : r.mid >= 75 ? "#1e3a8a" : "#92400e";

          return (
            <div
              key={r.subject}
              style={{
                background: "#f8fafc",
                borderRadius: 8,
                padding: "20px 24px",
                border: "1px solid #e2e8f0"
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#0f172a",
                  marginBottom: 12,
                  textTransform: "uppercase",
                  letterSpacing: 0.5
                }}
              >
                {r.subject}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 6,
                  marginBottom: 12
                }}
              >
                <span
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: clr,
                    lineHeight: 1
                  }}
                >
                  {r.mid}
                </span>

                <span
                  style={{
                    fontSize: 14,
                    color: "#64748b"
                  }}
                >
                  /100
                </span>

                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: 24,
                    fontWeight: 700,
                    color: clr
                  }}
                >
                  {r.grade}
                </span>
              </div>

              <div
                style={{
                  height: 4,
                  background: "#e2e8f0",
                  borderRadius: 2
                }}
              >
                <div
                  style={{
                    width: `${r.mid}%`,
                    height: "100%",
                    background: clr,
                    borderRadius: 2
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 24,
          padding: "24px 32px",
          background: "#0f172a",
          borderRadius: 8,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16
        }}
      >
        <div
          style={{
            color: "#cbd5e1",
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: 0.5,
            textTransform: "uppercase"
          }}
        >
          Overall Institutional Average
        </div>

        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: "#facc15"
          }}
        >
          {avgScore}%
        </div>
      </div>
    </div>
  );
}