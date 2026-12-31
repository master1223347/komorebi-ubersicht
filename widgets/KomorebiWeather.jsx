import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.weather.v1";
const widgetId = "weather";
const initialData = {"unit": "C", "saved": []};
export const initialState = { data: initialData, position: { x:0, y:0 }, form:null, menu:null, error:'', dragging:false };
function read() {
  try { return JSON.parse(localStorage.getItem(key)) ?? initialData; } catch { return initialData; }
}
let requestVersion = 0;
let automaticRequest = false;
export const init = dispatch => {
  const patch = value => dispatch({type:'PATCH',patch:value});
  patch({data:read(),position:restorePosition(widgetId),now:Date.now()});
  let nextAttempt=0;
  async function refresh() {
    patch({now:Date.now()});
    const data=read();
    if(!data.city || automaticRequest || document.visibilityState==='hidden' || Date.now()<nextAttempt ||
        (data.forecast?.daily?.sunrise && Date.now()-(data.updated||0)<1800000))return;
    const version=++requestVersion;
    automaticRequest=true;
    nextAttempt=Date.now()+900000;
    try {
      const forecast=await bridge({op:'weather',lat:data.city.latitude,lon:data.city.longitude});
      if(version!==requestVersion)return;
      const next={...read(),forecast,updated:Date.now()};
      localStorage.setItem(key,JSON.stringify(next));
      patch({data:next});
    } catch {
      // Keep the last observation available while offline.
    } finally {automaticRequest=false;}
  }
  refresh();
  setInterval(refresh,60000);
};
export const updateState = (event, previous) => event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;
function quote(value) { return "'" + String(value).split("'").join("'" + String.fromCharCode(92) + "''") + "'"; }
async function bridge(request) {
  const bytes=new TextEncoder().encode(JSON.stringify(request));
  let binary=''; for(const byte of bytes) binary+=String.fromCharCode(byte);
  const payload=btoa(binary);
  const result=await run('printf %s '+quote(payload)+' | '+quote('/Users/abhi/.nvm/versions/node/v24.16.0/bin/node')+' '+quote('/Users/abhi/Library/Application Support/Komorebi/foundation/shared/bridge.cjs'));
  const parsed=JSON.parse(result);
  if(!parsed.ok) throw Error(parsed.error);
  return parsed;
}
function perform(promise, done, patch) {
  promise.then(done).catch(error=>patch({error:String(error.message||error)}));
}


function weatherName(code) {
  if(code===0)return 'Clear';
  if(code===1||code===2)return 'Partly cloudy';
  if(code===3)return 'Overcast';
  if(code===45||code===48)return 'Fog';
  if([56,57,66,67].includes(code))return 'Freezing precipitation';
  if([51,53,55].includes(code))return 'Drizzle';
  if([61,63,65].includes(code))return 'Rain';
  if([71,73,75,77].includes(code))return 'Snow';
  if([80,81,82].includes(code))return 'Rain showers';
  if([85,86].includes(code))return 'Snow showers';
  if([95,96,99].includes(code))return 'Thunderstorm';
  return 'Weather unavailable';
}
function weatherMode(code) {
  if(code===0)return 'clear';
  if(code===1||code===2)return 'partly';
  if(code===45||code===48)return 'fog';
  if([71,73,75,77,85,86].includes(code))return 'snow';
  if([95,96,99].includes(code))return 'storm';
  if([56,57,66,67].includes(code))return 'sleet';
  if([51,53,55,61,63,65,80,81,82].includes(code))return 'rain';
  return 'overcast';
}
function isNight(forecast,now) {
  try {
    if(!forecast?.timezone)return forecast?.current?.is_day===0;
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{
      timeZone:forecast.timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
    }).formatToParts(now).map(part=>[part.type,part.value]));
    const day=parts.year+'-'+parts.month+'-'+parts.day;
    const dateTime=day+'T'+parts.hour+':'+parts.minute;
    const index=forecast.daily.time.indexOf(day);
    const sunrise=forecast.daily.sunrise?.[index],sunset=forecast.daily.sunset?.[index];
    if(sunrise&&sunset)return dateTime<sunrise||dateTime>=sunset;
  } catch {}
  return forecast?.current?.is_day===0;
}
function temperature(value,unit) {
  return Number.isFinite(value)?Math.round(unit==='F'?value*9/5+32:value)+'°':'–';
}
const windowColors = {
  rain:['#89A6AF','#AABFC2','#6C8992','#54777B','#547873','#476663','#819EA1','#C5D8D8'],
  clear:['#A9CED3','#D6DBBE','#9BB1AC','#789D93','#78A089','#567F73','#A3BA9A','#E7D7A0'],
  snow:['#A6B9C9','#D7E1E3','#8FA4B4','#738B9D','#B9CBD2','#8FA8B4','#DEE7E5','#F6F5E9'],
  night:['#344B69','#65788D','#50637C','#415B73','#496B70','#3C575D','#65818A','#DECC9C']
};

