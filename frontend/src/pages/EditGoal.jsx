import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditGoal() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Academic",
        deadline: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchGoal();
    }, [id]);

    // FETCH EXISTING GOAL
    const fetchGoal = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://127.0.0.1:5000/api/goals/my-goals",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const goal = response.data.find(
                item => item._id === id
            );

            if (!goal) {
                setError("Goal not found.");
                return;
            }

            setFormData({
                title: goal.title,
                description: goal.description || "",
                category: goal.category,
                deadline: new Date(goal.deadline)
                    .toISOString()
                    .split("T")[0]
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load goal."
            );
        } finally {
            setLoading(false);
        }
    };

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE GOAL
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title.trim() || !formData.deadline) {
            setError("Title and deadline are required.");
            return;
        }

        try {
            setSaving(true);

            const token = localStorage.getItem("token");

            await axios.put(
                `http://127.0.0.1:5000/api/goals/update/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Goal updated successfully!");

            navigate("/my-goals");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update goal."
            );
        } finally {
            setSaving(false);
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

                    <Link to="/my-goals" className="nav-item active">
                        📋 My Goals
                    </Link>

                    <Link to="/add-goal" className="nav-item">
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
                        <h1>Edit Goal</h1>
                        <p>Update your goal details.</p>
                    </div>
                </header>

                <div className="card add-goal-card">

                    <div className="add-goal-heading">
                        <h2>✏️ Edit Goal Details</h2>
                        <p>Make changes to your existing goal.</p>
                    </div>

                    {loading ? (

                        <p>Loading goal details...</p>

                    ) : error && !formData.title ? (

                        <div className="error-message">
                            {error}
                        </div>

                    ) : (

                        <>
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
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Description</label>

                                    <textarea
                                        name="description"
                                        rows="4"
                                        value={formData.description}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Category</label>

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
                                        required
                                    />
                                </div>

                                <div className="goal-form-actions">

                                    <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={() => navigate("/my-goals")}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="primary-btn"
                                        disabled={saving}
                                    >
                                        {saving ? "Updating..." : "Save Changes"}
                                    </button>

                                </div>

                            </form>
                        </>
                    )}

                </div>

            </main>

        </div>
    );
}

export default EditGoal;