const express = require("express")
const router = express.Router()
const {exampleApi,ShowAllUser} = require("../controller/baseController")
const PaymenVerfication = require("../middleware/pymentMiddleware")
router.get("/",PaymenVerfication,exampleApi)
router.get("/getall-user",ShowAllUser)

module.exports = router