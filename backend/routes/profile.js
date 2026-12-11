const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

// GET STUDENT PROFILE
router.get("/", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching profile",
            error: error.message
        });
    }
});

// UPDATE STUDENT PROFILE
router.put("/update", authMiddleware, async (req, res) => {
    try {
        const { name, age, phone, course, college } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Name is required"
            });
        }

        if (age !== undefined && age !== null && age !== "") {
            const parsedAge = Number(age);

            if (!Number.isInteger(parsedAge) || parsedAge < 1 || parsedAge > 120) {
                return res.status(400).json({
                    message: "Age must be a whole number between 1 and 120"
                });
            }
        }

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        user.name = name.trim();
        user.age = age === "" || age === null || age === undefined
            ? null
            : Number(age);
        user.phone = phone || "";
        user.course = course || "";
        user.college = college || "";

        await user.save();

        const updatedUser = await User.findById(req.userId).select("-password");

        res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating profile",
            error: error.message
        });
    }
});

module.exports = router;
