const express = require("express")
postRouter = express.Router()

const postRouter = require("../controllers/post.controllers")


//api for featched post 
//Get api/Posts/ [Protected]
postRouter.get("/",postRouter.getPostController)


// Get /api/posts/deatails/:postsID
// return an deatial about specifiv post with the is also check whther thepost belomgs to the user thst rewuest come from 

postRouter.get('/deatsils/:postId',postRouter.getAllDeatailspostController)

module.exports = postRouter