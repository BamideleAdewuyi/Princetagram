const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateComment = require("../validators/commentValidator");
const bcrypt = require("bcryptjs");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

const newCommentPost = [
    validateComment,
    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        });
        }
        
        const authorId = Number(req.user.id);
        const { text, postId } = matchedData(req);
        
        await db.createNewComment({ postId, authorId, text });
        return res.status(201).json({
        msg: "Comment posted successfully"
        });
    })
]

module.exports = {
    newCommentPost,
}