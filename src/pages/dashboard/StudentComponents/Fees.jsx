import { CreditCard, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { grid, card, Stat, SH, Tag } from "../StudentDashboard";

export default function Fees({ fees }) {
  const summary = fees?.summary || {};
  
  // Safely extract the three arrays from the API
  const allFees = fees?.fees || [];
  const upcoming = fees?.upcoming_due || [];
  const overdue = fees?.overdue || [];
  
  const hasNoRecords = allFees.length === 0 && upcoming.length === 0 && overdue.length === 0;

  // A reusable helper function to render individual fee rows cleanly
  const renderInvoiceRow = (inv, i) => {
    const status = inv.status?.toLowerCase() || "pending";
    const isPaid = status === "paid" || status === "completed";
    const isOverdue = status === "overdue";

    // Set dynamic colors based on status
    let tagBg = "#fffbeb";
    let tagColor = "#92400e";
    if (isPaid) { tagBg = "#f0fdf4"; tagColor = "#166534"; }
    if (isOverdue) { tagBg = "#fef2f2"; tagColor = "#991b1b"; }

    return (
      <div key={inv.id || i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid #f1f5f9", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>{inv.title || inv.fee_type || "Fee Payment"}</div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
            Invoice: {inv.invoice_id || inv.id || "N/A"} • Due: {inv.due_date || inv.date || "N/A"}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>₹{inv.amount || 0}</div>
          <Tag bg={tagBg} color={tagColor}>
            {inv.status || "Pending"}
          </Tag>
          {!isPaid && (
            <button style={{ background: "#1e3a8a", color: "#fff", border: "none", padding: "6px 16px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Pay Now
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* ── Top Statistics Row ── */}
      <div style={grid("repeat(auto-fit,minmax(200px,1fr))", 16, 24)}>
        <Stat icon={CreditCard} label="Total Due" value={`₹${summary.total_due || 0}`} color="#991b1b" />
        <Stat icon={CheckCircle} label="Total Paid" value={`₹${summary.total_paid || 0}`} color="#166534" />
        <Stat icon={Clock} label="Paid Percentage" value={`${summary.paid_percentage || 0}%`} color="#1e3a8a" />
      </div>

      {hasNoRecords ? (
        <div style={card}>
          <SH>Fee History</SH>
          <div style={{ color: "#94a3b8", textAlign: "center", padding: "30px 20px" }}>
             <CheckCircle size={32} color="#cbd5e1" style={{ margin: "0 auto 12px" }} />
             No fee records found. You are all caught up!
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          
          {/* ── Overdue Fees (Highlighted in Red) ── */}
          {overdue.length > 0 && (
            <div style={{ ...card, border: "1px solid #fecaca", background: "#fef2f2", marginBottom: 0 }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "#991b1b", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <AlertCircle size={22} /> Overdue Fees
              </h3>
              {overdue.map(renderInvoiceRow)}
            </div>
          )}

          {/* ── Upcoming Fees ── */}
          {upcoming.length > 0 && (
            <div style={{ ...card, marginBottom: 0 }}>
              <SH>Upcoming Dues</SH>
              {upcoming.map(renderInvoiceRow)}
            </div>
          )}

          {/* ── All Fee History ── */}
          {allFees.length > 0 && (
            <div style={{ ...card, marginBottom: 0 }}>
              <SH>Fee History</SH>
              {allFees.map(renderInvoiceRow)}
            </div>
          )}
          
        </div>
      )}
    </>
  );
}