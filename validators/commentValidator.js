const { body } = require("express-validator");
const db = require("../db/queries");

const missingTextErr = "Cannot post blank comment";
const lengthErr = "Comment cannot be more than 140 characters";
const unauthorisedErr = "Not authorised to post comment";
const postDoesNotExistErr = "Post does not exists";

const validateComment = [
    body("text").trim()
        .isLength({ min: 1 }).withMessage(missingTextErr)
        .isLength({ max: 140 }).withMessage(lengthErr),
    body("postId")
        .custom(async (value, { req }) => {
                    const postId = Number(value);
                    const post = await db.findPostById({ postId });
                    if (!post) {
                        throw new Error(postDoesNotExistErr)
                    }
                    const authorId = Number(post.authorId);
                    const userId = Number(req.user.id);
                    const user = await db.findUserById({ userId });
                    if (!user.friendIds.includes(authorId) && userId != authorId) {
                        throw new Error(unauthorisedErr);
                    }
                }),
];

module.exports = validateComment;