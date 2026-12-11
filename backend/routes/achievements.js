const express = require("express");
const router = express.Router();

const Achievement = require("../models/Achievement");
const authMiddleware = require("../middleware/authMiddleware");
const badges = require("../config/badges");

// ==========================================
// GET ALL BADGES AND STUDENT ACHIEVEMENTS
// ==========================================

router.get("/", authMiddleware, async (req, res) => {
    try {

        console.log("================================");
        console.log("ACHIEVEMENT API CALLED");
        console.log("Student ID:", req.userId);
        console.log("Total badges in catalogue:", badges.length);

        // Fetch student's unlocked achievements
        const achievements = await Achievement.find({
            userId: req.userId
        }).sort({ unlockedAt: -1 });

        console.log("Total unlocked achievements:", achievements.length);

        // Get unlocked badge IDs
        const unlockedIds = achievements.map(
            achievement => achievement.badgeId
        );

        // Combine all badges with unlocked status
        const allBadges = badges.map(badge => {

            const unlockedAchievement = achievements.find(
                achievement =>
                    achievement.badgeId === badge.badgeId
            );

            return {
                badgeId: badge.badgeId,
                title: badge.title,
                description: badge.description,
                icon: badge.icon,
                category: badge.category,
                rarity: badge.rarity,
                condition: badge.condition,
                target: badge.target,

                isUnlocked: unlockedIds.includes(
                    badge.badgeId
                ),

                unlockedAt: unlockedAchievement
                    ? unlockedAchievement.unlockedAt
                    : null
            };
        });

        // Calculate actual unlocked catalogue badges
        const totalUnlocked = allBadges.filter(
            badge => badge.isUnlocked
        ).length;

        console.log("Total badges returned:", allBadges.length);
        console.log("Badges unlocked:", totalUnlocked);
        console.log("================================");

        // Send response
        res.status(200).json({
            success: true,
            totalBadges: allBadges.length,
            totalUnlocked,
            badges: allBadges,
            achievements
        });

    } catch (error) {

        console.error("Achievement API Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch achievements",
            error: error.message
        });
    }
});

module.exports = router;
