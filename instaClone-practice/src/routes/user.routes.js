const express = require("express")
const userRouter = express.Router()

const userController = require("../controllers/user.controller")
const identifire = require("../middleware/auth.middle")

//api for follow user 
userRouter.post("/follow/:username",identifire,userController.userFollowController)
//api for Unfollow user 
userRouter.post("/unfollow/:username",identifire,userController.unfollowUserController)

module.exports = userRouter