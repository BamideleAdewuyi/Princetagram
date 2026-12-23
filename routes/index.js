const { Router } = require("express");
const router = Router();
const authRouter = require("./auth");
const userRouter = require("./user");
const postRouter = require("./post");
const commentRouter = require("./comment");

router.use("/", authRouter);
router.use("/", userRouter);
router.use("/", postRouter);
router.use("/", commentRouter);

module.exports = router;