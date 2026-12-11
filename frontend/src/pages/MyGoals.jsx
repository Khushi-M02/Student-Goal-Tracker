import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function MyGoals() {
    const navigate = useNavigate();

    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const fetchGoals = async () => {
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

            setGoals(response.data);

        } catch (err) {
            setError("Unable to load goals.");

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoals();
    }, []);

    // DELETE GOAL
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this goal?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `http://127.0.0.1:5000/api/goals/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setGoals((previousGoals) =>
                previousGoals.filter((goal) => goal._id !== id)
            );

        } catch (err) {
            alert(err.response?.data?.message || "Unable to delete goal.");
        }
    };

    // UPDATE PROGRESS
    const handleProgress = async (id, progress) => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.put(
                `http://127.0.0.1:5000/api/goals/update/${id}`,
                { progress: Number(progress) },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setGoals((previousGoals) =>
                previousGoals.map((goal) =>
                    goal._id === id ? response.data.goal : goal
                )
            );

        } catch (err) {
            alert(err.response?.data?.message || "Unable to update progress.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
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

                <button className="logout-button" onClick={handleLogout}>
                    ↪ Logout
                </button>

            </aside>

            {/* MAIN CONTENT */}

            <main className="dashboard-main">

                <header className="dashboard-header">

                    <div>
                        <h1>My Goals</h1>
                        <p>Manage your goals and track your achievements.</p>
                    </div>

                    <div className="profile-badge">
                        👤 {user.name || "Student"}
                    </div>

                </header>

                <div className="goals-page-heading">

                    <div>
                        <h2>Your Goals</h2>
                        <p>You have {goals.length} goals in total.</p>
                    </div>

                    <Link to="/add-goal" className="primary-btn">
                        + Add New Goal
                    </Link>

                </div>

                {loading ? (

                    <div className="card">Loading your goals...</div>

                ) : error ? (

                    <div className="error-message">{error}</div>

                ) : goals.length === 0 ? (

                    <div className="card empty-state">
                        <div className="empty-icon">🎯</div>
                        <h2>No goals added yet!</h2>
                        <p>Create your first goal and start tracking your progress.</p>

                        <Link to="/add-goal" className="primary-btn">
                            Create Your First Goal
                        </Link>
                    </div>

                ) : (

                    <div className="goal-cards-grid">

                        {goals.map((goal) => (

                            <div className="card goal-card" key={goal._id}>

                                <div className="goal-card-header">

                                    <span className="category-badge">
                                        {goal.category}
                                    </span>

                                    <span className={`status-badge ${
                                        goal.status.toLowerCase().replace(" ", "-")
                                    }`}>
                                        {goal.status}
                                    </span>

                                </div>

                                <h3>{goal.title}</h3>

                                <p className="goal-description">
                                    {goal.description || "No description provided."}
                                </p>

                                <div className="goal-deadline">
                                    📅 Deadline: {
                                        new Date(goal.deadline).toLocaleDateString()
                                    }
                                </div>

                                <div className="goal-progress-section">

                                    <div className="section-heading">
                                        <span>Progress</span>
                                        <strong>{goal.progress}%</strong>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${goal.progress}%`
                                            }}
                                        ></div>
                                    </div>

                                    <label className="progress-label">
                                        Update Progress
                                    </label>

                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="5"
                                        value={goal.progress}
                                        onChange={(e) =>
                                            handleProgress(goal._id, e.target.value)
                                        }
                                        className="progress-slider"
                                    />

                                </div>

                                <div className="goal-card-actions">

                                    <button
                                        className="edit-btn"
                                        onClick={() =>
                                            navigate(`/edit-goal/${goal._id}`)
                                        }
                                    >
                                        ✏️ Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(goal._id)}
                                    >
                                        🗑 Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </main>

        </div>
    );
}

export default MyGoals;