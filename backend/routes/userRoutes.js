const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getProfile,
  getUsers,
} = require("../controllers/userController");

router.get("/profile", auth, getProfile);

router.get("/", auth, getUsers);

module.exports = router;