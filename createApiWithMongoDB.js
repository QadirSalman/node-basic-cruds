const express = require('express')
const dbConnection = require('./mongoEnv')
const app = express()

app.post('/',async (req,res)=>{
    console.log(req.body);
    // let data = await dbConnection()
    // data = await data.insertOne()
    res.send(req.body)
})
app.listen(5000)