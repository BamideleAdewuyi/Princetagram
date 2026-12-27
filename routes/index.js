const { Router } = require("express");
const router = Router();
const authRouter = require("./auth");
const userRouter = require("./user");
const postRouter = require("./post");
const commentRouter = require("./comment");
const likeRouter = require("./like");

router.use("/", authRouter);
router.use("/", userRouter);
router.use("/", postRouter);
router.use("/", commentRouter);
router.use("/", likeRouter);

module.exports = router;