const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cloudinary = require("cloudinary").v2;

// Helper: send token in cookie
const cookieToken = (user, res) => {
    const token = user.getJWTToken();
    const options = {
        expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    };
    res.status(200).cookie("token", token, options).json({
        success: true,
        token,
        user,
    });
};

// Register
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, Email Id, Password are must required",
            });
        }
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: "User already registered",
            });
        }
        user = await User.create({
            name,
            email,
            password,
        });
        cookieToken(user, res);
    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password are required",
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Email or Password is incorrect!",
            });
        }
        const isMatch = await user.isValidPassword(password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Email or Password is incorrect!",
            });
        }
        cookieToken(user, res);
    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};

// Google login
exports.googleLogin = async (req, res) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required",
            });
        }

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({
                name,
                email,
                password: await bcrypt.hash(Math.random().toString(36).slice(-8), 10),
            });
        }
        cookieToken(user, res);
    } catch (err) {
        res.status(500).json({
            message: "Internal server Error",
            error: err.message,
        });
    }
};

// Upload picture
exports.uploadPicture = async (req, res) => {
    const { path } = req.file;
    try {
        let result = await cloudinary.uploader.upload(path, { folder: "Airbnb/Users" });
        res.status(200).json(result.secure_url);
    } catch (error) {
        res.status(500).json({
            error,
            message: "Internal server error",
        });
    }
};

// Update user details
exports.updateUserDetails = async (req, res) => {
    try {
        const { name, password, email, picture } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (name) user.name = name;
        if (picture) user.picture = picture;
        if (password) user.password = password;

        const updatedUser = await user.save();
        cookieToken(updatedUser, res);
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
};

// Logout
exports.logout = async (req, res) => {
    res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });
    res.status(200).json({
        success: true,
        message: "Logged out",
    });
};
