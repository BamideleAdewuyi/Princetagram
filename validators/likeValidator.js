const { body } = require("express-validator");
const db = require("../db/queries");

const userNotFoundErr = "User not found";
const unauthorisedErr = "Not authorised to like post"
const postNotFoundErr = "Post not found";
const alreadyLikedErr = "Already liked";

const validateLike = [
    body("authorId")
        .custom(async value => {
                    const authorId = Number(value);
                    const author = await db.findUserById({ userId: authorId });
                    if (!author) {
                        throw new Error(userNotFoundErr);
                    }
                }),
    body("postId")
        .custom(async (value, { req }) => {
                    const postId = Number(value);
                    const post = await db.findPostById({ postId });
                    if (!post) {
                        throw new Error(postNotFoundErr)
                    }

                    const authorId = Number(post.authorId);
                    const userId = Number(req.user.id);
                    const user = await db.findUserById({ userId });
                    if (!user.friendIds.includes(authorId) && userId != authorId) {
                        throw new Error(unauthorisedErr);
                    }

                    const like = await db.findLikeByIds({ authorId: userId, postId });
                    if (like) {
                        throw new Error(alreadyLikedErr)
                    }
                }),
];

module.exports = validateLike;