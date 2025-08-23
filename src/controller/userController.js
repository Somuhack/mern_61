const User = require("../model/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Register = async (req,res)=>{
    try {
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({msg:"Please fill all fields"})
        }
        const isExistEmail = await User.findOne({email:email})
        if(isExistEmail){
            return res.status(400).json({msg:"Email already exists"})
        }
        // Hashing the password
        const hashPassword = await bcrypt.hash(password,10)
        const user = new User({
            name:name,
            email:email,
            password:hashPassword
        });
        await user.save();
        return res.json({msg:"Registration Successfully",success:true})
        // const user = new User()
    } catch (error) {
        res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}
const Login = async (req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({msg:"Please fill all fields"})
        }
        const isExistEmail = await User.findOne({email:email})
        if(!isExistEmail){
            return res.status(400).json({msg:"Credentials Invalidvalid"})
        }
        const isPasswordMatch = await bcrypt.compare(password,isExistEmail.password)
        if(!isPasswordMatch ){
            
            return res.status(400).json({msg:"Credentials Invalidvalid"})
        }
        const token = jwt.sign({id:isExistEmail._id,email:isExistEmail.email},process.env.JWT_SECRET,{expiresIn:"1h"})
        return res.json({msg:"Login Successfully",success:true,token:token})
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}
const Profile=(req,res)=>{
    try {
        if(!req.user){
            return res.status(401).json({msg:"Unauthorized Person"})
        }
       return res.json({msg:"User Profile Fetched Successfully",user:req.user})
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}

const addUser = async (req,res)=>{
    try {
        const user = new User(req.body);
        await user.save();
        return res.json({msg:"User Added Successfully",data:req.body})
        // const user = new User()
    } catch (error) {
        res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}
const GetUser = async (req,res)=>{
    try {
        const users = await User.find();
        return res.json({msg:"Users Fetched Successfully",data:users})
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}
const DeleteUser = async (req,res)=>{
    try {
        const id = req.user.id; 
        const isDelete = await User.findByIdAndDelete(id)
        if(!isDelete){
            return res.status(404).json({msg:"User Not Found"})
        }
        return res.json({msg:"User Deleted Successfully"})
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}
const UpdateUser = async (req,res)=>{
    try {
        const id = req.params.id;
        const userUpdate = await User.findByIdAndUpdate(id,req.body,{new:true})
        if(!userUpdate){
            return res.status(404).json({msg:"User Not Found"})
        }
        return res.json({msg:"User Updated Successfully",data:userUpdate})
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}

module.exports ={
    addUser,
    GetUser,
    DeleteUser,
    UpdateUser,
    Register,
    Login,
    Profile
}
