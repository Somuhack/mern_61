const express = require('express');
const useController = require("../controller/userController")
const jwtVeryfy = require("../middleware/jwtVerify")
const router = express.Router();

router.post("/add-user",useController.addUser)
router.get("/get-user",jwtVeryfy,useController.GetUser)
router.delete("/delete-user",jwtVeryfy,useController.DeleteUser)
router.put("/update-user/:id",useController.UpdateUser)
router.post("/register",useController.Register)
router.post("/login",useController.Login)
router.get("/profile",jwtVeryfy,useController.Profile)

module.exports = router;