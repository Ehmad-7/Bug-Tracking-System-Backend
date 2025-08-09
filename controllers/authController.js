const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const handleNewUser = async (req, res) => {
  if (!req.body) {
    return res.status(500).json({ message: "User information is required" });
  }

  const { name, email, password, userType } = req.body;
  if (!name || !email || !password || !userType) {
    return res.status(400).json({ message: "User data required" });
  }

  const duplicateUser = await User.findOne({ email }).exec();
  if (duplicateUser) return res.sendStatus(409);

  try {
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
      userType,
      createdBy: req.user.id, 
    });

    res.status(201).json({
      success: `New ${userType} created with email ${email}.`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



const handleLogin = async (req, res) => {
  if (!req.body || req.body == undefined) {
    return res.status(500).json({ message: "User information is required" });
  }
  const { email, password} = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const foundUser = await User.findOne({ email: email }).exec();
  if (!foundUser || foundUser.length === 0) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const match = await bcrypt.compare(password, foundUser.password);
  if (match) {
    const accessToken = jwt.sign(
      {
        UserInfo: {
          email: foundUser.email,
          userType: foundUser.userType,
          id: foundUser._id,
         
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "1h" }
    );
    const refreshToken = jwt.sign(
      { "email": foundUser.email,
        "userType":foundUser.userType,
        'id':foundUser._id,
       },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "1d" }
    );
    foundUser.refreshToken = refreshToken;
    const result =await foundUser.save();

    res.cookie("jwt", refreshToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      accessToken,
      userType: foundUser.userType,
      user: {
        _id: foundUser._id,
        email: foundUser.email,
        name: foundUser.name,
        userType: foundUser.userType,
      },
    });
    
  } else {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports = { handleNewUser, handleLogin };