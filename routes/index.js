const { Router } = require("express");
const router = Router();
const authRouter = require("./auth");
const userRouter = require("./user");
const profilePictureRouter = require("./profilePicture");

router.use("/", authRouter);
router.use("/", profilePictureRouter);
router.use("/", userRouter);

module.exports = router;