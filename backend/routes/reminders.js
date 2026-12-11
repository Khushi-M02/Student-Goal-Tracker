const express = require("express");
const router = express.Router();

const Goal = require("../models/Goal");
const authMiddleware = require("../middleware/authMiddleware");

// Get today's date in Indian Standard Time
function getTodayDate() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
}

// GET DEADLINE REMINDERS
router.get("/", authMiddleware, async (req, res) => {
    try {
        const goals = await Goal.find({
            userId: req.userId,
            status: { $ne: "Completed" }
        }).sort({ deadline: 1 });

        const today = getTodayDate();

        const todayDate = new Date(`${today}T00:00:00Z`);

        const nextWeek = new Date(todayDate);
        nextWeek.setUTCDate(nextWeek.getUTCDate() + 7);

        const reminders = {
            overdue: [],
            dueToday: [],
            upcoming: []
        };

        goals.forEach(goal => {
            const deadline = new Date(goal.deadline);

            // Compare calendar dates in India
            const deadlineDate = new Intl.DateTimeFormat("en-CA", {
                timeZone: "Asia/Kolkata",
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }).format(deadline);

            if (deadlineDate < today) {
                reminders.overdue.push(goal);
            } else if (deadlineDate === today) {
                reminders.dueToday.push(goal);
            } else if (deadlineDate <= nextWeek.toISOString().slice(0, 10)) {
                reminders.upcoming.push(goal);
            }
        });

        res.status(200).json({
            message: "Deadline reminders fetched successfully",
            reminders,
            summary: {
                overdue: reminders.overdue.length,
                dueToday: reminders.dueToday.length,
                upcoming: reminders.upcoming.length
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reminders",
            error: error.message
        });
    }
});

module.exports = router;
