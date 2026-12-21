const express = require("express");
const app = express();
app.use(express.json())  //middleware

const CookieParser = require("cookie-parser")
app.use(CookieParser())

//routes 
const authRouter = require("../src/routes/auth.routes")
const postRouter = require("../src/routes/post.routes")
const userRouter = require("../src/routes/user.routes")

//prifix for creating api
app.use("/api/auth",authRouter)
//fetched post 
app.use("/api/post",postRouter)
//prifix for follow user
app.use("/api/users",userRouter)
module.exports = app;
