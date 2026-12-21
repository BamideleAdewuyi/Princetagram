const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validatePost = require("../validators/postValidator");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

const newPostPost = [
  validatePost,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }
    
    const authorId = Number(req.user.id);
    const { text } = matchedData(req);
    
    await db.createNewPost({ authorId, text });
    return res.status(201).json({
      msg: "Post created successfully"
    });
  })
];

async function timelineGet(req, res) {
  const userId = Number(req.user.id);
  const timeline = await db.findTimeline({ userId });
  return res.json({ timeline: timeline });
}

async function postsByAuthorIdGet(req, res) {
  const userId = Number(req.user.id);
  const authorId = Number(req.params.authorId);
  const user = await db.findUserById({ userId });
  if (user.friendIds.includes(authorId) || userId == authorId) {
    const profile = await db.findPostsByAuthorId({ authorId });
    return res.json({ profile: profile });
  } else {
    return res.status(403).json({
      msg: "Not authorised"
    });
  }
}

async function postByIdGet(req, res) {
  const postId = Number(req.params.postId);
  const post = await db.findPostById({ postId });
  const userId = Number(req.user.id);
  const user = await db.findUserById({ userId });
  const authorId = Number(post.authorId);
  if (user.friendIds.includes(authorId) || userId == authorId) {
    const post = await db.findPostById({ postId });
    return res.json({ post: post });
  } else {
    return res.status(403).json({
      msg: "Not authorised"
    });
  }
}

module.exports = {
    newPostPost,
    timelineGet,
    postsByAuthorIdGet,
    postByIdGet,
};