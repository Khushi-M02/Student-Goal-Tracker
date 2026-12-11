const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

// GET STUDENT STREAK INFORMATION
router.get("/", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select(
            "currentStreak longestStreak lastActiveDate activityDates"
        );

        if (!user) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const today = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Kolkata",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());

        // Calculate streak for display in case a day was missed
        let currentStreak = user.currentStreak;

        if (user.lastActiveDate) {
            const lastDate = new Date(
                `${user.lastActiveDate}T00:00:00Z`
            );

            const todayDate = new Date(`${today}T00:00:00Z`);

            const difference = Math.round(
                (todayDate - lastDate) / (1000 * 60 * 60 * 24)
            );

            if (difference > 1) {
                currentStreak = 0;
            }
        }

        res.status(200).json({
            currentStreak,
            longestStreak: user.longestStreak,
            lastActiveDate: user.lastActiveDate,
            activityDates: user.activityDates
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch streak",
            error: error.message
        });
    }
});

module.exports = router;