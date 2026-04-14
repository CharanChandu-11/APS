import { useState, useEffect, useRef } from "react";
import { Bell, Check, CheckCircle2 } from "lucide-react";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef(null);

  const token = localStorage.getItem("aps_token");
  const API_BASE = "https://school.kgit.in/api/v1";

  // API 1: GET /notifications
  const fetchNotifications = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${API_BASE}/notifications`, {
        headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        // Assuming your backend returns an array of notification objects
        setNotifications(data.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on mount
  useEffect(() => {
    fetchNotifications();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // API 2: PUT /notifications/{id}/read
  const markAsRead = async (id) => {
    // Optimistic UI update (feels faster to the user)
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    
    try {
      await fetch(`${API_BASE}/notifications/${id}/read`, {
        method: "PUT",
        headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
      });
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  // API 3: PUT /notifications/read-all
  const markAllAsRead = async () => {
    // Optimistic UI update
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    
    try {
      await fetch(`${API_BASE}/notifications/read-all`, {
        method: "PUT",
        headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
      });
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div ref={dropdownRef} style={{ position: "relative" }}>
      {/* Bell Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          background: "rgba(10,22,40,0.05)", 
          border: "none", 
          borderRadius: "50%", 
          width: 38, 
          height: 38, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          cursor: "pointer",
          position: "relative",
          transition: "background 0.2s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = "rgba(10,22,40,0.1)"}
        onMouseLeave={(e) => e.currentTarget.style.background = "rgba(10,22,40,0.05)"}
      >
        <Bell size={20} color="#0a1628" />
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span style={{ 
            position: "absolute", 
            top: -2, 
            right: -2, 
            background: "#dc2626", 
            color: "#fff", 
            fontSize: 10, 
            fontWeight: "bold", 
            width: 18, 
            height: 18, 
            borderRadius: "50%", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            border: "2px solid #fff"
          }}>
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div style={{ 
          position: "absolute", 
          top: "calc(100% + 10px)", 
          right: 0, 
          width: 320, 
          background: "#fff", 
          borderRadius: 12, 
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)", 
          border: "1px solid #e2e8f0",
          zIndex: 1000,
          overflow: "hidden"
        }}>
          {/* Header */}
          <div style={{ padding: "14px 18px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8faff" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#0a1628", fontFamily: "var(--font-body)" }}>Notifications</span>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} style={{ background: "none", border: "none", color: "#2563eb", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <Check size={14} /> Mark all read
              </button>
            )}
          </div>

          {/* Notification List */}
          <div style={{ maxHeight: 360, overflowY: "auto" }}>
            {loading ? (
              <div style={{ padding: 30, textAlign: "center", color: "#94a3b8", fontSize: 13 }}>Loading...</div>
            ) : notifications.length === 0 ? (
              <div style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontSize: 13 }}>
                <Bell size={32} color="#cbd5e1" style={{ margin: "0 auto 10px" }} />
                No notifications yet
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id}
                  onClick={() => !notif.is_read && markAsRead(notif.id)}
                  style={{ 
                    padding: "14px 18px", 
                    borderBottom: "1px solid #f1f5f9", 
                    background: notif.is_read ? "#fff" : "#eff6ff",
                    cursor: notif.is_read ? "default" : "pointer",
                    transition: "background 0.2s",
                    display: "flex",
                    gap: 12
                  }}
                  onMouseEnter={(e) => { if(!notif.is_read) e.currentTarget.style.background = "#e0f2fe" }}
                  onMouseLeave={(e) => { if(!notif.is_read) e.currentTarget.style.background = "#eff6ff" }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: notif.is_read ? 500 : 700, color: "#0f172a", marginBottom: 4, fontFamily: "var(--font-body)" }}>
                      {notif.title || notif.message}
                    </div>
                    {/* If backend sends a created_at string, you can format it here */}
                    <div style={{ fontSize: 11, color: "#64748b", fontFamily: "var(--font-body)" }}>
                      {notif.created_at || "Recently"}
                    </div>
                  </div>
                  {!notif.is_read && (
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2563eb", marginTop: 4, flexShrink: 0 }} />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}