const express = require('express')
const path = require('path')
const fs = require('fs');

const app = express()
app.use(express.json()); 
app.use(express.urlencoded())

//routers
const studentRouter = require('./router/studentRouter.js');
const trainerRouter = require('./router/trainerRouter.js');
const infoRouter = require('./router/infoRouter.js');

//api
app.use('/api',studentRouter);
app.use('/api/trainer',trainerRouter)
app.use('/api/info',infoRouter)



app.listen(8000,()=>{
    console.log("server started at http://localhost:8000");
    
})