import { card, grid, SH, Col, fonts, Tag } from "../StudentDashboard";

export default function Profile({ user, profile }) {
  // 1. Safely extract data, checking both the root object AND inside the user object
  const u = profile?.user || {};
  const s = profile?.student || u.student || {};
  const p = profile?.profile || u.profile || {};
  const parents = profile?.parents || u.parents || [];

  // 2. Format Class & Section string safely
  const className = s.class?.full_name || user?.class || "N/A";
  const sectionName = s.section?.name ? ` - Sec ${s.section.name}` : "";

  return (
    <>
      {/* ── Header Banner ── */}
      <div style={{ ...card, padding: "24px 32px" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ width: 90, height: 90, borderRadius: "50%", background: "#1e3a8a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 700, overflow: "hidden", flexShrink: 0, border: "4px solid #f8fafc", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
            {u.profile_photo && !u.profile_photo.includes("default") ? (
              <img src={u.profile_photo} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              u.name?.charAt(0) || user?.name?.charAt(0) || "S"
            )}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
              <h2 style={{ fontSize: 26, color: "#0f172a", margin: 0, fontFamily: fonts.display }}>
                {u.name || user?.name}
              </h2>
              {u.status === "active" && <Tag bg="#f0fdf4" color="#166534" border="#bbf7d0">Active</Tag>}
            </div>
            <div style={{ fontSize: 15, color: "#475569", fontWeight: 500, marginBottom: 12 }}>
              Student • {className}{sectionName}
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8", display: "flex", gap: 16, flexWrap: "wrap", fontWeight: 500 }}>
              <span>🕒 Last Login: {u.last_login_at || "N/A"}</span>
              <span>📅 Member Since: {u.created_at_formatted || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3-Column Info Grid ── */}
      <div style={grid("repeat(auto-fit, minmax(300px, 1fr))", 24, 24)}>
        
        {/* Academic Info */}
        <div style={{ ...card, marginBottom: 0 }}>
          <SH>Academic Details</SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={grid("1fr 1fr", 16)}>
              <Col label="Admission No." value={s.admission_number || "N/A"} bold />
              <Col label="Roll No." value={s.roll_number || "N/A"} bold />
            </div>
            <Col label="Admission Date" value={s.admission_date_formatted || s.admission_date || "N/A"} />
            <Col label="Academic Year" value={s.academic_year?.name || "N/A"} />
            {s.previous_school && <Col label="Previous School" value={`${s.previous_school} (Grade ${s.previous_grade || "N/A"})`} />}
          </div>
        </div>

        {/* Personal Info */}
        <div style={{ ...card, marginBottom: 0 }}>
          <SH>Personal Details</SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={grid("1fr 1fr", 16)}>
              <Col label="Date of Birth" value={p.date_of_birth_formatted || p.date_of_birth || "N/A"} />
              <Col label="Age" value={p.age ? `${p.age} yrs` : "N/A"} />
            </div>
            <div style={grid("1fr 1fr", 16)}>
              <Col label="Gender" value={p.gender_text || p.gender || "N/A"} />
              <Col label="Blood Group" value={p.blood_group_text || p.blood_group || "N/A"} color="#dc2626" bold />
            </div>
            <Col label="Medical Conditions" value={p.medical_conditions || "None reported"} color={p.medical_conditions ? "#d97706" : "#64748b"} />
          </div>
        </div>

        {/* Contact Info */}
        <div style={{ ...card, marginBottom: 0 }}>
          <SH>Contact Details</SH>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Col label="Primary Phone" value={u.phone || "N/A"} bold />
            <Col label="Email Address" value={u.email || "N/A"} />
            <Col label="Residential Address" value={p.address || u.address || "N/A"} />
            {p.emergency_contact && (
              <div style={{ padding: "10px 14px", background: "#fef2f2", borderRadius: 6, border: "1px solid #fecaca", marginTop: 4 }}>
                <Col label={`Emergency (${p.emergency_contact_name || "Contact"})`} value={p.emergency_contact} color="#991b1b" bold />
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ── Parents/Guardians Card ── */}
      {parents.length > 0 && (
        <div style={card}>
          <SH>Parent / Guardian Details</SH>
          <div style={grid("repeat(auto-fit, minmax(300px, 1fr))", 24)}>
            {parents.map((parent, i) => (
              <div key={parent.id || i} style={{ background: "#f8fafc", padding: "20px", borderRadius: 8, border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#0f766e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, overflow: "hidden", flexShrink: 0 }}>
                    {parent.profile_photo && !parent.profile_photo.includes("default") ? (
                      <img src={parent.profile_photo} alt={parent.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      (parent.name || parent.full_name)?.charAt(0) || "P"
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>{parent.name || parent.full_name}</div>
                    <div style={{ fontSize: 12, color: "#64748b", textTransform: "capitalize", marginTop: 2 }}>
                      {parent.relationship || "Guardian"} {parent.is_primary_contact === 1 ? <span style={{ color: "#2563eb", fontWeight: 600 }}>• Primary Contact</span> : ""}
                    </div>
                  </div>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={grid("1fr 1fr", 16)}>
                    <Col label="Phone Number" value={parent.phone || "N/A"} bold />
                    {parent.occupation && <Col label="Occupation" value={parent.occupation} />}
                  </div>
                  <Col label="Email Address" value={parent.email || "N/A"} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}