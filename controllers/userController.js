const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateUser = require("../validators/userValidator");
const bcrypt = require("bcryptjs");
const { Style, Avatar } = require("@dicebear/core");
const getAllAvatars = require("../profilePicture/profilePicture");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function userByIdGet(req, res) {
    const userId = Number(req.params.userId);
    const user = await db.findUserById({ userId });
    if (user.id == userId) {
      res.json({ user: user });
    } else {
      res.json({ msg: "Not authorised" });
    }
}

async function userByUserNameGet(req, res) {
  const username = req.params.username;
  const user = await db.findUserByUsername({ username });
  res.json({ user: user });
}

const newUserPost = [
  validateUser,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }
    
    const { username, password, profilePicture } = matchedData(req);
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await db.createNewUser({ username, password: hashedPassword, profilePicture });
    return res.status(201).json({
      msg: "User created successfully"
    });
  })
];

module.exports = {
    userByIdGet,
    userByUserNameGet,
    newUserPost,
};