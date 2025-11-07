const express = require('express')
const studentRouter = express.Router(); 


const {authentication, authorization} = require('../auth/auth.js');
const {handleStudSignup, handleStudLogin,handleStudDeleteAcc,handleUpdatePass, sendStudDetails, handleAllStudents} = require('../controllers/studentControllers.js');

studentRouter.post('/signup',handleStudSignup)
studentRouter.post('/login',handleStudLogin);
studentRouter.get('/',authentication,sendStudDetails)
studentRouter.delete('/delete',authentication,handleStudDeleteAcc)
studentRouter.patch('/update',authentication,handleUpdatePass)


module.exports = studentRouter;