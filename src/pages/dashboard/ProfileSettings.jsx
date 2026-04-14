import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { useAuth } from "../../context/AuthContext";

export default function ProfileSettings() {
  const { user, setUser } = useAuth();
  const token = localStorage.getItem("aps_token");
  
  // States for Profile Update
  const [profileForm, setProfileForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    address: user.address || ""
  });
  const [profileStatus, setProfileStatus] = useState({ loading: false, msg: "", type: "" });

  // States for Password Change
  const [passForm, setPassForm] = useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: ""
  });
  const [passStatus, setPassStatus] = useState({ loading: false, msg: "", type: "" });

  // API 3: PUT /auth/update-profile
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileStatus({ loading: true, msg: "", type: "" });

    try {
      const response = await fetch("https://school.kgit.in/api/v1/auth/update-profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(profileForm)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProfileStatus({ loading: false, msg: "Profile updated successfully!", type: "success" });
        // Update global context so the Navbar name/avatar changes instantly
        setUser({ ...user, ...profileForm });
      } else {
        setProfileStatus({ loading: false, msg: data.message || "Failed to update profile.", type: "error" });
      }
    } catch (err) {
      setProfileStatus({ loading: false, msg: "Network error.", type: "error" });
    }
  };

  // API 4: POST /auth/change-password
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passForm.new_password !== passForm.new_password_confirmation) {
      return setPassStatus({ loading: false, msg: "New passwords do not match.", type: "error" });
    }
    
    setPassStatus({ loading: true, msg: "", type: "" });

    try {
      const response = await fetch("https://school.kgit.in/api/v1/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(passForm)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setPassStatus({ loading: false, msg: "Password changed successfully!", type: "success" });
        setPassForm({ current_password: "", new_password: "", new_password_confirmation: "" });
      } else {
        setPassStatus({ loading: false, msg: data.message || "Failed to change password.", type: "error" });
      }
    } catch (err) {
      setPassStatus({ loading: false, msg: "Network error.", type: "error" });
    }
  };

  // Basic styling mapping to your global CSS
  const cardStyle = { background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0", marginBottom: "24px" };
  const inputStyle = { display: "block", width: "100%", padding: "10px", margin: "8px 0 16px", borderRadius: "6px", border: "1px solid #cbd5e1", fontFamily: "var(--font-body)" };
  const btnStyle = { background: "#0a1628", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" };

  return (
    <DashboardLayout title="My Profile" navItems={[]}> {/* navItems can be passed based on role if needed */}
      <div style={{ maxWidth: "600px" }}>
        
        {/* Update Profile Form */}
        <div style={cardStyle}>
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "16px" }}>Update Profile</h3>
          <form onSubmit={handleProfileUpdate}>
            <label>Full Name</label>
            <input style={inputStyle} type="text" value={profileForm.name} onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} required />
            
            <label>Phone Number</label>
            <input style={inputStyle} type="text" value={profileForm.phone} onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})} />
            
            <label>Address</label>
            <input style={inputStyle} type="text" value={profileForm.address} onChange={(e) => setProfileForm({...profileForm, address: e.target.value})} />
            
            <button style={btnStyle} type="submit" disabled={profileStatus.loading}>
              {profileStatus.loading ? "Updating..." : "Save Profile"}
            </button>
            {profileStatus.msg && <p style={{ color: profileStatus.type === "error" ? "red" : "green", marginTop: "10px" }}>{profileStatus.msg}</p>}
          </form>
        </div>

        {/* Change Password Form */}
        <div style={cardStyle}>
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "16px" }}>Change Password</h3>
          <form onSubmit={handlePasswordChange}>
            <label>Current Password</label>
            <input style={inputStyle} type="password" value={passForm.current_password} onChange={(e) => setPassForm({...passForm, current_password: e.target.value})} required />
            
            <label>New Password</label>
            <input style={inputStyle} type="password" value={passForm.new_password} onChange={(e) => setPassForm({...passForm, new_password: e.target.value})} required />
            
            <label>Confirm New Password</label>
            <input style={inputStyle} type="password" value={passForm.new_password_confirmation} onChange={(e) => setPassForm({...passForm, new_password_confirmation: e.target.value})} required />
            
            <button style={btnStyle} type="submit" disabled={passStatus.loading}>
              {passStatus.loading ? "Changing..." : "Update Password"}
            </button>
            {passStatus.msg && <p style={{ color: passStatus.type === "error" ? "red" : "green", marginTop: "10px" }}>{passStatus.msg}</p>}
          </form>
        </div>

      </div>
    </DashboardLayout>
  );
}