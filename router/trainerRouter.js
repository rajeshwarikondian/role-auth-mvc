const express = require("express");
const {
  handleTrainerSignup,
  handleTrainerLogin,
  sendTrainerDetails,
  handleTrainerDeleteAcc,
  handleUpdateTrainerPass,
} = require("../controllers/trainerControllers.js");
const {authentication} = require("../auth/auth.js");

const trainerRouter = express.Router();
trainerRouter.post("/signup", handleTrainerSignup);
trainerRouter.post("/login", handleTrainerLogin);
trainerRouter.get("/", authentication, sendTrainerDetails);
trainerRouter.delete("/delete", authentication, handleTrainerDeleteAcc);
trainerRouter.patch("/update",authentication, handleUpdateTrainerPass);

module.exports = trainerRouter;
