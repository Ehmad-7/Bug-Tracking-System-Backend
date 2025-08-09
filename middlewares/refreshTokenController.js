const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const handleRefreshToken = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) return res.sendStatus(401);
  const refreshToken = cookies.jwt;

  const foundUser = await User.findOne({ refreshToken }).exec();
  if (!foundUser) return res.sendStatus(403); 
   
  jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET,
    (err, decoded) => {
      if (err || foundUser.email !== decoded.email) return res.sendStatus(403);
      const accessToken = jwt.sign(
        {
          "UserInfo": {
            "email": decoded.email,
            "userType":decoded.userType,
            'id':decoded._id,
          }
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: 'ih' }
      );
      res.json({ accessToken })
    }
  );
}

module.exports = { handleRefreshToken }