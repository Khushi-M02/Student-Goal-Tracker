const express = require("express");
const router = express.Router();

const Goal = require("../models/Goal");
const User = require("../models/User");
const Notification = require("../models/Notification");
const authMiddleware = require("../middleware/authMiddleware");
const checkAchievements = require("../utils/checkAchievements");

// Get today's date in Indian Standard Time
function getTodayDate() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
}

// Calculate difference between two date strings
function getDateDifference(date1, date2) {
    const first = new Date(`${date1}T00:00:00Z`);
    const second = new Date(`${date2}T00:00:00Z`);

    return Math.round(
        (second - first) / (1000 * 60 * 60 * 24)
    );
}

// Update student's daily streak
async function updateStudentStreak(userId) {
    const user = await User.findById(userId);

    if (!user) {
        throw new Error("Student not found");
    }

    const today = getTodayDate();

    if (user.lastActiveDate === today) {
        return;
    }

    if (!user.lastActiveDate) {
        user.currentStreak = 1;
    } else {
        const difference = getDateDifference(
            user.lastActiveDate,
            today
        );

        if (difference === 1) {
            user.currentStreak += 1;
        } else if (difference > 1) {
            user.currentStreak = 1;
        }
    }

    user.lastActiveDate = today;

    if (user.currentStreak > user.longestStreak) {
        user.longestStreak = user.currentStreak;
    }

    if (!user.activityDates.includes(today)) {
        user.activityDates.push(today);
    }

    await user.save();
}


// ===================================
// 1. ADD NEW GOAL
// ===================================
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const { title, description, category, deadline } = req.body;

        if (!title || !deadline) {
            return res.status(400).json({
                message: "Title and deadline are required"
            });
        }

        const goal = new Goal({
            userId: req.userId,
            title,
            description,
            category,
            deadline
        });

        await goal.save();

        await Notification.create({
            userId: req.userId,
            title: "New Goal Created 🎯",
            message: `Your goal "${goal.title}" has been added successfully.`,
            type: "Goal"
        });

        await checkAchievements(req.userId);

        res.status(201).json({
            message: "Goal added successfully",
            goal
        });

    } catch (error) {
        console.error("Add goal error:", error);

        res.status(500).json({
            message: "Failed to add goal",
            error: error.message
        });
    }
});


// ===================================
// 2. VIEW ALL STUDENT GOALS
// ===================================
router.get("/my-goals", authMiddleware, async (req, res) => {
    try {
        const goals = await Goal.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json(goals);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch goals",
            error: error.message
        });
    }
});


// ===================================
// 3. UPDATE EXISTING GOAL + DAILY STREAK
// ===================================
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            deadline,
            progress
        } = req.body;

        const goal = await Goal.findOne({
            _id: req.params.id,
            userId: req.userId
        });

        if (!goal) {
            return res.status(404).json({
                message: "Goal not found"
            });
        }

        const previousProgress = goal.progress;
        const wasAlreadyCompleted = goal.status === "Completed";

        if (title !== undefined) goal.title = title;
        if (description !== undefined) goal.description = description;
        if (category !== undefined) goal.category = category;
        if (deadline !== undefined) goal.deadline = deadline;

        if (progress !== undefined) {
            const value = Number(progress);

            if (!Number.isInteger(value) || value < 0 || value > 100) {
                return res.status(400).json({
                    message: "Progress must be between 0 and 100"
                });
            }

            goal.progress = value;

            if (value === 100) {
                goal.status = "Completed";

                // Record completion details only the first time
                if (!wasAlreadyCompleted) {
                    goal.completedAt = new Date();

                    goal.hadProgressBeforeCompletion =
                        previousProgress > 0;
                }

            } else if (value === 0) {
                goal.status = "Pending";
            } else {
                goal.status = "In Progress";

                // Preserve evidence of earlier progress
                if (previousProgress > 0) {
                    goal.hadProgressBeforeCompletion = true;
                }
            }
        }

        await goal.save();

        // Record daily activity when progress is updated
        let streakUpdated = false;

        if (progress !== undefined) {
            await updateStudentStreak(req.userId);
            streakUpdated = true;

            // Notify when goal is completed
            if (
                Number(progress) === 100 &&
                previousProgress < 100
            ) {
                await Notification.create({
                    userId: req.userId,
                    title: "Goal Completed! 🎉",
                    message: `Congratulations! You completed "${goal.title}". Keep up the great work!`,
                    type: "Achievement"
                });
            }

            // Notify when progress increases but goal is not completed
            else if (
                Number(progress) > previousProgress &&
                Number(progress) < 100
            ) {
                await Notification.create({
                    userId: req.userId,
                    title: "Progress Updated 📈",
                    message: `Your goal "${goal.title}" is now ${goal.progress}% complete.`,
                    type: "Progress"
                });
            }

            // Check for newly unlocked achievements
            await checkAchievements(req.userId);
        }

        const user = await User.findById(req.userId).select(
            "currentStreak longestStreak lastActiveDate activityDates"
        );

        res.status(200).json({
            message: "Goal updated successfully",
            goal,
            streakUpdated,
            streak: user ? {
                currentStreak: user.currentStreak,
                longestStreak: user.longestStreak,
                lastActiveDate: user.lastActiveDate,
                activityDates: user.activityDates
            } : null
        });

    } catch (error) {
        console.error("Update goal error:", error);

        res.status(500).json({
            message: "Failed to update goal",
            error: error.message
        });
    }
});


// ===================================
// 4. DELETE GOAL
// ===================================
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        const goal = await Goal.findOneAndDelete({
            _id: req.params.id,
            userId: req.userId
        });

        if (!goal) {
            return res.status(404).json({
                message: "Goal not found"
            });
        }

        res.status(200).json({
            message: "Goal deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete goal",
            error: error.message
        });
    }
});
module.exports = router;
