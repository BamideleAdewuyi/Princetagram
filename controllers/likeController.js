const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateLike = require("../validators/likeValidator");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

async function likeByIdsGet(req, res) {
    const authorId = Number(req.user.id);
    const postId = Number(req.params.postId);
    const post = await db.findPostById({ postId });
    const user = await db.findUserById({ userId: authorId });
    const postAuthorId = Number(post.authorId);

    if (user.friendIds.includes(postAuthorId) || authorId == postAuthorId) {
        const like = await db.findLikeByIds({ authorId, postId });
        return res.json ({
            like: like
        })
    } else {
        return res.status(403).json({
            msg: "Not authorised"
        })
    }
}

const newLikePost = [
    validateLike,
    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        
        const authorId = Number(req.user.id)
        const { postId } = matchedData(req);
        
        await db.createNewLike({ authorId, postId });
        return res.status(201).json({
            msg: "Like posted successfully"
        });
    })
];

async function likeDelete(req, res) {
    const userId = Number(req.user.id);
    const postId = Number(req.params.postId);

    const like = await db.findLikeByIds({ authorId: userId, postId });

    if (like) {
        await db.deleteLike({ authorId: userId, postId });
        return res.json({
            msg: "Like deleted"
        })
    } else {
        return res.status(403).json({
            msg: "Not authorised to delete like"
        })
    }
};

module.exports = {
    likeByIdsGet,
    newLikePost,
    likeDelete,
}