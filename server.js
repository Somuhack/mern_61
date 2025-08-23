require("dotenv").config()
const express = require("express")
const baseRouter =require("./src/router/baseRouter")
const PaymenVerfication = require("./src/middleware/pymentMiddleware")
const Dbconn = require("./db/dbconn")
const UserRouter = require("./src/router/userRouter")
const app = express()


app.use(express.json())
app.use("/screnshorts",PaymenVerfication,express.static("public"))
app.use(baseRouter)
app.use(UserRouter)
app.get("/profile/:name/:age",PaymenVerfication,(req,res)=>{
    res.send("Hello "+req.params.name+" age is "+req.params.age)
})
const PORT = process.env.PORT
Dbconn().then(()=>{
    app.listen(PORT,()=>{ 
    console.log(`server is running on http://localhost:${PORT}/`)
})
})
