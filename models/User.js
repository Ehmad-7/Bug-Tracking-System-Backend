const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, 
  },
  password: {
    type: String,
    required: true,
  },
  userType: {
    type: String,
    enum: ["superadmin", "manager", "qa", "developer"],
    default: "manager", 
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  refreshToken:String
});

module.exports = mongoose.model("User", userSchema);
