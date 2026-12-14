const postModel = require("../models/post.model");

async function CreatePostController(req, res) {
  const post = postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: rew.body.user,
  });
  res.status(201).json({
    meassage: "post create Successfully",
    post,
  });
}

async function getPostController(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      meassage: " Unsuthorized Acesss",
    });
  }
  let decoded = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      meassage: " token not found ",
    });
  }

  const userId = decoded.id;
  const posts = await postModel.find({
    user: userId,
  });
  res.status(201).json({
    meassage: "post fetched sucessfully",
    posts,
  });
}

async function getAllDeatailspostController(req, res) {
  const token = req.cookies.token;
  let decoded = null;

  if (!token) {
    return res.status(401).json({
      meassage: "Unauthorized acesss",
    });
  }
  try {
    decoded = jwt.verify(process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      meassage: "invalid token",
    });
  }
  const userID = decoded.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);
  if (!post) {
    return res.status(404).json({
      meassage: "Post not Found",
    });
  }

  const isValidUser = post.user === userID;
  if (!isValidUser) {
    res.status(403).json({
      meassage: "Forbidden  Content ",
    });
  }
  res.status(200).json({
    meassage: "All post fetched Successfully",
    post,
  });
}

module.exports = {
  CreatePostController,
  getPostController,
  getAllDeatailspostController,
};
