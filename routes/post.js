const { Router } = require("express");
const postController = require("../controllers/postController");
const passport = require("passport");
const postRouter = Router();

postRouter.get("/posts/:authorId", passport.authenticate('jwt', {session: false}), postController.postsByAuthorIdGet);
postRouter.get('/timeline', passport.authenticate('jwt', {session: false}), postController.timelineGet);
postRouter.get('/post/:postId', passport.authenticate('jwt', {session: false}), postController.postByIdGet);
postRouter.post('/post/new', passport.authenticate('jwt', {session: false}), postController.newPostPost);

module.exports = postRouter;