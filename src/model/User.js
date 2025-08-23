const mongoose = require('mongoose');
const userShecma = new mongoose.Schema({
  name:String,
  email:{
    type:String,
    required:true,
    unique:true
  },
  password:{
    type:String,
    required:true
  },
},
{
  timestamps:true
}
)
const User = mongoose.model("User", userShecma)
module.exports = User;

