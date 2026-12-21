const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

async function userFollowController(req, res) {
  const followerusername = req.user.username;
  const followeeusername = req.params.username;

  if (followerusername == followeeusername) {
    return res.status(400).json({
      meassage: " can not follow your self",
    });
  }

  const targetUser = await userModel.findOne({
    username: followeeusername,
  });
  if (!targetUser) {
    return res.status(404).json({
      meassage: "User Not Found",
    });
  }

  const isAlreadyFollowing = await followModel.findOne({
    follower: followerusername,
    followee: followeeusername,
  });
  if (isAlreadyFollowing) {
    return res.status(200).json({
      meassage: ` you are already following ${followeeusername}`,
    });
  }

  const followRecord = await followModel.create({
    follower: followerusername,
    followee: followeeusername,
  });
  res.status(201).json({
    meassage: ` you are now following ${followeeusername}`,
    follow: followRecord,
  });
}

async function unfollowUserController(req, res) {
  const followerusername = req.user.username;
  const followeeusername = req.params.username;

  const isUserFollowing = await followModel.findOne({
    follower: followerusername,
    followee: followeeusername,
  });
  if (!isUserFollowing) {
    res.status(200).json({
      meassage: `you are not following ${followeeusername}`,
    });
  }

  (await followModel.findByIdAndDelete(isUserFollowing._id),
    res.status(200).json({
      meassage: ` you are now unfollowed ${followeeusername}`,
    }));
}
module.exports = { userFollowController, unfollowUserController };
