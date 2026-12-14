const { name } = require('ejs')
const express = require('express')
const app = express()

app.set('view engine','ejs')

app.get('/',(req,res)=>{
    const data = {
        name:"aqs",
        email:"aqs@gmail.com",
        contact:"0000000",
        languages:['urdu','english','sindhi','xyz'],
    }
    res.render('index',{data})
})

app.get('/about',(req,res)=>{
    res.send("This is about page")
})
app.listen(5000)