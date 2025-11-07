const express = require('express')
const{authentication,authorization} = require('../auth/auth.js');
const { handleAllStudents, handleAllTrainers } = require('../controllers/infoControllers.js');

const infoRouter = express.Router();
infoRouter.get('/allStudents',authentication,authorization("Student"),handleAllStudents)
infoRouter.get('/allTrainers',authentication,authorization("Trainer"),handleAllTrainers)

module.exports = infoRouter;