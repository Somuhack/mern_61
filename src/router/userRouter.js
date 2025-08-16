const express = require('express');
const useController = require("../controller/userController")

const router = express.Router();

router.post("/add-user",useController.addUser)

module.exports = router;