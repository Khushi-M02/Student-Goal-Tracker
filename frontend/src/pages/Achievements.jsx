import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Achievements() {
    const [badges, setBadges] = useState([]);
    const [totalUnlocked, setTotalUnlocked] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const categories = [
        "Getting Started",
        "Goal Completion",
        "Consistency",
        "Productivity"
    ];

    const fetchAchievements = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://127.0.0.1:5000/api/achievements",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBadges(response.data.badges || []);
            setTotalUnlocked(response.data.totalUnlocked || 0);

        } catch (err) {
            console.error("Achievement loading error:", err);
            setError("Unable to load achievements. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAchievements();
    }, []);

    const progress = badges.length > 0
        ? (totalUnlocked / badges.length) * 100
        : 0;

    return (
        <div className="achievements-page">

            {/* HEADER */}

            <div className="achievements-header">

                <div>
                    <h1>🏆 Achievements & Badges</h1>
                    <p>
                        Celebrate your milestones and keep moving forward!
                    </p>
                </div>

                <Link to="/dashboard" className="achievement-back">
                    ← Dashboard
                </Link>

            </div>


            {/* SUMMARY */}

            <div className="achievement-summary">

                <div className="achievement-summary-icon">
                    🏆
                </div>

                <div>
                    <h2>{totalUnlocked} / {badges.length}</h2>
                    <p>Badges Unlocked</p>
                </div>

                <div className="achievement-progress">

                    <div className="achievement-progress-info">
                        <span>Overall Progress</span>
                        <strong>{Math.round(progress)}%</strong>
                    </div>

                    <div className="achievement-progress-bar">
                        <div
                            className="achievement-progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                </div>

            </div>


            {/* RARITY GUIDE */}

            <div className="rarity-guide">

                <h3>✨ Badge Rarity</h3>

                <div className="rarity-items">
                    <span className="rarity-common">Common</span>
                    <span className="rarity-rare">Rare</span>
                    <span className="rarity-epic">Epic</span>
                    <span className="rarity-legendary">Legendary</span>
                </div>

            </div>


            {/* ACHIEVEMENTS */}

            {loading ? (

                <p className="achievement-message">
                    Loading achievements...
                </p>

            ) : error ? (

                <p className="achievement-error">
                    {error}
                </p>

            ) : (

                categories.map(category => {

                    const categoryBadges = badges.filter(
                        badge => badge.category === category
                    );

                    const categoryUnlocked = categoryBadges.filter(
                        badge => badge.isUnlocked
                    ).length;

                    return (

                        <section
                            className="achievement-category"
                            key={category}
                        >

                            <div className="achievement-section-heading">

                                <div>
                                    <h2>🌟 {category}</h2>

                                    <p>
                                        Unlock badges by completing milestones.
                                    </p>
                                </div>

                                <span className="category-count">
                                    {categoryUnlocked} / {categoryBadges.length}
                                </span>

                            </div>


                            <div className="achievement-grid">

                                {categoryBadges.map(badge => (

                                    <div
                                        key={badge.badgeId}
                                        className={`achievement-card ${
                                            badge.isUnlocked
                                                ? "unlocked"
                                                : "locked"
                                        } rarity-border-${badge.rarity.toLowerCase()}`}
                                    >

                                        <div className="achievement-icon">
                                            {badge.isUnlocked
                                                ? badge.icon
                                                : "🔒"}
                                        </div>

                                        <span
                                            className={`achievement-status ${
                                                badge.isUnlocked
                                                    ? "status-unlocked"
                                                    : "status-locked"
                                            }`}
                                        >
                                            {badge.isUnlocked
                                                ? "UNLOCKED"
                                                : "LOCKED"}
                                        </span>

                                        <span
                                            className={`badge-rarity rarity-${badge.rarity.toLowerCase()}`}
                                        >
                                            {badge.rarity}
                                        </span>

                                        <h3>{badge.title}</h3>

                                        <p>{badge.description}</p>

                                        {badge.isUnlocked ? (

                                            <div className="achievement-earned">
                                                ✓ Achievement Earned
                                            </div>

                                        ) : (

                                            <div className="achievement-locked-text">
                                                Complete the challenge to unlock
                                            </div>

                                        )}

                                        {badge.unlockedAt && (

                                            <small className="achievement-date">
                                                Unlocked:{" "}
                                                {new Date(
                                                    badge.unlockedAt
                                                ).toLocaleDateString()}
                                            </small>

                                        )}

                                    </div>

                                ))}

                            </div>

                        </section>

                    );

                })

            )}

        </div>
    );
}

export default Achievements;
