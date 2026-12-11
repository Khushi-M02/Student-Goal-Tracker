import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import DailyStreak from "../components/DailyStreak";
import DeadlineReminders from "../components/DeadlineReminders";
import ProgressCharts from "../components/ProgressCharts";
import DailyQuote from "../components/DailyQuote";

function Dashboard() {
    const navigate = useNavigate();

    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);

    // Notification states
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const token = localStorage.getItem("token");

    // Fetch Goals
    const fetchGoals = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/goals/my-goals",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setGoals(response.data);

        } catch (error) {
            console.error("Failed to fetch goals:", error);

            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }

        } finally {
            setLoading(false);
        }
    };

    // Fetch Notifications
    const fetchNotifications = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:5000/api/notifications",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNotifications(response.data.notifications || []);

        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        }
    };

    useEffect(() => {
        fetchGoals();
        fetchNotifications();

        // Refresh notifications every 30 seconds
        const interval = setInterval(() => {
            fetchNotifications();
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // Mark One Notification as Read
    const markAsRead = async (id) => {
        try {
            await axios.put(
                `http://127.0.0.1:5000/api/notifications/read/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNotifications(previous =>
                previous.map(notification =>
                    notification._id === id
                        ? { ...notification, isRead: true }
                        : notification
                )
            );

        } catch (error) {
            console.error("Failed to mark notification as read:", error);
        }
    };

    // Mark All Notifications as Read
    const markAllAsRead = async () => {
        try {
            await axios.put(
                "http://127.0.0.1:5000/api/notifications/read-all",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNotifications(previous =>
                previous.map(notification => ({
                    ...notification,
                    isRead: true
                }))
            );

        } catch (error) {
            console.error("Failed to mark all as read:", error);
        }
    };

    // Delete Notification
    const deleteNotification = async (id) => {
        try {
            await axios.delete(
                `http://127.0.0.1:5000/api/notifications/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNotifications(previous =>
                previous.filter(notification => notification._id !== id)
            );

        } catch (error) {
            console.error("Failed to delete notification:", error);
        }
    };

    const unreadCount = notifications.filter(
        notification => !notification.isRead
    ).length;

    const totalGoals = goals.length;

    const completedGoals = goals.filter(
        goal => goal.status === "Completed"
    ).length;

    const inProgressGoals = goals.filter(
        goal => goal.status === "In Progress"
    ).length;

    const pendingGoals = goals.filter(
        goal => goal.status === "Pending"
    ).length;

    const overallProgress = totalGoals > 0
        ? Math.round(
            goals.reduce((sum, goal) => sum + goal.progress, 0) /
            totalGoals
        )
        : 0;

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

                    <Link to="/dashboard" className="nav-item active">
                        🏠 Dashboard
                    </Link>

                    <Link to="/my-goals" className="nav-item">
                        📋 My Goals
                    </Link>

                    <Link to="/add-goal" className="nav-item">
                        ➕ Add Goal
                    </Link>

                    <Link to="/calendar" className="nav-item">
                        📅 Calendar
                    </Link>

                    <Link to="/achievements" className="nav-item">
                        🏆 Achievements
                    </Link>

                    <Link to="/profile" className="nav-item">
                        👤 My Profile
                    </Link>

                </nav>

                <button className="logout-button" onClick={handleLogout}>
                    ↪ Logout
                </button>

            </aside>

            {/* MAIN CONTENT */}

            <main className="dashboard-main">

                {/* DASHBOARD HEADER */}

                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard</h1>
                        <p>Track your goals and celebrate your progress.</p>
                    </div>

                    <div className="dashboard-header-actions">

                        {/* NOTIFICATION BELL */}

                        <div className="notification-wrapper">

                            <button
                                className="notification-bell"
                                onClick={() => setShowNotifications(!showNotifications)}
                                aria-label="Notifications"
                            >
                                🔔

                                {unreadCount > 0 && (
                                    <span className="notification-count">
                                        {unreadCount > 99 ? "99+" : unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* NOTIFICATION DROPDOWN */}

                            {showNotifications && (

                                <div className="notification-dropdown">

                                    <div className="notification-dropdown-header">

                                        <h3>Notifications</h3>

                                        {unreadCount > 0 && (
                                            <button
                                                onClick={markAllAsRead}
                                                className="mark-all-button"
                                            >
                                                Mark all read
                                            </button>
                                        )}

                                    </div>

                                    <div className="notification-list">

                                        {notifications.length === 0 ? (

                                            <div className="notification-empty">
                                                <span>🔔</span>
                                                <p>No notifications yet!</p>
                                            </div>

                                        ) : (

                                            notifications.map(notification => (

                                                <div
                                                    key={notification._id}
                                                    className={`notification-item ${
                                                        notification.isRead ? "read" : "unread"
                                                    }`}
                                                >

                                                    <div
                                                        className="notification-content"
                                                        onClick={() => {
                                                            if (!notification.isRead) {
                                                                markAsRead(notification._id);
                                                            }
                                                        }}
                                                    >

                                                        <h4>{notification.title}</h4>

                                                        <p>{notification.message}</p>

                                                        <small>
                                                            {new Date(
                                                                notification.createdAt
                                                            ).toLocaleString()}
                                                        </small>

                                                    </div>

                                                    <button
                                                        className="delete-notification"
                                                        onClick={() =>
                                                            deleteNotification(notification._id)
                                                        }
                                                        title="Delete notification"
                                                    >
                                                        ✕
                                                    </button>

                                                </div>

                                            ))

                                        )}

                                    </div>

                                </div>

                            )}

                        </div>

                        <div className="profile-badge">
                            👤 {user.name || "Student"}
                        </div>

                    </div>

                </header>

                {/* WELCOME SECTION */}

                <section className="welcome-section">

                    <div>
                        <h2>Welcome back, {user.name || "Student"}! 👋</h2>
                        <p>Every small step brings you closer to success.</p>
                    </div>

                    <Link to="/add-goal" className="primary-btn">
                        + Add New Goal
                    </Link>

                </section>

                {/* DAILY MOTIVATION QUOTE */}

                <DailyQuote />

                {loading ? (

                    <div className="card">
                        Loading your goals...
                    </div>

                ) : (

                    <>

                        {/* STATISTICS */}

                        <section className="stats-grid">

                            <div className="stat-card purple">
                                <div className="stat-icon">🎯</div>
                                <p>Total Goals</p>
                                <h2>{totalGoals}</h2>
                            </div>

                            <div className="stat-card green">
                                <div className="stat-icon">✅</div>
                                <p>Completed</p>
                                <h2>{completedGoals}</h2>
                            </div>

                            <div className="stat-card blue">
                                <div className="stat-icon">⏳</div>
                                <p>In Progress</p>
                                <h2>{inProgressGoals}</h2>
                            </div>

                            <div className="stat-card orange">
                                <div className="stat-icon">📝</div>
                                <p>Pending</p>
                                <h2>{pendingGoals}</h2>
                            </div>

                        </section>

                        {/* DAILY STREAK */}

                        <DailyStreak />

                        {/* DEADLINE REMINDERS */}

                        <DeadlineReminders />

                        {/* PROGRESS CHARTS */}

                        <ProgressCharts />

                        {/* OVERALL PROGRESS */}

                        <section className="card progress-card">

                            <div className="section-heading">
                                <h3>Overall Progress</h3>
                                <span>{overallProgress}%</span>
                            </div>

                            <div className="progress-track">

                                <div
                                    className="progress-fill"
                                    style={{ width: `${overallProgress}%` }}
                                ></div>

                            </div>

                            <p>
                                You've completed an average of {overallProgress}%
                                across your goals.
                            </p>

                        </section>

                        {/* RECENT GOALS */}

                        <section className="card recent-goals">

                            <div className="section-heading">

                                <h3>Recent Goals</h3>

                                <Link to="/my-goals">
                                    View All →
                                </Link>

                            </div>

                            {goals.length === 0 ? (

                                <div className="empty-state">

                                    <h3>No goals added yet!</h3>
                                    <p>Start by creating your first goal.</p>

                                    <Link to="/add-goal" className="primary-btn">
                                        Create Goal
                                    </Link>

                                </div>

                            ) : (

                                <div className="goals-list">

                                    {goals.slice(0, 5).map(goal => (

                                        <div className="goal-row" key={goal._id}>

                                            <div className="goal-info">
                                                <h4>{goal.title}</h4>
                                                <p>{goal.category}</p>
                                            </div>

                                            <div className="goal-progress">

                                                <span>{goal.progress}%</span>

                                                <div className="progress-track">

                                                    <div
                                                        className="progress-fill"
                                                        style={{
                                                            width: `${goal.progress}%`
                                                        }}
                                                    ></div>

                                                </div>

                                            </div>

                                            <span className={`status-badge ${
                                                goal.status.toLowerCase().replace(" ", "-")
                                            }`}>
                                                {goal.status}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </section>

                    </>

                )}

            </main>

        </div>
    );
}

export default Dashboard;
