const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {spawn}=require('node:child_process');
const root=path.join(os.homedir(),'Library/Application Support/Komorebi/cinema');
const registry=path.join(root,'media.json'),status=path.join(root,'server.json');
const types={'.mp4':'video/mp4','.webm':'video/webm','.gif':'image/gif','.webp':'image/webp','.mov':'video/quicktime'};
function load(file,fallback){try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{return fallback;}}
function write(file,data){const tmp=file+'.'+crypto.randomUUID();fs.writeFileSync(tmp,JSON.stringify(data),{mode:0o600});fs.renameSync(tmp,file);}
async function media(req,choose) {
 fs.mkdirSync(root,{recursive:true,mode:0o700});
 if(req.action==='choose'||req.action==='relink') {
  const file=fs.realpathSync(choose('file')),ext=path.extname(file).toLowerCase();
  if(!types[ext]||!fs.statSync(file).isFile())throw Error('Choose an MP4, WebM, MOV, GIF or WebP file');
  const items=load(registry,{}),id=req.action==='relink'&&items[req.id]?req.id:crypto.randomUUID();
  items[id]={path:file,name:path.basename(file),type:types[ext]};write(registry,items);
  return {item:{id,name:items[id].name,type:items[id].type}};
 }
 if(req.action==='remove'){const items=load(registry,{});delete items[req.id];write(registry,items);return {};}
 if(req.action!=='start')throw Error('Unknown media action');
 const items=load(registry,{});if(!items[req.id]||!fs.existsSync(items[req.id].path))throw Error('Media missing. Relink the file.');
 async function alive(s){if(!s)return false;try{return (await fetch('http://127.0.0.1:'+s.port+'/'+s.token+'/health',{signal:AbortSignal.timeout(700)})).ok;}catch{return false;}}
 let s=load(status,null);
 if(!await alive(s)){
  try{fs.unlinkSync(status);}catch{}
  const proc=spawn(process.execPath,[path.join(__dirname,'media-server.cjs')],{detached:true,stdio:'ignore'});proc.unref();
  for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,100));s=load(status,null);if(await alive(s))break;}
  if(!await alive(s))throw Error('Could not start local media playback');
 }
 return {url:'http://127.0.0.1:'+s.port+'/'+s.token+'/'+req.id};
}
module.exports={media,root,registry,status,types,load,write};
