const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
  Caption:{
    type:String,
    default:""
  },
  imgUrl:{
    type:String,
    required: [ true ,"creating an post imgurl is required"]
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users",
    required:[true,"user id is required for creating an post"]
  }
})

const userModel = mongoose.model("posts",postSchema)

module.exports =userModel