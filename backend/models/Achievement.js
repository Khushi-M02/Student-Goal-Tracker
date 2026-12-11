const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        badgeId: {
            type: String,
            required: true
        },

        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        icon: {
            type: String,
            required: true
        },

        category: {
            type: String,
            enum: [
                "Getting Started",
                "Goal Completion",
                "Consistency",
                "Productivity"
            ],
            default: "Getting Started"
        },

        rarity: {
            type: String,
            enum: ["Common", "Rare", "Epic", "Legendary"],
            default: "Common"
        },

        unlockedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

// Prevent duplicate badges for the same student
achievementSchema.index(
    { userId: 1, badgeId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Achievement", achievementSchema);