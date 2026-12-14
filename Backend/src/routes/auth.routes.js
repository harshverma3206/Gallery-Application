const auth = require("../middlewares/auth.middleware");
const User = require("../models/user.model");
const router = require("express").Router();
const { signup, login, logout } = require("../controllers/auth.controller");


router.get("/me", auth, async (req, res, next) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) return res.status(401).json({ message: "Please log in" });
        res.json({ user: { id: user._id, email: user.email } });
    } catch (err) {
        next(err);
    }
});

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
