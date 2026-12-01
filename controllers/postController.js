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

module.exports = {
    newPostPost,
    timelineGet
};