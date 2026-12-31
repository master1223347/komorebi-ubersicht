const {execFileSync}=require('node:child_process');
function music(req) {
 const provider=req.provider==='Spotify'?'Spotify':'Music';
 const action=String(req.action||'status');
 if(!['status','play','previous','next','seek','volume','shuffle','repeat','favorite','playlists','playlist'].includes(action)) throw Error('Unsupported action');
 // All executable code is fixed. Values are serialized as data.
 const script=`
 const req=JSON.parse(`+JSON.stringify(JSON.stringify({...req,provider,action}))+`);
 const app=Application(req.provider);
 function result(){
  if(!app.running()) return {available:false,reason:req.provider+' is not running'};
  let track=null;
  try {const t=app.currentTrack(); track={title:t.name(),artist:t.artist(),duration:t.duration()*(req.provider==='Spotify'?0.001:1)};}catch(e){}
  let playing=false;try{playing=app.playerState()==='playing';}catch(e){}
  let position=0,volume=0;try{position=app.playerPosition();volume=app.soundVolume();}catch(e){}
  let shuffle=false,repeat=false;try{shuffle=app.shuffleEnabled();repeat=req.provider==='Spotify'?app.repeating():app.songRepeat()!=='off';}catch(e){}
  let favorite=false;try{if(req.provider==='Music') favorite=app.currentTrack().loved();}catch(e){}
  return {available:true,track,playing,position,volume,shuffle,repeat,favorite};
 }
 if(!app.running()) {
  if(req.action==='play'||req.action==='playlists') app.activate();
  else JSON.stringify(result());
 }
 let out;
 if(!app.running()) out=result();
 else {
  switch(req.action) {
   case 'play': app.playpause();break;
   case 'previous': app.previousTrack();break;
   case 'next': app.nextTrack();break;
   case 'seek': app.playerPosition=Math.max(0,Number(req.value)||0);break;
   case 'volume': app.soundVolume=Math.min(100,Math.max(0,Number(req.value)||0));break;
   case 'shuffle': app.shuffleEnabled=!app.shuffleEnabled();break;
   case 'repeat': if(req.provider==='Spotify')app.repeating=!app.repeating();else app.songRepeat=app.songRepeat()==='off'?'all':'off';break;
   case 'favorite': if(req.provider==='Music')app.currentTrack().loved=!app.currentTrack().loved();else throw Error('Favorite unavailable');break;
   case 'playlists': out={playlists:app.userPlaylists().map(p=>p.name())};break;
   case 'playlist': {const p=app.userPlaylists().filter(p=>p.name()===req.value)[0];if(!p)throw Error('Playlist missing');app.play(p);break;}
  }
  if(!out)out=result();
 }
 JSON.stringify(out);
 `;
 return JSON.parse(execFileSync('/usr/bin/osascript',['-l','JavaScript','-e',script],{encoding:'utf8',timeout:15000}).trim());
}
async function weather(req) {
 let url;
 if(req.action==='city') {
  url=new URL('https://geocoding-api.open-meteo.com/v1/search');url.search=new URLSearchParams({name:String(req.name||''),count:'8',language:'en',format:'json'});
 } else {
  const lat=Number(req.lat),lon=Number(req.lon);
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw Error('Invalid coordinates');
  url=new URL('https://api.open-meteo.com/v1/forecast');
  url.search=new URLSearchParams({latitude:String(lat),longitude:String(lon),timezone:'auto',forecast_days:'7',
   current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m',
   hourly:'temperature_2m,precipitation_probability,weather_code',daily:'weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max,sunrise,sunset'});
 }
 const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
 if(!response.ok) throw Error('Weather service returned '+response.status);
 return await response.json();
}
module.exports={music,weather};
