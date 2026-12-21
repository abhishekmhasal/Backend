const express = require("express")
 const postRouter = express.Router()
const PostController = require("../controllers/post.controllers")
const multer = require("multer")
const upload = multer({storege:multer.memoryStorage})
const identifire = require("../middleware/auth.middle")


//post api for create post 

postRouter.post("/",upload.single("image"),identifire,PostController.CreatePostController)


//api for featched post 
//Get api/Posts/ [Protected]
postRouter.get("/posts",identifire, PostController.getPostController)


// // Get /api/posts/deatails/:postsID
// // return an deatial about specifiv post with the is also check whther the post belongs to the user that request come from 

 postRouter.get('/deatail/:postId',identifire,PostController.getAllDeatailspostController)


 //creting api for like 
 //prifix  = api/post/like/:postid
 postRouter.post("/like/:postId",identifire,PostController.likePostController)

module.exports = postRouter