const UserData = require("../model/User")
const exampleApi = (req,res)=>{
    res.send("Hello World")
}
const ShowAllUser = (req,res)=>{
    if(req){
       return res.status(200).
       json({data:UserData,msg:"Data Fetched Successfully"})
    }

}
module.exports = {
    exampleApi,
    ShowAllUser     //naming exports
}
// module.exports=exampleApi  //default exports