const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import Models and Routes
const authRoutes = require("./routes/auth");
const goalRoutes = require("./routes/goals");
const profileRoutes = require("./routes/profile");
const streakRoutes = require("./routes/streak");
const reminderRoutes = require("./routes/reminders");
const notificationRoutes = require("./routes/notification");
const achievementRoutes = require("./routes/achievements");

// Create Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/streak", streakRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/achievements", achievementRoutes);

// Test Routes
app.get("/", (req, res) => {
    res.send("Student Goal Tracker Backend is Running!");
});

app.get("/api/test-goals", (req, res) => {
    res.json({
        message: "Goal routes are connected successfully!"
    });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, "127.0.0.1", () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Authentication routes loaded");
            console.log("Goal routes loaded");
            console.log("Profile routes loaded");
            console.log("Streak routes loaded");
            console.log("Reminder routes loaded");
            console.log("Notification routes loaded");
            console.log("Achievement routes loaded");
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
    });