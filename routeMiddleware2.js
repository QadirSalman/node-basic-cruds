const express = require("express");
const routeMiddleware = require("./importMiddleware");
const app = express();
const route = express.Router();

route.use(routeMiddleware)

//This is route middleware where we are importing middleware from another file
route.get('/',(req,res)=>{
    res.send("Home Page")
})

app.get('/about',(req,res)=>{
    res.send("About Page")
})
app.use('/',route)
app.listen(4500)