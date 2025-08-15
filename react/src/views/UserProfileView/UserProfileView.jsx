import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../../services/AuthService";
import { UserContext } from "../../context/UserContext";

export default function UserProfileView() {
  const navigate = useNavigate();
  const { user: authUser } = useContext(UserContext); // expects at least { id }

  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    if (!authUser?.id) {
      navigate("/login");
      return;
    }

    setLoading(true);
    AuthService.getUserProfile(authUser.id)
      .then((res) => {
        const d = res?.data || {};
        setProfile({
          username: d.username || "",
          firstName: d.firstName || "",
          lastName: d.lastName || "",
          email: d.email || "",
        });
      })
      .catch((err) => {
        alert(err.response?.data?.message || "Failed to load your profile.");
        if (err.response?.status === 401) navigate("/login");
      })
      .finally(() => setLoading(false));
  }, [authUser?.id, navigate]);

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave(e) {
    e.preventDefault();
    try {
      await AuthService.updateUserProfile(authUser.id, {
        username: profile.username.trim(),
        firstName: profile.firstName.trim(),
        lastName: profile.lastName.trim(),
        email: profile.email.trim(),
      });
      setIsEditing(false);
      alert("Profile updated!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile.");
      if (err.response?.status === 401) navigate("/login");
    }
  }

  async function handleDelete() {
    if (!window.confirm("This will permanently delete your account. Continue?")) return;
    try {
      await AuthService.deleteUser(authUser.id);
      alert("Account deleted.");
      // If you store tokens locally, clear them here:
      // localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete account.");
      if (err.response?.status === 401) navigate("/login");
    }
  }

  if (loading) return <p>Loading…</p>;

  return (
    <div id="view-profile">
      <h2>Your Profile</h2>

      {!isEditing ? (
        <>
          <p><strong>Username:</strong> {profile.username}</p>
          <p><strong>First Name:</strong> {profile.firstName}</p>
          <p><strong>Last Name:</strong> {profile.lastName}</p>
          <p><strong>Email:</strong> {profile.email}</p>

          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={handleDelete}>Delete Account</button>
          </div>
        </>
      ) : (
        <form onSubmit={handleSave}>
          <div className="form-control">
            <label>Username</label>
            <input
              name="username"
              value={profile.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-control">
            <label>First Name</label>
            <input
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-control">
            <label>Last Name</label>
            <input
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-control">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}


// import { useState } from 'react';



// export default function UserProfileView() {

//   const [user, setUser] = useState({ name: 'John', email: 'john@test.com' });
//   const [formData, setFormData] = useState({ ...user });
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setUser({ ...formData });
//   };

//   return(
//     <form onSubmit={handleSubmit}>
//       <input
//         name="name"
//         value={formData.name}
//         onChange={(e) => setFormData({...formData, name: e.target.value})}
//       />
//       <input
//         name="email"
//         value={formData.email}
//         onChange={(e) => setFormData({...formData, email: e.target.value})}
//       />
//       <button type="submit">Update User</button>
//     </form>
//   );

























//   const { user } = useContext(UserContext);

//   useEffect(() => 
//   AuthService.getUser().then(

//   )

// )


//   return (
//     <div>
//       <h1>User Profile</h1>
//       <br />
//       <p>Hello, {user.username}!</p>
//     </div>
//   );
// }