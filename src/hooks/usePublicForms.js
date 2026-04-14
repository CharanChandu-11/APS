import { useState } from "react";

const API_BASE = "https://school.kgit.in/api/v1/public";

export function usePublicForms() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" }); // type: 'success' or 'error'

  const clearStatus = () => setStatus({ type: "", message: "" });

  // For the Contact Us Page
  const submitContact = async (formData) => {
    setLoading(true);
    clearStatus();
    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setStatus({ type: "success", message: "Message sent successfully! We will get back to you soon." });
        return true;
      } else {
        setStatus({ type: "error", message: data.message || "Failed to send message." });
        return false;
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Please try again later." });
      return false;
    } finally {
      setLoading(false);
    }
  };

  // For the Admissions Inquiry Page
  const submitAdmissionInquiry = async (formData) => {
    setLoading(true);
    clearStatus();
    try {
      const response = await fetch(`${API_BASE}/admission-inquiry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setStatus({ type: "success", message: "Inquiry submitted successfully! Our admissions team will contact you." });
        return true;
      } else {
        setStatus({ type: "error", message: data.message || "Failed to submit inquiry. Please check your inputs." });
        return false;
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Please try again later." });
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { submitContact, submitAdmissionInquiry, loading, status, clearStatus };
}