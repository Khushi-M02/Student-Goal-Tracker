import { useEffect, useState } from "react";
import axios from "axios";

function DailyStreak() {
    const [streak, setStreak] = useState({
        currentStreak: 0,
        longestStreak: 0,
        activityDates: []
    });

    const [loading, setLoading] = useState(true);

    const fetchStreak = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://127.0.0.1:5000/api/streak",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStreak(response.data);

        } catch (error) {
            console.error("Failed to fetch streak:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStreak();
    }, []);

    // Get current week's dates (Monday to Sunday)
    const getWeekDates = () => {
        const today = new Date();
        const day = today.getDay();

        const mondayOffset = day === 0 ? -6 : 1 - day;

        const monday = new Date(today);
        monday.setDate(today.getDate() + mondayOffset);

        return Array.from({ length: 7 }, (_, index) => {
            const date = new Date(monday);
            date.setDate(monday.getDate() + index);

            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const dayNumber = String(date.getDate()).padStart(2, "0");

            return {
                date: `${year}-${month}-${dayNumber}`,
                day: date.toLocaleDateString("en-US", {
                    weekday: "short"
                }),
                number: dayNumber
            };
        });
    };

    const weekDates = getWeekDates();

    if (loading) {
        return <div className="card">Loading daily streak...</div>;
    }

    return (
        <section className="daily-streak-card">

            <div className="streak-header">
                <div>
                    <h3>🔥 Daily Streak</h3>
                    <p>Keep showing up and building good habits!</p>
                </div>

                <span className="streak-fire">🔥</span>
            </div>

            <div className="streak-stats">

                <div className="streak-stat current">
                    <span>🔥</span>
                    <h2>{streak.currentStreak}</h2>
                    <p>Current Streak</p>
                    <small>Consecutive active days</small>
                </div>

                <div className="streak-stat longest">
                    <span>🏆</span>
                    <h2>{streak.longestStreak}</h2>
                    <p>Longest Streak</p>
                    <small>Your personal record</small>
                </div>

            </div>

            <div className="weekly-activity">

                <h4>Weekly Activity</h4>

                <div className="week-calendar">

                    {weekDates.map(day => {
                        const isActive = streak.activityDates.includes(day.date);

                        return (
                            <div
                                className={`week-day ${isActive ? "active-day" : ""}`}
                                key={day.date}
                            >
                                <span>{day.day}</span>

                                <div className="day-circle">
                                    {isActive ? "✓" : day.number}
                                </div>
                            </div>
                        );
                    })}

                </div>

                <p className="streak-message">
                    {streak.currentStreak > 0
                        ? `Amazing! You've maintained a ${streak.currentStreak}-day streak. Keep going!`
                        : "Start today! Update your goal progress to begin your streak."}
                </p>

            </div>

        </section>
    );
}

export default DailyStreak;
