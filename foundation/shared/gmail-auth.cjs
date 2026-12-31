const crypto=require('node:crypto'),http=require('node:http');
const {execFile}=require('node:child_process');
const {accountsFile,clientFile,statusFile,load,write,secret,tokenRequest,api}=require('./gmail.cjs');
const client=load(clientFile,{}),state=crypto.randomBytes(32).toString('hex'),verifier=crypto.randomBytes(48).toString('base64url');
const challenge=crypto.createHash('sha256').update(verifier).digest('base64url');
let redirect;
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(url.pathname!=='/callback'||url.searchParams.get('state')!==state){res.writeHead(400).end('Invalid request');return;}
 try{
  const code=url.searchParams.get('code');if(!code)throw Error();
  const t=await tokenRequest({code,client_id:client.client_id,client_secret:client.client_secret,redirect_uri:redirect,code_verifier:verifier,grant_type:'authorization_code'});
  const profile=await api(t.access_token,'profile'),account=profile.emailAddress;
  if(!account||!/^[^\s"@]+@[^\s"]+$/.test(account))throw Error();
  secret(account,{...t,expires:Date.now()+t.expires_in*1000});
  write(accountsFile,[...new Set([...load(accountsFile,[]),account])]);write(statusFile,{state:'connected'});
  res.writeHead(200,{'Content-Type':'text/plain'}).end('Gmail connected. You can close this tab.');
 }catch{write(statusFile,{state:'error',message:'Authorization failed or was declined. Try connecting again.'});res.writeHead(400).end('Authorization failed.');}
 server.close();clearTimeout(timer);
});
server.listen(0,'127.0.0.1',()=>{
 redirect='http://127.0.0.1:'+server.address().port+'/callback';
 const url=new URL('https://accounts.google.com/o/oauth2/v2/auth');
 url.search=new URLSearchParams({client_id:client.client_id,redirect_uri:redirect,response_type:'code',scope:'https://www.googleapis.com/auth/gmail.modify',access_type:'offline',prompt:'consent select_account',state,code_challenge:challenge,code_challenge_method:'S256'});
 execFile('/usr/bin/open',[url.href],err=>{if(err){write(statusFile,{state:'error',message:'Could not open browser.'});server.close();}});
});
const timer=setTimeout(()=>{write(statusFile,{state:'error',message:'Authorization timed out.'});server.close();},180000);
