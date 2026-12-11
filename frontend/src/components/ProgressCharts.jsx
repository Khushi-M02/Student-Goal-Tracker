import { useEffect, useState } from "react";
import axios from "axios";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

function ProgressCharts() {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const COLORS = ["#22c55e", "#3b82f6", "#f97316"];
    const CATEGORY_COLORS = ["#8b5cf6", "#ec4899", "#06b6d4", "#f59e0b"];

    useEffect(() => {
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
                setError("Unable to load progress charts.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchGoals();
    }, []);

    if (loading) {
        return <div className="progress-charts">Loading progress charts...</div>;
    }

    if (error) {
        return <div className="progress-charts chart-error">{error}</div>;
    }

    const completed = goals.filter(
        goal => goal.status === "Completed"
    ).length;

    const inProgress = goals.filter(
        goal => goal.status === "In Progress"
    ).length;

    const pending = goals.filter(
        goal => goal.status === "Pending"
    ).length;

    const totalGoals = goals.length;

    const overallProgress = totalGoals > 0
        ? Math.round(
            goals.reduce((sum, goal) => sum + (goal.progress || 0), 0) /
            totalGoals
        )
        : 0;

    const statusData = [
        { name: "Completed", value: completed },
        { name: "In Progress", value: inProgress },
        { name: "Pending", value: pending }
    ];

    const categories = ["Academic", "Personal", "Career", "Other"];

    const categoryData = categories.map(category => ({
        name: category,
        goals: goals.filter(goal => goal.category === category).length
    }));

    return (
        <section className="progress-charts">

            <div className="charts-heading">
                <div>
                    <h2>📊 Progress Analytics</h2>
                    <p>Visualize your goals and track your achievements.</p>
                </div>
            </div>

            {/* OVERALL PROGRESS */}

            <div className="chart-overview-card">
                <div>
                    <h3>Overall Goal Progress</h3>
                    <p>Your average completion across all goals.</p>
                </div>

                <div className="overall-progress-content">
                    <div
                        className="circular-progress"
                        style={{
                            background: `conic-gradient(#7656e8 ${overallProgress * 3.6}deg, #eeeaf8 0deg)`
                        }}
                    >
                        <div className="circular-progress-inner">
                            <strong>{overallProgress}%</strong>
                        </div>
                    </div>

                    <div className="progress-summary">
                        <h3>{totalGoals} Total Goals</h3>
                        <p>✅ {completed} Completed</p>
                        <p>⏳ {inProgress} In Progress</p>
                        <p>📝 {pending} Pending</p>
                    </div>
                </div>
            </div>

            <div className="charts-grid">

                {/* GOAL STATUS PIE CHART */}

                <div className="chart-card">
                    <h3>Goal Status Distribution</h3>
                    <p>Breakdown of your goal status.</p>

                    {totalGoals === 0 ? (
                        <div className="chart-empty">
                            Add goals to view your chart.
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    label
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[index]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>

                {/* CATEGORY BAR CHART */}

                <div className="chart-card">
                    <h3>Category-wise Goals</h3>
                    <p>See how your goals are distributed.</p>

                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={categoryData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar
                                dataKey="goals"
                                name="Total Goals"
                                radius={[8, 8, 0, 0]}
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={CATEGORY_COLORS[index]}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>

        </section>
    );
}

export default ProgressCharts;