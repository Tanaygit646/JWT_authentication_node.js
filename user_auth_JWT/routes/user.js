const express = require("express");
const {login , signup} = require("../controller/user");
const {protect} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/login",login);
router.post("/signup",signup);

router.get("/profile", protect, (req, res) => {
  res.json({ msg: "Welcome to your profile", user: req.user });
});

module.exports = router;