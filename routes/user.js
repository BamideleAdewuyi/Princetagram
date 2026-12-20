const { Router } = require("express");
const userController = require("../controllers/userController");
const passport = require("passport");
const userRouter = Router();

userRouter.get('/searchUsername/:username', passport.authenticate('jwt', {session: false}), userController.userByUserNameGet);
userRouter.get('/user/:userId', passport.authenticate('jwt', {session: false}), userController.userByIdGet);
userRouter.get('/findOtherUsers', passport.authenticate('jwt', {session: false}), userController.otherUsersGet);
userRouter.get('/friends', passport.authenticate('jwt', {session: false}), userController.friendsGet);

userRouter.post('/user/new', userController.newUserPost);
userRouter.post('/friendRequest', passport.authenticate('jwt', {session: false}), userController.friendRequestPost);
userRouter.post('/acceptRequest', passport.authenticate('jwt', {session: false}), userController.acceptRequestPost);
userRouter.post('/declineRequest', passport.authenticate('jwt', {session: false}), userController.declineRequestPost);
userRouter.post('/cancelRequest', passport.authenticate('jwt', {session: false}), userController.cancelRequestPost);
userRouter.post('/deleteFriend', passport.authenticate('jwt', {session: false}), userController.deleteFriendPost);

module.exports = userRouter;