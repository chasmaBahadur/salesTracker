const express = require("express");
const router = express.Router();
const { login, logout } = require("../controllers/authController");
const { verifyAdmin, verifyToken } = require("./../middleware/authMiddleware");

router.get("/me", verifyToken, verifyAdmin, (req, res) => {
  // req.user was already attached by verifyToken ({ userId, role })
  res.status(200).json({ user: req.user });
});
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
