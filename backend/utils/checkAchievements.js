const Goal = require("../models/Goal");
const User = require("../models/User");
const Achievement = require("../models/Achievement");
const Notification = require("../models/Notification");

const badges = require("../config/badges");

// Convert a date into YYYY-MM-DD using Indian Standard Time
function getISTDate(date) {
    if (!date) return "";

    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date(date));
}

const checkAchievements = async (userId) => {
    try {
        // Get all student goals
        const goals = await Goal.find({ userId });

        const totalGoals = goals.length;

        const completedGoals = goals.filter(
            goal => goal.status === "Completed"
        ).length;

        // Get completed goals with recorded progress before completion
        const completedWithProgress = goals.filter(
            goal =>
                goal.status === "Completed" &&
                goal.hadProgressBeforeCompletion === true
        ).length;

        // Count goals completed on or before their deadline date
        const earlyCompletions = goals.filter(goal => {
            if (
                goal.status !== "Completed" ||
                !goal.completedAt ||
                !goal.deadline
            ) {
                return false;
            }

            const completionDate = getISTDate(goal.completedAt);
            const deadlineDate = getISTDate(goal.deadline);

            return completionDate <= deadlineDate;
        }).length;

        // Get student's streak
        const user = await User.findById(userId);

        if (!user) return;

        const currentStreak = user.currentStreak || 0;

        // Available achievement conditions
        const stats = {
            totalGoals,
            completedGoals,
            currentStreak,
            earlyCompletions,
            completedWithProgress
        };

        // Check every badge
        for (const badge of badges) {

            // Special condition for Never Give Up
            const conditionName =
                badge.badgeId === "NEVER_GIVE_UP"
                    ? "completedWithProgress"
                    : badge.condition;

            const currentValue = stats[conditionName] || 0;

            // Check whether badge condition is satisfied
            if (currentValue < badge.target) {
                continue;
            }

            // Check whether badge is already unlocked
            const alreadyUnlocked = await Achievement.findOne({
                userId,
                badgeId: badge.badgeId
            });

            if (alreadyUnlocked) {
                continue;
            }

            // Save newly unlocked achievement
            await Achievement.create({
                userId,
                badgeId: badge.badgeId,
                title: badge.title,
                description: badge.description,
                icon: badge.icon,
                category: badge.category,
                rarity: badge.rarity
            });

            // Create achievement notification
            await Notification.create({
                userId,
                title: "Achievement Unlocked! 🏆",
                message: `Congratulations! You unlocked ${badge.icon} ${badge.title} (${badge.rarity}).`,
                type: "Achievement"
            });

            console.log(
                `Achievement unlocked: ${badge.title} - ${badge.rarity}`
            );
        }

    } catch (error) {
        console.error(
            "Achievement checker error:",
            error.message
        );
    }
};

module.exports = checkAchievements;
