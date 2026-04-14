import { BookOpen, Clock, CheckCircle, BookMarked } from "lucide-react";
import { card, grid, SH, Stat } from "../StudentDashboard";

export default function Library({ library }) {
  // Safely extract stats and the issued_books array based on the new Laravel schema
  const stats = library?.stats || {};
  const books = library?.issued_books || [];

  return (
    <>
      {/* ── Top Statistics Row ── */}
      <div style={grid("repeat(auto-fit,minmax(200px,1fr))", 16, 24)}>
        {/* Using ?? instead of || ensures that if the API sends a literal 0, it renders the number 0 perfectly */}
        <Stat icon={BookOpen} label="Currently Issued" value={stats.total_issued ?? 0} color="#1e3a8a" />
        <Stat icon={Clock} label="Overdue" value={stats.overdue ?? 0} color={stats.overdue > 0 ? "#991b1b" : "#64748b"} />
        <Stat icon={CheckCircle} label="Returned" value={stats.returned ?? 0} color="#166534" />
        <Stat icon={BookMarked} label="Total Books Read" value={stats.total_books_read ?? 0} color="#0f766e" />
      </div>

      {/* ── Issued Books List ── */}
      <div style={card}>
        <SH>Issued Books</SH>
        {books.length > 0 ? books.map((book, i) => {
          // Check if overdue to make the text and status red
          const isOverdue = book.status === "Overdue" || book.status?.toLowerCase().includes("overdue");
          
          return (
            <div key={book.id || i} style={{ padding: "16px 0", borderBottom: "1px solid #f1f5f9", display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>{book.title}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>
                  Author: {book.author || "Unknown"} • ID: {book.book_id || book.id || "N/A"}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: isOverdue ? "#991b1b" : "#0f766e" }}>
                  {book.status || "Issued"}
                </div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                  Due: {book.due_date || book.due || "N/A"}
                </div>
              </div>
            </div>
          );
        }) : (
          <div style={{ color: "#94a3b8", textAlign: "center", padding: "30px 20px" }}>
            <BookOpen size={32} color="#cbd5e1" style={{ margin: "0 auto 12px" }} />
            No books currently issued.
          </div>
        )}
      </div>
    </>
  );
}