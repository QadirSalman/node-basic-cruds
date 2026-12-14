const express = require('express')
const dbConnection = require('./mongoEnv')
const app = express()

app.get('/',async (req,res)=>{
    let data = await dbConnection()
    data = await data.find().toArray()
    res.send({data})
    // data.forEach(element => {
    // });
    // res.end()
})
app.listen(5000)