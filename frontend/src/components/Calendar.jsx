import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Calendar from "react-calendar";
import axios from "axios";
import "react-calendar/dist/Calendar.css";

function CalendarView() {
    const [goals, setGoals] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchGoals();
    }, []);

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

            setGoals(response.data.goals || response.data);

        } catch (error) {
            console.error("Error fetching goals:", error);
        } finally {
            setLoading(false);
        }
    };

    const getDateKey = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const getGoalDate = (deadline) => {
        if (!deadline) return "";
        return String(deadline).slice(0, 10);
    };

    const getGoalsForDate = (date) => {
        const dateKey = getDateKey(date);

        return goals.filter(
            (goal) => getGoalDate(goal.deadline) === dateKey
        );
    };

    const selectedGoals = getGoalsForDate(selectedDate);

    const isOverdue = (goal) => {
        return (
            getGoalDate(goal.deadline) < getDateKey(new Date()) &&
            goal.status !== "Completed"
        );
    };

    const tileContent = ({ date, view }) => {
        if (view !== "month") return null;

        const dayGoals = getGoalsForDate(date);

        if (dayGoals.length === 0) return null;

        return (
            <div className="calendar-dots">
                {dayGoals.slice(0, 3).map((goal, index) => (
                    <span
                        key={goal._id || index}
                        className={
                            goal.status === "Completed"
                                ? "calendar-dot completed-dot"
                                : isOverdue(goal)
                                ? "calendar-dot overdue-dot"
                                : "calendar-dot upcoming-dot"
                        }
                    />
                ))}
            </div>
        );
    };

    if (loading) {
        return <div className="calendar-loading">Loading calendar...</div>;
    }

    return (
        <div className="calendar-page">

            <div className="calendar-heading">

                <Link to="/dashboard" className="calendar-back-button">
                    ← Back to Dashboard
                </Link>

                <h2>Goal Calendar 📅</h2>

                <p>
                    Keep track of your goals and important deadlines.
                </p>

            </div>

            <div className="calendar-layout">

                <div className="calendar-box">

                    <Calendar
                        onChange={setSelectedDate}
                        value={selectedDate}
                        tileContent={tileContent}
                        minDetail="month"
                        maxDetail="month"
                    />

                    <div className="calendar-legend">

                        <span>
                            <i className="legend-dot upcoming-dot"></i>
                            Upcoming
                        </span>

                        <span>
                            <i className="legend-dot overdue-dot"></i>
                            Overdue
                        </span>

                        <span>
                            <i className="legend-dot completed-dot"></i>
                            Completed
                        </span>

                    </div>

                </div>

                <div className="calendar-goals">

                    <h3>
                        Goals for{" "}
                        {selectedDate.toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })}
                    </h3>

                    {selectedGoals.length === 0 ? (

                        <div className="calendar-empty">
                            <span>📭</span>
                            <p>No goals scheduled for this date.</p>
                        </div>

                    ) : (

                        selectedGoals.map((goal) => (

                            <div className="calendar-goal-card" key={goal._id}>

                                <h4>{goal.title}</h4>

                                <p>
                                    {goal.description || "No description"}
                                </p>

                                <div className="calendar-goal-info">

                                    <span>{goal.category}</span>

                                    <span
                                        className={`calendar-status ${
                                            goal.status === "Completed"
                                                ? "status-completed"
                                                : isOverdue(goal)
                                                ? "status-overdue"
                                                : "status-upcoming"
                                        }`}
                                    >
                                        {isOverdue(goal)
                                            ? "Overdue"
                                            : goal.status}
                                    </span>

                                </div>

                                <div className="calendar-progress">
                                    <div
                                        className="calendar-progress-fill"
                                        style={{
                                            width: `${goal.progress || 0}%`
                                        }}
                                    />
                                </div>

                                <small>
                                    {goal.progress || 0}% completed
                                </small>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default CalendarView;