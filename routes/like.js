const { Router } = require("express");
const likeController = require("../controllers/likeController");
const passport = require("passport");
const likeRouter = Router();

likeRouter.get("/like/:postId", passport.authenticate('jwt', {session: false}), likeController.likeByIdsGet);

likeRouter.post('/like/new', passport.authenticate('jwt', {session: false}), likeController.newLikePost);

module.exports = likeRouter;