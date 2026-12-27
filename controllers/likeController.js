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

    const like = await db.findLikeByIds({ authorId, postId });

    return like;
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
        
        const { authorId, postId } = matchedData(req);
        
        await db.createNewLike({ authorId, postId });
        return res.status(201).json({
            msg: "Like posted successfully"
        });
    })
]

module.exports = {
    likeByIdsGet,
    newLikePost,
}