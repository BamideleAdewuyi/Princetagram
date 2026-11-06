const { Router } = require("express");
const profilePictureController = require("../controllers/profilePictureController");
const profilePictureRouter = Router();

profilePictureRouter.get('/getAllStyles', profilePictureController.allStylesGet);

module.exports = profilePictureRouter;