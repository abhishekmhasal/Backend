const express = require("express");
const app = express();
app.use(express.json()) //middleware

const CookieParser = require("cookie-parser")
app.use(CookieParser())


const authRouter = require("../src/routes/auth.routes")
const postRouter = require("../src/routes/post.routes")

//api  for user creating 
app.use("/api/auth",authRouter)
//fetched post 
app.use("/api/posts")
module.exports = app;
