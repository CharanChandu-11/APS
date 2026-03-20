import { useState } from "react";
import PageHero from "../components/ui/PageHero";
import { Section, Container, Card } from "../components/ui";
import { useInView } from "../hooks/useInView";

const STEPS = [
  { step: "01", title: "Pick Up Form",       desc: "Collect the admission form from the school office or download it from this page." },
  { step: "02", title: "Fill & Attach Docs", desc: "Complete the form and attach required documents: birth certificate, previous marksheets, passport photos." },
  { step: "03", title: "Submit Form",        desc: "Submit the completed form with a registration fee of ₹500 at the school office." },
  { step: "04", title: "Entrance Assessment",desc: "Attend the admission test (Class II onwards). Nursery/I admissions are based on interaction." },
  { step: "05", title: "Result & Admission", desc: "Results announced within 7 working days. Confirm admission by paying the fees within the deadline." },
];

const DOCS = [
  "Birth Certificate (Original + Photocopy)",
  "Previous Class Marksheet / Report Card",
  "Transfer Certificate (if applicable)",
  "4 Passport-size Photographs",
  "Aadhar Card of Student & Parent",
  "Residence Proof (any govt. document)",
  "Caste Certificate (if applicable)",
];

const FEES = [
  { category: "Registration Fee (Non-refundable)", amount: "₹500" },
  { category: "Admission Fee (One-time)",          amount: "₹5,000" },
  { category: "Tuition Fee (Per Month)",           amount: "₹2,800 – ₹4,200" },
  { category: "Annual Charges",                    amount: "₹3,500" },
  { category: "Exam Fee (Per Year)",               amount: "₹1,200" },
];

export default function AdmissionsPage() {
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();
  const [form, setForm] = useState({ name: "", dob: "", cls: "", parent: "", phone: "", email: "" });

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => { e.preventDefault(); alert("Enquiry submitted! We will contact you shortly."); };

  return (
    <main style={{ background: "#f8faff" }}>
      <PageHero
        title="Admissions 2026–27"
        subtitle="Begin your child's journey of excellence. Admissions are now open for all classes."
        breadcrumb={[{ label: "Admissions" }]}
      />

      {/* ── Steps ── */}
      <Section style={{ background: "#fff" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={tagPill}>Process</div>
            <h2 style={h2}>How to Apply</h2>
          </div>
          <div ref={ref1} style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 800, margin: "0 auto" }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{
                display: "flex", gap: 20, alignItems: "flex-start",
                background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14,
                padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                opacity: inView1 ? 1 : 0, transform: inView1 ? "translateX(0)" : "translateX(-24px)",
                transition: `all 0.55s ease ${i * 0.09}s`,
              }}>
                <div style={{ minWidth: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#0a1628,#1e3260)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 15, color: "#c9a84c", flexShrink: 0 }}>
                  {s.step}
                </div>
                <div>
                  <h4 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, color: "#0a1628", marginBottom: 5 }}>{s.title}</h4>
                  <p style={{ color: "#64748b", fontSize: 14, fontFamily: "var(--font-body)", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Docs + Fees + Form ── */}
      <Section style={{ background: "#f8faff" }}>
        <Container>
          <div ref={ref2} className="adm-grid">
            {/* Docs */}
            <div style={fadeUp(inView2, 0)}>
              <div style={tagPill}>Checklist</div>
              <h3 style={h3}>Required Documents</h3>
              {DOCS.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, background: "#fff", borderRadius: 10, padding: "11px 16px", border: "1px solid #e2e8f0", fontSize: 14, fontFamily: "var(--font-body)", color: "#334155" }}>
                  <span style={{ color: "#c9a84c", fontWeight: 700, fontSize: 16 }}>✓</span> {d}
                </div>
              ))}
            </div>

            {/* Fees */}
            <div style={fadeUp(inView2, 0.1)}>
              <div style={tagPill}>Fee Structure</div>
              <h3 style={h3}>Fee Details</h3>
              <div style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: "1px solid #e2e8f0" }}>
                {FEES.map(({ category, amount }, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "14px 20px", borderBottom: i < FEES.length - 1 ? "1px solid #f1f5f9" : "none", fontFamily: "var(--font-body)", fontSize: 14 }}>
                    <span style={{ color: "#475569" }}>{category}</span>
                    <span style={{ color: "#0a1628", fontWeight: 700 }}>{amount}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 12, color: "#94a3b8", fontFamily: "var(--font-body)", marginTop: 10, lineHeight: 1.6 }}>
                * Fees subject to annual revision. Contact the office for exact fee breakdown by class.
              </p>
            </div>

            {/* Enquiry form */}
            <div style={fadeUp(inView2, 0.2)}>
              <div style={tagPill}>Enquiry</div>
              <h3 style={h3}>Send an Enquiry</h3>
              <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid #e2e8f0" }}>
                {[
                  { name: "name",   placeholder: "Student's Full Name", type: "text" },
                  { name: "dob",    placeholder: "Date of Birth",        type: "date" },
                  { name: "cls",    placeholder: "Applying for Class",   type: "text" },
                  { name: "parent", placeholder: "Parent / Guardian Name", type: "text" },
                  { name: "phone",  placeholder: "Phone Number",         type: "tel" },
                  { name: "email",  placeholder: "Email Address",        type: "email" },
                ].map(({ name, placeholder, type }) => (
                  <input key={name} name={name} type={type} placeholder={placeholder}
                    value={form[name]} onChange={handleChange}
                    style={{ ...inputStyle, marginBottom: 12 }}
                  />
                ))}
                <button onClick={handleSubmit} style={submitBtn}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#1e3260")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#0a1628")}
                >
                  Submit Enquiry →
                </button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <style>{`.adm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;} @media(max-width:960px){.adm-grid{grid-template-columns:1fr!important}}`}</style>
    </main>
  );
}

const tagPill = { display: "inline-block", background: "rgba(10,22,60,0.07)", color: "#0a1628", borderRadius: 9999, padding: "5px 16px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16, fontFamily: "var(--font-body)", fontWeight: 600 };
const h2 = { fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", fontWeight: 800, color: "#0a1628", lineHeight: 1.2, marginBottom: 12 };
const h3 = { fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#0a1628", marginBottom: 18 };
const fadeUp = (inView, delay) => ({ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: `all 0.65s ease ${delay}s` });
const inputStyle = { display: "block", width: "100%", padding: "11px 15px", borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 14, fontFamily: "var(--font-body)", outline: "none", background: "#fafafa", boxSizing: "border-box" };
const submitBtn = { width: "100%", background: "#0a1628", color: "#fff", border: "none", borderRadius: 10, padding: "13px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", transition: "background 0.2s", marginTop: 4 };
