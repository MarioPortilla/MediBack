import http from "http";
const host ='127.0.0.1';
const port = 3000;

let index =(req,res)=>{
    res.statusCode=200
    res.writeHead(200)
    res.write("Hola mondo! desde 'index' tilde esta aquí")
    res.end()
}

const server = http.createServer((req,res)=>{
    if (req.url=="/") {
        return index(req,res)
    }
    res.writeHead(404)
    res.end(http.STATUS_CODES[404]) 
})

server.listen(port,host,()=>{
    console.log(`servidor corriendo en: http://${host}:${port}`); 
});
