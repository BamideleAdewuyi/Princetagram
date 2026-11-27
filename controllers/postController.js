const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validatePost = require("../validators/postValidator");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}