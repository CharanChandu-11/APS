import { useState } from "react";
import { useInView } from "../../hooks/useInView";
import { useNotices, NOTICE_TAG_COLORS, SCHOOL_GLANCE } from "../../data/constants";
import { Section, Container } from "../ui";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function NoticeBoard() {
  const [ref, inView] = useInView();
  // Call the custom hook to fetch notices
  const { NOTICES, loading } = useNotices();

  return (
    <Section id="noticeboard" style={{ background: "#f8faff" }}>
      <Container>
        <div className="notice-grid" ref={ref}>
          {/* ── Left: Notices ── */}
          <div style={fadeUp(inView, 0)}>
            <div style={redTag}>📋 Notice Board</div>
            <h2 style={heading}>
              Latest <br />
              <span style={{ color: "#c9a84c" }}>Announcements</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {loading ? (
                <div style={{ color: "#94a3b8", fontSize: 14, fontFamily: "var(--font-body)", fontStyle: "italic", padding: "20px 0" }}>
                  Loading announcements...
                </div>
              ) : NOTICES.length > 0 ? (
                NOTICES.map((notice, i) => (
                  <NoticeItem key={notice.id || i} notice={notice} />
                ))
              ) : (
                <div style={{ color: "#94a3b8", fontSize: 14, fontFamily: "var(--font-body)", padding: "20px 0" }}>
                  No new announcements at this time.
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Quick Info Panel ── */}
          <div style={fadeUp(inView, 0.18)}>
            <GlancePanel />
          </div>
        </div>
      </Container>

      <style>{`
        .notice-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }
        @media (max-width: 768px) {
          .notice-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function NoticeItem({ notice }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const tagColor = NOTICE_TAG_COLORS[notice.tag] || "#64748b";

  return (
    <div
      onClick={() => setIsExpanded(!isExpanded)}
      style={{
        ...noticeCardBase,
        flexDirection: "column", // Stack header and content vertically
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(10,22,60,0.12)";
        e.currentTarget.style.borderColor = "#c9a84c";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      {/* Top Row: Date, Title, Tag, and Arrow */}
      <div style={{ display: "flex", gap: 14, width: "100%", alignItems: "flex-start" }}>
        <span style={dateStyle}>{notice.date}</span>

        <div style={{ flex: 1 }}>
          <p style={noticeTitleStyle}>
            {notice.hot && <HotBadge />}
            {notice.title}
          </p>
          <span
            style={{
              background: `${tagColor}18`,
              color: tagColor,
              fontSize: 10,
              padding: "2px 9px",
              borderRadius: 9999,
              fontWeight: 600,
              fontFamily: "var(--font-body)",
            }}
          >
            {notice.tag}
          </span>
        </div>

        <span style={{ color: "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </div>

      {/* Expanded Content Area */}
      {isExpanded && (
        <div style={{
          marginTop: 16,
          paddingTop: 16,
          borderTop: "1px solid #e2e8f0",
          color: "#475569",
          fontSize: 13,
          lineHeight: 1.6,
          fontFamily: "var(--font-body)",
          width: "100%",
          animation: "fadeIn 0.3s ease"
        }}>
          {/* Note: It looks for 'content' first, and falls back to 'excerpt' if content isn't mapped */}
          {notice.content || notice.excerpt || "No additional details available."}
        </div>
      )}

      {/* Simple animation for the dropdown */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function HotBadge() {
  return (
    <span
      style={{
        background: "#dc2626",
        color: "#fff",
        fontSize: 9,
        padding: "2px 6px",
        borderRadius: 9999,
        marginRight: 8,
        fontWeight: 700,
        letterSpacing: 1,
        fontFamily: "var(--font-body)",
        verticalAlign: "middle",
      }}
    >
      NEW
    </span>
  );
}

function GlancePanel() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0a1628, #1e3260)",
        borderRadius: 20,
        padding: 36,
        color: "#fff",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "rgba(201,168,76,0.2)",
          color: "#c9a84c",
          borderRadius: 9999,
          padding: "5px 16px",
          fontSize: 11,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 24,
          fontFamily: "var(--font-body)",
          fontWeight: 600,
        }}
      >
        Quick Info
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 22,
          marginBottom: 28,
          color: "#fff",
        }}
      >
        School at a Glance
      </h3>

      {SCHOOL_GLANCE.map(([key, val]) => (
        <div
          key={key}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            fontFamily: "var(--font-body)",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.58)", fontSize: 14 }}>{key}</span>
          <span style={{ color: "#c9a84c", fontWeight: 600, fontSize: 14 }}>{val}</span>
        </div>
      ))}

      <button
        style={{
          marginTop: 28,
          width: "100%",
          background: "linear-gradient(135deg, #c9a84c, #e2c27a)",
          color: "#0a1628",
          border: "none",
          borderRadius: 10,
          padding: "13px",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "var(--font-body)",
          transition: "opacity 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Download Prospectus
      </button>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────

const fadeUp = (inView, delay) => ({
  opacity: inView ? 1 : 0,
  transform: inView ? "translateY(0)" : "translateY(24px)",
  transition: `all 0.7s ease ${delay}s`,
});

const redTag = {
  display: "inline-block",
  background: "rgba(220,38,38,0.1)",
  color: "#dc2626",
  borderRadius: 9999,
  padding: "5px 16px",
  fontSize: 11,
  letterSpacing: 3,
  textTransform: "uppercase",
  marginBottom: 18,
  fontFamily: "var(--font-body)",
  fontWeight: 600,
};

const heading = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
  fontWeight: 800,
  color: "#0a1628",
  marginBottom: 28,
  lineHeight: 1.2,
};

const noticeCardBase = {
  display: "flex",
  background: "#fff",
  borderRadius: 12,
  padding: "15px 18px",
  border: "1px solid var(--border)",
  cursor: "pointer",
  transition: "all 0.22s ease",
  boxShadow: "var(--shadow-sm)",
};

const dateStyle = {
  minWidth: 52,
  fontSize: 10,
  color: "#94a3b8",
  fontFamily: "var(--font-body)",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: 1,
  paddingTop: 2,
};

const noticeTitleStyle = {
  color: "#1e293b",
  fontSize: 14,
  fontWeight: 600,
  fontFamily: "var(--font-body)",
  marginBottom: 6,
  lineHeight: 1.4,
};