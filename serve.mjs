import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const routes={'/index.html':'text/html','/app.js':'text/javascript','/style.css':'text/css','/support.html':'text/html','/THREE-LICENSE.txt':'text/plain','/hello.json':'application/json','/listen.json':'application/json'};
const port=Number(process.env.PORT||4173);
createServer(async(req,res)=>{
 const url=req.url.split('?')[0],path=url==='/'?'/index.html':url;
 if(!Object.hasOwn(routes,path)){res.writeHead(404);return res.end()}
 try{
  const content=await readFile(new URL('./site'+path,import.meta.url));
  res.writeHead(200,{'Content-Type':routes[path]+'; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(content);
 }catch{res.writeHead(500);res.end('Run npm run build first.')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
