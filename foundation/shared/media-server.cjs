const http=require('node:http'),fs=require('node:fs'),crypto=require('node:crypto');
const {registry,status,load,write}=require('./media.cjs');
const token=crypto.randomBytes(32).toString('hex');
let last=Date.now();
const server=http.createServer((req,res)=>{
 const parts=(req.url||'').split('/');
 if(parts.length!==3||parts[1]!==token||!['GET','HEAD'].includes(req.method)){res.writeHead(404).end();return;}
 last=Date.now();
 if(parts[2]==='health'){res.writeHead(200).end('ok');return;}
 const item=load(registry,{})[parts[2]];
 try{
  if(!item||fs.realpathSync(item.path)!==item.path)throw Error();
  const size=fs.statSync(item.path).size;
  const headers={'Content-Type':item.type,'Accept-Ranges':'bytes','Cache-Control':'no-store','Access-Control-Allow-Origin':'*'};
  let start=0,end=size-1,code=200;
  if(req.headers.range){
   const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
   if(!m){res.writeHead(416).end();return;}
   start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),end):end;
   if(start>end||start>=size){res.writeHead(416,{'Content-Range':'bytes */'+size}).end();return;}
   code=206;headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
  }
  headers['Content-Length']=end-start+1;res.writeHead(code,headers);
  if(req.method==='HEAD')res.end();else fs.createReadStream(item.path,{start,end}).on('error',()=>res.destroy()).pipe(res);
 }catch{res.writeHead(404).end();}
});
server.listen(0,'127.0.0.1',()=>write(status,{port:server.address().port,token}));
setInterval(()=>{if(Date.now()-last>900000)server.close(()=>process.exit(0));},60000).unref();
