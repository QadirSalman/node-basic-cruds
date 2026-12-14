const express = require("express");
const app = express();

const reqFilter = (req,res,next)=>{
    if(!req.query.age){
        res.send("Please insert age")
    }else if(req.query.age<18){
        res.send("18+ only")
    }
    else{
        next()
    }
}

//This is route middleware
app.get('/',reqFilter,(req,res)=>{
    res.send("Home Page")
})

app.get('/about',(req,res)=>{
    res.send("About Page")
})

app.listen(4500)