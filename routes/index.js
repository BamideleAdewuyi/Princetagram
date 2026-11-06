const { Router } = require("express");
const router = Router();
const authRouter = require("./auth");
const profilePictureRouter = require("./profilePicture");

router.use("/", authRouter);
router.use("/", profilePictureRouter);

module.exports = router;