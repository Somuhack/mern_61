const mongoose = require('mongoose');

const Dbconn = async()=>{
    try {
        await mongoose.connect("mongodb+srv://som:12345@cluster0.tzt1r.mongodb.net/mern61?retryWrites=true&w=majority&appName=Cluster0")
        console.log("connected to database successfully");
    } catch (error) {
         console.log("Database connection failed");
         
    }
}
module.exports = Dbconn