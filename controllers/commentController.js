const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateComment = require("../validators/commentValidator");
const bcrypt = require("bcryptjs");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};