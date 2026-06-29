const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  sendMessage,
  getMessages,
} = require("../controllers/messageController");

// SEND MESSAGE
router.post("/send", auth, sendMessage);

// GET MESSAGES
router.get("/:receiverId", auth, getMessages);

module.exports = router;