function WeatherWindow({mode,night,label}) {
  const base=windowColors[mode==='partly'?'clear':mode] || windowColors.rain;
  const palette=night ? windowColors.night.map((color,index)=>mode==='snow' && [4,5,6].includes(index) ? ['#879FAF','#678797','#9FB6C4'][index-4] : color) : base;
  const [sky,haze,mountain,ridge,grass,bush,water,light]=palette;
  const snow=mode==='snow', rain=mode==='rain'||mode==='storm'||mode==='sleet';
  const cloudy=mode!=='clear';
  return <svg className="weather-window" viewBox="0 0 248 93" shapeRendering="crispEdges" role="img" aria-label={'Mountain valley through a window, '+label.toLowerCase() + (night?' at night':'')}>
    <path fill={sky} d="M0 0h248v93H0z"/>
    <path fill={haze} d="M0 20h248v35H0z"/>
    {night && !cloudy ? <g fill={light}><path d="M184 9h7v3h-4v11h5v3h-10v-3h-3V13h5z"/><path d="M25 12h2v2h-2z M62 9h2v2h-2z M126 16h2v2h-2z M220 13h2v2h-2z M154 8h2v2h-2z"/></g>
      : !night && (mode==='clear'||mode==='partly') && <path fill={light} d="M186 10h12v3h4v4h3v8h-3v4h-4v3h-12v-3h-4v-4h-3v-8h3v-4h4z"/>}
    {cloudy && mode!=='fog' && <path className="weather-cloud" fill={night?'#718292':rain?'#B9C9CB':'#EBEDE1'} d="M10 13h12V9h24v4h9v4H10z M102 17h11v-4h22v4h14v4h-47z M207 22h13v-4h16v4h12v4h-41z"/>}
    <path fill={mountain} d="M0 50h7v-5h11v-5h10v-5h11v-5h12v-6h11v-6h10v5h12v6h10v5h12v5h10v5h12v-4h11v-6h11v-5h10v-6h11v-6h11v6h10v5h11v6h10v5h14v6h13v5h8v43H0z"/>
    <path fill={snow?'#E9EFEB':haze} d="M51 24h11v-6h10v5h12v6h10v5H82v-4H70v-4h-9v4H50v4H39v-4h12z M160 23h11v-6h11v6h10v5h11v6h-9v-4h-11v-4h-10v4h-11v4h-12v-5h10z"/>
    <path fill={ridge} d="M0 56h21v-5h19v-4h21v4h21v4h23v-4h17v-5h20v4h18v4h27v-4h17v-3h22v4h22v42H0z"/>
    <path fill={grass} d="M0 62h26v-4h29v4h29v4h32v-3h33v-5h28v4h28v4h43v27H0z"/>
    <path fill={water} d="M134 61h22v2h-12v3h-12v3h10v3h16v3h12v4h-19v4h-24v4h-18v6H77v-6h20v-5h22v-4h19v-3h-13v-4h-10v-3h9v-4h10z"/>
    <path fill={snow?'#F0F3EA':light} opacity=".56" d="M133 67h14v1h-14z M137 73h13v1h-13z M139 80h16v1h-16z M96 89h16v1H96z"/>
    {[{x:20,y:40},{x:38,y:46},{x:204,y:47},{x:223,y:41}].map(({x,y})=><g transform={'translate('+x+' '+y+')'} key={x}><path fill="#635F52" d="M10 14h3v21h-3z"/><path fill={bush} d="M10 0h3v5h4v6h4v5h-5v2h5v5h4v4H0v-4h4v-5h5v-2H4v-5h4V5h2z"/>{snow&&<path fill="#E9EFEB" d="M8 7h7v2H8z M4 14h15v2H4z M3 23h19v2H3z"/>}</g>)}
    <path fill={snow?'#677889':'#625850'} d="M61 65h4v-4h4v-4h4v-4h4v-4h21v4h4v4h4v4h4v4z"/>
    <path fill={snow?'#EEF0E7':'#8F7463'} d="M77 49h21v4h4v4h-6v-2H78v3h-9v-1h4v-4h4z"/>
    <path fill={night?'#83736B':'#B5997F'} d="M66 65h39v15H66z"/>
    <path fill="#665A56" d="M84 68h5v12h-5z"/>
    <path className={night?'night-light':''} fill={night?'#F6C783':rain?'#D7BE92':'#98ADB0'} d="M71 68h9v7h-9z M94 68h7v7h-7z"/>
    <path fill="#827368" d="M75 68h1v7h-1z M97 68h1v7h-1z"/>
    <path fill="#7D6D61" d="M0 82h247v11H0z"/><path fill="#AD8D74" d="M0 83h248v3H0z M21 90h204v1H21z"/>
    <path fill="#A26B54" d="M211 76h18v12h-18z"/><path fill="#B98162" d="M210 75h20v3h-20z M214 78h3v8h-3z"/>
    <path fill="#6F8E7F" d="M218 75V57h2v18z M212 60h7v4h-7z M220 64h9v4h-9z M212 69h8v3h-8z M220 55h5v7h-5z"/>
    {rain && <g className="weather-rain" stroke="#D6E4E4" opacity=".64">{Array.from({length:34},(_,i)=><path key={i} d={'M'+((i*43+7)%248)+' '+((i*23)%79)+'l-3 7'}/>)}</g>}
    {snow && <g className="weather-snow" fill="#F6F5E9">{Array.from({length:37},(_,i)=><rect key={i} x={(i*43+7)%248} y={(i*23)%81} width={i%3?1:2} height={i%3?1:2}/>)}</g>}
    {mode==='fog' && <path className="weather-cloud" fill={night?'#8393A1':'#D9E0D7'} opacity=".52" d="M4 26h92v4h34v5H4z M111 41h133v6H111z M4 56h152v5H4z M80 69h164v5H80z"/>}
    {mode==='storm' && <path className="weather-lightning" fill="#F0DDAA" d="M165 15h8l-6 9h7l-12 14 4-11h-6z"/>}
    <path fill="#624F48" d="M0 0h4v83H0z M244 0h4v83h-4z M0 0h248v3H0z M0 81h248v3H0z"/>
    <path fill="#96715B" d="M121 3h5v79h-5z M4 36h240v4H4z"/>
    <path fill="#BC9475" d="M121 3h2v78h-2z M4 36h240v1H4z"/>
    <path fill="#D0A891" opacity=".72" d="M9 82h29v1H9z M52 82h17v1H52z M140 82h27v1h-27z M199 82h33v1h-33z"/>
    <path fill="#D7BEAE" opacity=".5" d="M122 11h1v13h-1z M122 51h1v18h-1z M38 37h19v1H38z M178 37h26v1h-26z"/>
  </svg>;
}
function WindowIcon({name}) {
  const paths={place:'M8 14s4-4 4-8a4 4 0 0 0-8 0c0 4 4 8 4 8Zm0-6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',forecast:'M3 3h10v10H3z M3 6h10 M6 2v3m4-3v3 M5 9h2m2 0h2',close:'m4 4 8 8m0-8-8 8',refresh:'M4 6a5 5 0 1 1-.2 5M4 3v4h4'};
  return <svg className="window-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}

export const render = (state, dispatch) => {
  const { data, position, menu, error } = state;
  const forecast=data.forecast, current=forecast?.current, unit=data.unit||'C';
  const stale=!!current&&Date.now()-(data.updated||0)>3600000;
  const mode=weatherMode(current?.weather_code),night=isNight(forecast,state.now||Date.now());
  const temp=value=>temperature(value,unit);
  const daily=forecast?.daily, hourly=forecast?.hourly;
  const hours=(hourly?.time||[]).map((time,index)=>({time,index}))
    .filter(({time})=>time>=(current?.time?.slice(0,13)||'')+':00').slice(0,24);
  const cities=[...(state.cities||[]),...(data.saved||[])].filter((city,index,all)=>
    all.findIndex(other=>other.latitude===city.latitude&&other.longitude===city.longitude)===index);
  function patch(value) { dispatch({type:'PATCH',patch:value}); }
  function save(next,extra={}) {
    try {localStorage.setItem(key,JSON.stringify(next));patch({data:next,error:'',...extra});}
    catch {patch({error:'Could not save weather preferences.'});}
  }
  function drag(event) {
    beginDrag(event,position,event.currentTarget.closest('.beyond-window'),(next,active)=>patch({position:next,dragging:active}));
  }
  async function fetchCity(city,select=false) {
    if(!city){patch({menu:'city'});return;}
    const version=++requestVersion;
    automaticRequest=true;
    patch({loading:true,error:''});
    try {
      const forecast=await bridge({op:'weather',lat:city.latitude,lon:city.longitude});
      if(version!==requestVersion)return;
      const latest=read();
      const saved=select?[city,...(latest.saved||[]).filter(item=>item.latitude!==city.latitude||item.longitude!==city.longitude)].slice(0,10):latest.saved;
      save({...latest,city,saved,forecast,updated:Date.now()},{now:Date.now(),...(select?{menu:null}:{}),loading:false});
    } catch (cause) {
      if(version===requestVersion)patch({error:cause.message||'Could not load weather.',loading:false});
    } finally {if(version===requestVersion)automaticRequest=false;}
  }
  function toggle(name){patch({menu:menu===name?null:name,error:''});}
  return <div onKeyDown={event=>{if(event.key==='Escape')patch({menu:null,error:''});}}>
    <section className="beyond-window" data-layout-id={widgetId} style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="window-drag" title="Drag to move" aria-label="Move Beyond the Window" onMouseDown={drag}>⠿</button>}
      <header><div><div className="eyebrow"><span lang="ja">窓辺</span> Weather</div><h1>Beyond the Window</h1></div>
        <button className="location" aria-label="Location options" aria-expanded={menu==='city'} onClick={()=>toggle('city')}><WindowIcon name="place" /></button>
      </header>
      <div className="window-view"><WeatherWindow mode={mode} night={night} label={weatherName(current?.weather_code)} /></div>
      <div className="conditions">
        <strong className="weather-temperature">{temp(current?.temperature_2m)}</strong>
        <div><strong>{state.loading?'Loading weather…':current?weatherName(current.weather_code):'Choose a location'}</strong>
          <span title={data.city?.name}>{data.city?.name || 'Location settings'}{stale?' · Cached':''}</span>
        </div>
        <small>H {temp(daily?.temperature_2m_max?.[0])} · L {temp(daily?.temperature_2m_min?.[0])}</small>
      </div>
      <footer>
        <button className="primary" aria-expanded={menu==='details'} onClick={()=>toggle('details')}><WindowIcon name="forecast" />Forecast</button>
        <button aria-label="Switch temperature units" onClick={()=>save({...read(),unit:unit==='C'?'F':'C'})}>°{unit}</button>
        <button aria-label="Refresh weather" disabled={state.loading} onClick={()=>fetchCity(data.city)}><WindowIcon name="refresh" /></button>
      </footer>
      {menu && <section className="weather-panel" role="region" aria-label={menu==='city'?'Location options':'Forecast'} tabIndex={0} key={menu}>
        <div className="panel-head"><strong>{menu==='city'?'Location':'Forecast'}</strong>
          <button aria-label="Close options" onClick={()=>patch({menu:null,error:''})}><WindowIcon name="close" /></button>
        </div>
        {menu==='city' ? <div>
          <form onSubmit={event=>{
            event.preventDefault();
            const name=state.citySearch?.trim();
            if(name)perform(bridge({op:'weather',action:'city',name}),result=>patch({cities:result.results||[],error:''}),patch);
          }}>
            <label>City<input value={state.citySearch||''} onChange={event=>patch({citySearch:event.target.value})} placeholder="City name"/></label>
            <button className="primary" type="submit">Find</button>
            <button type="button" onClick={()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(
              result=>fetchCity({name:'Current location',latitude:result.coords.latitude,longitude:result.coords.longitude},true),
              ()=>patch({error:'Location unavailable. Search for a city instead.'})):
              patch({error:'Location unavailable.'})}>Use location</button>
          </form>
          <div className="city-results">{cities.map(city=><button key={city.latitude+':'+city.longitude} disabled={state.loading}
            onClick={()=>fetchCity(city,true)}>{[city.name,city.admin1,city.country].filter(Boolean).join(', ')}</button>)}</div>
        </div> : current ? <div>
          <p>Feels {temp(current.apparent_temperature)} · Humidity {current.relative_humidity_2m}%</p>
          <p>Wind {Math.round(current.wind_speed_10m)} km/h · UV {daily?.uv_index_max?.[0]??'–'}</p>
          <strong>Next 24 hours</strong>
          <div className="hourly" aria-label="Hourly forecast" tabIndex={0}>{hours.map(({time,index})=><div key={time}>
            <time>{time.slice(11,16)}</time><b>{temp(hourly.temperature_2m[index])}</b>
            <span>{hourly.precipitation_probability[index]}%</span>
          </div>)}</div>
          <strong>Seven days</strong>
          {(daily?.time||[]).map((date,index)=><div className="forecast-row" key={date}>
            <span>{date.slice(5)}</span><span>{weatherName(daily.weather_code[index])}</span>
            <span>{temp(daily.temperature_2m_min[index])} / {temp(daily.temperature_2m_max[index])}</span>
          </div>)}
        </div> : <p>Choose a location to see the forecast.</p>}
        {error && <p role="alert">{error}</p>}
      </section>}
      {error&&!menu&&<p className="weather-error" role="alert">{error}</p>}
      <style>{`

        .beyond-window{position:absolute;pointer-events:auto;box-sizing:border-box;max-width:100vw;max-height:100vh;color:#354a51;font:11px system-ui,sans-serif;width:272px;height:228px;display:grid;grid-template-rows:33px 93px 39px 23px;gap:5px;padding:10px;border:1px solid #fff0db;border-radius:12px;background:#ece4d5;box-shadow:0 8px 24px #26333d85;overflow:hidden}
        .beyond-window header{display:flex;align-items:center;justify-content:space-between;gap:5px}
        .beyond-window .eyebrow{font-size:8px;font-weight:750;letter-spacing:.15em;text-transform:uppercase;color:#676e70}
        .beyond-window .eyebrow span{margin-right:4px}
        .beyond-window h1{font:normal 22px/1 Georgia,serif;margin:2px 0 0;white-space:nowrap}
        .beyond-window .window-view{border-radius:5px;overflow:hidden;background:#89a6af}
        .beyond-window .weather-window{width:100%;height:93px;display:block}
        .beyond-window .weather-cloud{animation:window-cloud 16s steps(8,end) infinite alternate}
        .beyond-window .weather-rain{animation:window-rain 1.15s steps(5,end) infinite}
        .beyond-window .weather-snow{animation:window-snow 5s steps(10,end) infinite}
        .beyond-window .night-light{animation:window-light 7s steps(2,end) infinite alternate}
        @keyframes window-cloud{
        to{transform:translateX(7px)}}
        @keyframes window-rain{
        to{transform:translate(-4px,9px);opacity:.32}}
        @keyframes window-snow{
        to{transform:translate(3px,11px);opacity:.5}}
        @keyframes window-light{
        to{opacity:.74}}
        .beyond-window .conditions{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px}
        .beyond-window .conditions .weather-temperature{font:normal 31px/.9 Georgia,serif}
        .beyond-window .conditions div{min-width:0;display:grid;gap:1px}
        .beyond-window .conditions div strong{font-size:11px}
        .beyond-window .conditions span,.beyond-window .conditions small{font-size:8px;color:#5b686b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .beyond-window .conditions small{font-variant-numeric:tabular-nums}
        .beyond-window footer{display:flex;gap:5px;padding-bottom:2px}
        .beyond-window footer button:first-child{margin-right:auto}
        .beyond-window button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:5px;background:#d8e0dc;color:inherit;box-shadow:0 2px 0 #a0b2ad;padding:2px 6px;font:650 10px system-ui;cursor:pointer;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s}
        .beyond-window button:hover{background:#cbdad6}
        .beyond-window button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .beyond-window .primary{background:#905e4e;color:#fff1da;box-shadow:0 2px 0 #624f48}
        .beyond-window .primary:hover{background:#a06b57}
        .beyond-window .location{width:23px;height:22px;padding:2px}
        .beyond-window .window-icon{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
        .beyond-window .weather-panel{position:absolute;inset:47px 10px 38px;padding:6px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;background:#f4ebdb;border:1px solid #a8b8b4;border-radius:6px;box-shadow:0 4px 12px #39494e40;animation:window-panel .18s ease-out}
        .beyond-window .panel-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}
        .beyond-window .panel-head button{background:transparent;box-shadow:none;padding:1px 3px}
        .beyond-window .weather-panel p{margin:3px 0;font-size:9px}
        .beyond-window .weather-panel label{display:block;margin:4px 0}
        .beyond-window .weather-panel input{width:100%;border:1px solid #a8b8b4;border-radius:4px;background:#fff5e4;color:inherit;font:inherit;padding:3px 4px}
        .beyond-window .hourly{display:flex;overflow:auto;gap:4px;padding:5px 0}
        .beyond-window .hourly div{min-width:38px;padding:3px 4px;background:#dbe4e1;border-radius:4px;text-align:center;font-size:8px}
        .beyond-window .hourly b,.beyond-window .hourly time{display:block}
        .beyond-window .forecast-row{display:flex;justify-content:space-between;gap:5px;margin:2px 0;padding:2px 3px;background:#e8e3d6;font-size:9px}
        .beyond-window .sample-controls{display:flex;gap:4px;flex-wrap:wrap;margin-top:5px}
        .beyond-window .sample-controls button[aria-pressed=true]{background:#b6cbc5}
        .beyond-window [hidden]{display:none!important}
        .beyond-window button:focus-visible,.beyond-window input:focus-visible{outline:2px solid #905e4e;outline-offset:1px}
        @keyframes window-panel{
        from{opacity:.55;transform:translateY(2px)}}
        @media(prefers-reduced-motion:reduce){
        .beyond-window *{animation:none!important;transition:none!important}}

        .beyond-window *{box-sizing:border-box}
        .beyond-window .window-drag{position:absolute;right:3px;top:1px;z-index:1;padding:0 3px;opacity:.65;cursor:grab;background:transparent;box-shadow:none}
        .beyond-window .city-results{display:flex;flex-wrap:wrap;gap:4px;margin:5px 0}
        .beyond-window .weather-panel form button{margin-right:4px}
        .beyond-window .weather-error{position:absolute;bottom:2px;left:10px;right:10px;margin:0;padding:4px;background:#ece4d5;color:#853f35}
        .beyond-window .weather-lightning{animation:window-storm 8s steps(1,end) infinite}
        @keyframes window-storm{0%,92%,100%{opacity:0}93%,96%{opacity:.8}94%{opacity:.15}}
        @media(prefers-reduced-motion:reduce){.beyond-window .weather-lightning{opacity:.3}}
      `}</style>
    </section>
  </div>;
};
