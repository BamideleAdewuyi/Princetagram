const { Router } = require("express");
const commentController = require("../controllers/commentController");
const passport = require("passport");
const commentRouter = Router();

commentRouter.post('/comment/new', passport.authenticate('jwt', {session: false}), commentController.newCommentPost);

module.exports = commentRouter;