const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const likeModel = require("../models/like.model");

const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function CreatePostController(req, res) {
  console.log(req.body, req.file);
  console.log("File", req.file);

  const file = await imageKit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
  });

  const post = await postModel.create({
    Caption: req.body.Caption,
    imgUrl: file.url,
    user: req.user.id,
  });
  res.status(201).json({
    meassage: "post create Successfully",
    post,
  });
}

async function getPostController(req, res) {
  const userId = req.user.id;
  const posts = await postModel.find({
    user: userId,
  });
  res.status(201).json({
    meassage: "post fetched sucessfully",
    posts,
  });
}

async function getAllDeatailspostController(req, res) {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);
  if (!post) {
    return res.status(404).json({
      meassage: "Post not Found",
    });
  }

  const isValidUser = post.user.toString() === userId;
  if (!isValidUser) {
    res.status(403).json({ meassage: "Forbidden  Content " });
  }
  res.status(200).json({
    meassage: "All post fetched Successfully",
    post,
  });
}

async function likePostController(req, res) {
  const username = req.user.username;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      meassage: " post not Found",
    });
  }
  const like = await likeModel.create({
    post: postId,
    user: username,
  });
  res.status(200).json({
    meassage: "post liked successfully",
    like,
  });
}
module.exports = {
  CreatePostController,
  getPostController,
  getAllDeatailspostController,
  likePostController,
};
