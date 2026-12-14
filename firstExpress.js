const express = require('express')
const app = express()

app.get('/',(req,res)=>{
    res.send("Welcome == " + req.query.name)
})
app.get('/about',(req,res)=>{
    res.send("This is about page")
})
app.get('/contact',(req,res)=>{
    res.send("This is contact page")
})
app.get('/help',(req,res)=>{
    res.send("This is help page")
})

app.listen(5000)