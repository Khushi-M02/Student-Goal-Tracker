import { useEffect, useState } from "react";

function DeadlineReminders() {
    const [reminders, setReminders] = useState({
        overdue: [],
        dueToday: [],
        upcoming: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReminders = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    "http://127.0.0.1:5000/api/reminders",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load reminders");
                }

                setReminders(data.reminders);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchReminders();
    }, []);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    const renderGoals = (goals, emptyMessage) => {
        if (goals.length === 0) {
            return <p className="reminder-empty">{emptyMessage}</p>;
        }

        return goals.map((goal) => (
            <div className="reminder-goal" key={goal._id}>
                <div>
                    <h4>{goal.title}</h4>
                    <p>Deadline: {formatDate(goal.deadline)}</p>
                </div>

                <span className="reminder-progress">
                    {goal.progress || 0}%
                </span>
            </div>
        ));
    };

    if (loading) {
        return (
            <div className="deadline-reminders">
                <h2>📅 Deadline Reminders</h2>
                <p>Loading reminders...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="deadline-reminders">
                <h2>📅 Deadline Reminders</h2>
                <p className="reminder-error">{error}</p>
            </div>
        );
    }

    return (
        <div className="deadline-reminders">
            <div className="reminder-heading">
                <div>
                    <h2>📅 Deadline Reminders</h2>
                    <p>Keep track of your goal deadlines.</p>
                </div>
            </div>

            <div className="reminder-section overdue-section">
                <h3>🔴 Overdue Goals ({reminders.overdue.length})</h3>
                {renderGoals(reminders.overdue, "No overdue goals! Great work.")}
            </div>

            <div className="reminder-section today-section">
                <h3>🟠 Due Today ({reminders.dueToday.length})</h3>
                {renderGoals(reminders.dueToday, "No goals due today.")}
            </div>

            <div className="reminder-section upcoming-section">
                <h3>🔵 Upcoming Deadlines ({reminders.upcoming.length})</h3>
                {renderGoals(reminders.upcoming, "No upcoming deadlines in the next 7 days.")}
            </div>
        </div>
    );
}

export default DeadlineReminders;