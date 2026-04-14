import { useState } from "react";

const API_BASE = "https://school.kgit.in/api/v1";

export function useCommonApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ── Helper function to handle all authenticated requests ──
  const apiCall = async (endpoint, method = "GET", body = null) => {
    const token = localStorage.getItem("aps_token");
    if (!token) return { success: false, message: "No token found" };

    setLoading(true);
    setError(null);

    const headers = {
      "Accept": "application/json",
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    };

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null,
      });

      // Handle 500 errors gracefully
      if (!response.ok && response.status >= 500) {
        throw new Error("Server Error. The backend crashed on this request.");
      }

      const data = await response.json();
      return { success: response.ok, ...data };
    } catch (err) {
      console.error(`API Error on ${endpoint}:`, err);
      setError(err.message || "Network error");
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  // ════════════════════════════════════════════════════════
  // READY-TO-USE API METHODS
  // ════════════════════════════════════════════════════════

  return {
    loading,
    error,

    // ── Profile & Auth ──
    profile: {
      update: (data) => apiCall("/auth/update-profile", "PUT", data),
      changePassword: (data) => apiCall("/auth/change-password", "POST", data),
    },

    // ── Notifications ──
    notifications: {
      getAll: () => apiCall("/notifications", "GET"),
      markAsRead: (id) => apiCall(`/notifications/${id}/read`, "PUT"),
      markAllAsRead: () => apiCall("/notifications/read-all", "PUT"),
    },

    // ── Messages ──
    messages: {
      getInbox: () => apiCall("/messages", "GET"),
      getConversation: (userId) => apiCall(`/messages/conversation/${userId}`, "GET"),
      send: (receiverId, content) => apiCall("/messages", "POST", { receiver_id: receiverId, message: content }),
      getSingleMessage: (id) => apiCall(`/messages/${id}`, "GET"),
    },

    // ── Search ──
    search: {
      global: (query) => apiCall(`/search?q=${encodeURIComponent(query)}`, "GET"),
      students: (query) => apiCall(`/search/students?q=${encodeURIComponent(query)}`, "GET"),
      teachers: (query) => apiCall(`/search/teachers?q=${encodeURIComponent(query)}`, "GET"),
    },

    // ── Reports (Usually called when opening a specific report page) ──
    reports: {
      attendance: () => apiCall("/reports/attendance", "GET"),
      fees: () => apiCall("/reports/fees", "GET"),
      examResults: () => apiCall("/reports/exam-results", "GET"),
      studentPerformance: () => apiCall("/reports/student-performance", "GET"),
      teacherPerformance: () => apiCall("/reports/teacher-performance", "GET"),
      financial: () => apiCall("/reports/financial", "GET"),
      attendanceOverview: () => apiCall("/reports/attendance-overview", "GET"),
    }
  };
}