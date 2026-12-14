module.exports =  reqFilter = (req,res,next)=>{
    if(!req.query.age){
        res.send("Please insert age")
    }else if(req.query.age<18){
        res.send("18+ only")
    }
    else{
        next()
    }
}