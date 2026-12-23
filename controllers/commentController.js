const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateComment = require("../validators/commentValidator");
const bcrypt = require("bcryptjs");