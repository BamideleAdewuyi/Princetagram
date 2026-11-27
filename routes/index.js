const { Router } = require("express");
const router = Router();
const authRouter = require("./auth");
const userRouter = require("./user");
const postRouter = require("./post");

router.use("/", authRouter);
router.use("/", userRouter);
router.use("/", postRouter);

module.exports = router;