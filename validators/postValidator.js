const { body } = require("express-validator");

const missingTextErr = "Cannot post blank post"
const lengthErr = "Post cannot be more than 140 characters"

const validatePost = [
    body("text").trim()
        .isLength({ min: 1 }).withMessage(missingTextErr)
        .isLength({ max: 140 }).withMessage(lengthErr)
];

module.exports = validatePost;