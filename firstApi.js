const http = require("http");
const data = require("./getData");
const func = (req,resp)=>{
    resp.writeHead(200,{'Content-Type':'application\json'});
    resp.write(JSON.stringify(data));
    resp.end()
}
http.createServer(func).listen(4500)