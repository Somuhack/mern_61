const User = require("../model/User")

const addUser = async (req,res)=>{
    req.query
    try {
        
        const user = new User(req.body);
        await user.save();
        return res.json({msg:"User Added Successfully",data:req.body})
        // const user = new User()
    } catch (error) {
        res.status(500).json({msg:"Internal Server Error",error:error.message})
    }
}
const GetUser = async (req,res)=>{}
const DeleteUser = async (req,res)=>{}
const UpdateUser = async (req,res)=>{}

module.exports ={
    addUser,
    GetUser,
    DeleteUser,
    UpdateUser
}