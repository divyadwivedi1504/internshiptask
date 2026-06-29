const Message = require("../models/Message");

// SEND MESSAGE
exports.sendMessage = async (req, res) => {
  try {
    const { receiver, text } = req.body;

    // ❗ VALIDATION (important fix)
    if (!receiver || !text) {
      return res.status(400).json({
        success: false,
        message: "Receiver aur text required hai",
      });
    }

    const message = await Message.create({
      sender: req.user.id, // from auth middleware
      receiver: receiver.trim(),
      text: text.trim(),
    });

    res.status(201).json({
      success: true,
      message,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET MESSAGES (CHAT HISTORY)
exports.getMessages = async (req, res) => {
  try {
    const receiverId = req.params.receiverId;

    // ❗ VALIDATION
    if (!receiverId) {
      return res.status(400).json({
        success: false,
        message: "ReceiverId missing hai",
      });
    }

    const messages = await Message.find({
      $or: [
        {
          sender: req.user.id,
          receiver: receiverId,
        },
        {
          sender: receiverId,
          receiver: req.user.id,
        },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};