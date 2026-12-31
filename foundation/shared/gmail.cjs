const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {execFileSync,spawn}=require('node:child_process');
const root=path.join(os.homedir(),'Library/Application Support/Komorebi/post-office');
const accountsFile=path.join(root,'accounts.json'),clientFile=path.join(root,'client.json'),statusFile=path.join(root,'auth-status.json');
const service='Komorebi Gmail';
function load(file,fallback){try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{return fallback;}}
function write(file,obj){fs.mkdirSync(root,{recursive:true,mode:0o700});const tmp=file+'.'+crypto.randomUUID();fs.writeFileSync(tmp,JSON.stringify(obj),{mode:0o600});fs.renameSync(tmp,file);}
function secret(account,value){
 if(value===undefined) return JSON.parse(Buffer.from(execFileSync('/usr/bin/security',['find-generic-password','-s',service,'-a',account,'-w'],{encoding:'utf8'}).trim(),'base64').toString());
 const encoded=Buffer.from(JSON.stringify(value)).toString('base64');
 execFileSync('/usr/bin/security',['-i'],{input:'add-generic-password -U -s "'+service+'" -a "'+account+'" -w "'+encoded+'"\n',stdio:['pipe','ignore','pipe']});
}
async function tokenRequest(params) {
 const response=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams(params),signal:AbortSignal.timeout(15000)});
 const result=await response.json();if(!response.ok)throw Error('Google authorization failed. Reconnect the account.');return result;
}
async function api(token,endpoint,options={}) {
 const response=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/'+endpoint,{...options,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw Error('Gmail returned '+response.status+'. Check the account connection.');
 return await response.json();
}
async function access(account) {
 if(!load(accountsFile,[]).includes(account))throw Error('Account is not connected');
 let t=secret(account);if(t.expires>Date.now()+60000)return t.access_token;
 const client=load(clientFile,{}),next=await tokenRequest({client_id:client.client_id,client_secret:client.client_secret,refresh_token:t.refresh_token,grant_type:'refresh_token'});
 t={...t,...next,expires:Date.now()+next.expires_in*1000};secret(account,t);return t.access_token;
}
function summarize(thread,account) {
 const messages=thread.messages||[],last=messages[messages.length-1]||{},headers=last.payload?.headers||[];
 const header=name=>headers.find(h=>h.name.toLowerCase()===name)?.value||'';
 return {id:thread.id,account,subject:header('subject')||'(No subject)',from:header('from'),snippet:last.snippet||thread.snippet||'',date:Number(last.internalDate||0),
 labels:[...new Set(messages.flatMap(m=>m.labelIds||[]))]};
}
async function gmail(req,choose) {
 if(req.action==='connect'){
  if(!load(clientFile,null)||req.replace){
   const chosen=JSON.parse(fs.readFileSync(choose('file'),'utf8')),client=chosen.installed;
   if(!client?.client_id||!client?.client_secret)throw Error('Choose a Google Desktop app OAuth client JSON file.');
   write(clientFile,{client_id:client.client_id,client_secret:client.client_secret});
  }
  write(statusFile,{state:'pending'});
  const p=spawn(process.execPath,[path.join(__dirname,'gmail-auth.cjs')],{detached:true,stdio:'ignore'});p.unref();
  return {state:'pending'};
 }
 if(req.action==='accounts')return {accounts:load(accountsFile,[]),auth:load(statusFile,{})};
 if(req.action==='disconnect'){
  const account=String(req.account);if(!load(accountsFile,[]).includes(account))throw Error('Unknown account');
  execFileSync('/usr/bin/security',['delete-generic-password','-s',service,'-a',account],{stdio:'ignore'});
  write(accountsFile,load(accountsFile,[]).filter(x=>x!==account));return {};
 }
 const token=await access(req.account);
 if(req.action==='labels')return await api(token,'labels');
 if(req.action==='list'){
  const params=new URLSearchParams({maxResults:'20'});if(req.query)params.set('q',req.query);if(req.label)params.append('labelIds',req.label);if(req.page)params.set('pageToken',req.page);
  const list=await api(token,'threads?'+params);
  const threads=await Promise.all((list.threads||[]).map(t=>api(token,'threads/'+encodeURIComponent(t.id)+'?format=metadata')));
  return {threads:threads.map(t=>summarize(t,req.account)),next:list.nextPageToken};
 }
 if(req.action==='thread'){
  const t=await api(token,'threads/'+encodeURIComponent(req.id)+'?format=full');
  const decodePart=p=>{if(!p)return '';if(p.mimeType==='text/plain'&&p.body?.data)return Buffer.from(p.body.data,'base64url').toString('utf8');return (p.parts||[]).map(decodePart).filter(Boolean).join('\n');};
  return {thread:summarize(t,req.account),messages:(t.messages||[]).map(m=>({text:decodePart(m.payload)||m.snippet||''}))};
 }
 if(req.action==='modify'){
  const changes={read:[[],['UNREAD']],unread:[['UNREAD'],[]],star:[['STARRED'],[]],unstar:[[],['STARRED']],archive:[[],['INBOX']]};
  if(!changes[req.change])throw Error('Unsupported change');
  const [addLabelIds,removeLabelIds]=changes[req.change];
  await api(token,'threads/'+encodeURIComponent(req.id)+'/modify',{method:'POST',body:JSON.stringify({addLabelIds,removeLabelIds})});return {};
 }
 throw Error('Unknown Gmail action');
}
module.exports={gmail,root,accountsFile,clientFile,statusFile,load,write,secret,tokenRequest,api};
