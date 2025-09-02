const { UserModel } = require("../model/UserModel");
require("dotenv").config();
const jwt = require("jsonwebtoken");

module.exports.userVerification = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json({ success: false });
  }
  jwt.verify(token, process.env.TOKEN_KEY, async (err, data) => {
    if (err) {
      return res.json({ success: false });
    } else {
      const user = await UserModel.findById(data.id);
      if (user) {
        req.user = user;
        next();
      } else {
        return res.json({ success: false });
      }
    }
  });
};