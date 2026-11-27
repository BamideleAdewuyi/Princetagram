const { Router } = require("express");
const postController = require("../controllers/postController");
const passport = require("passport");
const postRouter = Router();

postRouter.post('/post/new', passport.authenticate('jwt', {session: false}), postController.newPostPost);

module.exports = postRouter;