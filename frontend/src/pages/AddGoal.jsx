import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function AddGoal() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Academic",
        deadline: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title.trim() || !formData.deadline) {
            setError("Please enter a goal title and deadline.");
            return;
        }

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            await axios.post(
                "http://127.0.0.1:5000/api/goals/add",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Goal added successfully!");

            navigate("/my-goals");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add goal. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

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

                    <Link to="/add-goal" className="nav-item active">
                        ➕ Add Goal
                    </Link>

                </nav>

                <button
                    className="logout-button"
                    onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        navigate("/login");
                    }}
                >
                    ↪ Logout
                </button>

            </aside>

            {/* MAIN CONTENT */}

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Add New Goal</h1>
                        <p>Create a goal and start tracking your progress.</p>
                    </div>
                </header>

                <div className="card add-goal-card">

                    <div className="add-goal-heading">
                        <h2>🎯 Goal Details</h2>
                        <p>Fill in the information below to create your goal.</p>
                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Goal Title *</label>

                            <input
                                type="text"
                                name="title"
                                placeholder="Example: Learn React"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>

                            <textarea
                                name="description"
                                placeholder="Describe what you want to achieve..."
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                            />
                        </div>

                        <div className="form-group">
                            <label>Goal Category *</label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option value="Academic">Academic</option>
                                <option value="Personal">Personal</option>
                                <option value="Career">Career</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Deadline *</label>

                            <input
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                min={new Date().toLocaleDateString("en-CA")}
                                required
                            />
                        </div>

                        <div className="goal-form-actions">

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => navigate("/dashboard")}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="primary-btn"
                                disabled={loading}
                            >
                                {loading ? "Saving..." : "+ Create Goal"}
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>
    );
}

export default AddGoal;