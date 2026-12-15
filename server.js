const http = require('http');
const fs = require('fs');
const path = require('path');
const port = Number(process.env.PORT || 3000);
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml'};
const server = http.createServer((req,res)=>{
  let pathname = decodeURIComponent(req.url.split('?')[0]);
  if(pathname === '/') pathname='/index.html';
  const safe = path.normalize(pathname).replace(/^([.][.][/\\])+/, '');
  const file = path.join(root,safe);
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404,{'content-type':'text/plain'});return res.end('Not found')}
    res.writeHead(200,{'content-type':types[path.extname(file)] || 'application/octet-stream','cache-control':'no-cache'});res.end(data);
  });
});
server.listen(port,'0.0.0.0',()=>console.log(`Block Puzzle Torture listening on ${port}`));
