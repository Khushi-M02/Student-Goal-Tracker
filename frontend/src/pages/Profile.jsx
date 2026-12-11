import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        age: "",
        phone: "",
        course: "",
        college: ""
    });

    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    // FETCH PROFILE
    const fetchProfile = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProfile({
                name: response.data.name || "",
                email: response.data.email || "",
                age: response.data.age || "",
                phone: response.data.phone || "",
                course: response.data.course || "",
                college: response.data.college || ""
            });

        } catch (err) {
            console.error("Profile loading error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            } else {
                setError("Unable to load profile.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE PROFILE
    const handleUpdate = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const response = await axios.put(
                "http://127.0.0.1:5000/api/profile/update",
                profile,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const updatedProfile = response.data.user;

            setProfile({
                name: updatedProfile.name || "",
                email: updatedProfile.email || "",
                age: updatedProfile.age || "",
                phone: updatedProfile.phone || "",
                course: updatedProfile.course || "",
                college: updatedProfile.college || ""
            });

            // Update name stored in localStorage
            const savedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            savedUser.name = updatedProfile.name;
            localStorage.setItem("user", JSON.stringify(savedUser));

            setEditing(false);
            setMessage("Profile updated successfully!");

        } catch (err) {
            console.error("Profile update error:", err);

            setError(
                err.response?.data?.message || "Unable to update profile."
            );
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (loading) {
        return <div className="card">Loading profile...</div>;
    }

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}

            <aside className="sidebar">

                <div className="sidebar-logo">
                    🎯 <span>GoalTracker</span>
                </div>

                <nav className="sidebar-nav">

                    <Link to="/dashboard" className="nav-item">
                        🏠 Dashboard
                    </Link>

                    <Link to="/my-goals" className="nav-item">
                        📋 My Goals
                    </Link>

                    <Link to="/add-goal" className="nav-item">
                        ➕ Add Goal
                    </Link>

                    <Link to="/profile" className="nav-item active">
                        👤 My Profile
                    </Link>

                </nav>

                <button className="logout-button" onClick={handleLogout}>
                    ↪ Logout
                </button>

            </aside>

            {/* MAIN CONTENT */}

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Student Profile</h1>
                        <p>Manage your personal and academic information.</p>
                    </div>

                    <div className="profile-badge">
                        👤 {profile.name || "Student"}
                    </div>
                </header>

                <section className="card profile-page-card">

                    <div className="profile-heading">
                        <div className="profile-avatar">
                            {profile.name
                                ? profile.name.charAt(0).toUpperCase()
                                : "S"}
                        </div>

                        <div>
                            <h2>{profile.name || "Student"}</h2>
                            <p>{profile.email}</p>
                        </div>
                    </div>

                    {message && (
                        <div className="success-message">{message}</div>
                    )}

                    {error && (
                        <div className="error-message">{error}</div>
                    )}

                    <div className="section-heading">
                        <h3>Personal Information</h3>

                        {!editing && (
                            <button
                                className="primary-btn"
                                onClick={() => {
                                    setMessage("");
                                    setError("");
                                    setEditing(true);
                                }}
                            >
                                ✏️ Edit Profile
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleUpdate}>

                        <div className="profile-form-grid">

                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleChange}
                                    disabled={!editing}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    disabled
                                />
                            </div>

                            <div className="form-group">
                                <label>Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    value={profile.age}
                                    onChange={handleChange}
                                    disabled={!editing}
                                    min="1"
                                    max="120"
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={profile.phone}
                                    onChange={handleChange}
                                    disabled={!editing}
                                />
                            </div>

                            <div className="form-group">
                                <label>Course</label>
                                <input
                                    type="text"
                                    name="course"
                                    value={profile.course}
                                    onChange={handleChange}
                                    disabled={!editing}
                                    placeholder="Example: B.E Computer Science"
                                />
                            </div>

                            <div className="form-group">
                                <label>College</label>
                                <input
                                    type="text"
                                    name="college"
                                    value={profile.college}
                                    onChange={handleChange}
                                    disabled={!editing}
                                    placeholder="Enter your college name"
                                />
                            </div>

                        </div>

                        {editing && (
                            <div className="profile-actions">

                                <button
                                    type="submit"
                                    className="primary-btn"
                                >
                                    Save Changes
                                </button>

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => {
                                        setEditing(false);
                                        setMessage("");
                                        setError("");
                                        fetchProfile();
                                    }}
                                >
                                    Cancel
                                </button>

                            </div>
                        )}

                    </form>

                </section>

            </main>

        </div>
    );
}

export default Profile;
