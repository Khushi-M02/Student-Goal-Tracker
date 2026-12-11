const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        age: {
            type: Number,
            default: null,
            min: 1,
            max: 120
        },

        phone: {
            type: String,
            default: "",
            trim: true
        },

        course: {
            type: String,
            default: "",
            trim: true
        },

        college: {
            type: String,
            default: "",
            trim: true
        },

        profilePicture: {
            type: String,
            default: ""
        },

        // DAILY STREAK INFORMATION
        currentStreak: {
            type: Number,
            default: 0
        },

        longestStreak: {
            type: Number,
            default: 0
        },

        lastActiveDate: {
            type: String,
            default: ""
        },

        activityDates: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);
