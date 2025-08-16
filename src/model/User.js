const mongoose = require('mongoose');
const userShecma = new mongoose.Schema({
  name:String,
  email:String,
  password:String,
})
const User = mongoose.model("User", userShecma)
module.exports = User;

