const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const validate = require("../utils/validate");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

const sendToken = (res, user, status) => {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.cookie("token", token, { ...cookieOptions, maxAge: 7 * 864e5 })
        .status(status).json({
            user: {
                id: user._id,
                email: user.email
            }
        });
};

exports.signup = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const error = validate(email, password);
        if (error) return res.status(400).json({
            message: error
        });

        const user = await User.create({
            email, password: await bcrypt.hash(password, 10)
        });
        sendToken(res, user, 201);
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({
            message: "Email already registered"
        });
        if (err.name === "ValidationError") return res.status(400).json({
            message: Object.values(err.errors)[0].message
        });
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (typeof email !== "string" || typeof password !== "string")
            return res.status(400).json({
                message: "Email and password required"
            });
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });
        if (!user || !(await bcrypt.compare(password, user.password)))
            return res.status(401).json({
                message: "Invalid email or password"
            });
        sendToken(res, user, 200);
    } catch (err) {
        next(err);
    }
};

exports.logout = (req, res) => res.clearCookie("token", cookieOptions).json({
    message: "Logged out"
});