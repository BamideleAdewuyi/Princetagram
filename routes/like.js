const { Router } = require("express");
const likeController = require("../controllers/likeController");
const passport = require("passport");
const likeRouter = Router();

likeRouter.post('/like/new', passport.authenticate('jwt', {session: false}), likeController.newLikePost);

module.exports = likeRouter;