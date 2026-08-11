const User = require("../models/User");

const registerUser = async (req, res) => {
  try {
    const { uid, name, email, jobRole, photoURL } = req.body;

    if (!uid || !name || !email || !jobRole) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    console.log("Body:", req.body);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      uid,
      name,
      email,
      jobRole,
      photoURL,
    });

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  registerUser,
};
