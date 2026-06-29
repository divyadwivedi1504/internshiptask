const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER USER
exports.register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // 1. Validation check
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check if user already exists
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 3. Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // 4. Create user
    const user = await User.create({
      fullName,
      email,
      password: hashPassword,
    });

    // 5. Respond WITHOUT sending the password back
    res.status(201).json({
      success: true,
      message: "Registration Successful",
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });

  } catch (error) {
  console.error("🔥 REGISTRATION ERROR:", error); // Check your terminal for this output!
  res.status(500).json({ message: error.message });
}
};

// LOGIN USER
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validation check
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 2. Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 3. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password" });
    }

    // 4. Ensure JWT secret exists
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "JWT Secret key is missing in server environment" });
    }

    // 5. Generate Token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 6. Respond
    res.status(200).json({
      success: true,
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        profileImage: user.profileImage || null // Fallback if undefined
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};