import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.music.v1";
const widgetId = "music";
const initialData = {"provider": ""};
export const initialState = { data: initialData, position: { x:0, y:0 }, form:null, menu:null, error:'', dragging:false };
function read() {
  try { return JSON.parse(localStorage.getItem(key)) ?? initialData; } catch { return initialData; }
}
let playbackVersion = 0;
let activeCommands = 0;
let polling = false;
export const init = dispatch => {
  dispatch({ type:'PATCH', patch:{ data:read(), position:restorePosition(widgetId) } });
  async function refresh() {
    const { provider } = read();
    if (!provider || polling || activeCommands || document.visibilityState === 'hidden') return;
    polling = true;
    const version = playbackVersion;
    try {
      const player = await bridge({op:'music',provider,action:'status'});
      if (version === playbackVersion && read().provider === provider) {
        dispatch({type:'PATCH',patch:{player}});
      }
    } catch {
      if (version === playbackVersion && read().provider === provider) {
        dispatch({type:'PATCH',patch:{player:null}});
      }
    } finally { polling = false; }
  }
  refresh();
  setInterval(refresh,3000);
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

function SeaRailArt() {
  return <svg className="sea-rail-art" viewBox="0 0 248 77" shapeRendering="crispEdges" role="img" aria-label="A coral railcar crossing a tidal causeway, with its reflection in the water and a lighthouse in the distance">
    <path fill="#96B7C0" d="M0 0h248v77H0z"/>
    <path fill="#B5CCC9" d="M0 17h248v17H0z"/>
    <path fill="#F2DBA7" d="M186 5h11v3h4v5h3v9h-25v-9h3V8h4z"/>
    <path className="sea-cloud" fill="#E9DFBF" d="M15 10h14V7h20v3h10v3H15z M104 14h13v-3h24v3h11v3h-48z M210 9h15v3h12v2h-27z"/>
    <path fill="#769CA4" d="M0 30h9v-4h11v-4h10v-4h12v4h10v4h15v4h18v-2h10v-4h13v-4h11v4h13v4h13v3h17v-4h16v-4h9v-4h13v4h9v4h13v3h26v8H0z"/>
    <path fill="#608891" d="M0 33h25v-3h24v3h32v2h36v-3h29v2h27v-3h26v3h49v7H0z"/>
    <path fill="#89AFB7" d="M0 36h248v41H0z"/>
    <path fill="#A9CAC8" d="M0 38h248v2H0z M8 43h24v1H8z M190 41h31v1h-31z M192 53h39v1h-39z M27 69h45v1H27z M118 72h65v1h-65z M4 74h27v1H4z"/>
    <path fill="#D1C5A0" d="M182 41h24v1h-24z M177 45h34v1h-34z M181 65h19v1h-19z M174 69h31v1h-31z"/>
    <path fill="#6B9098" d="M0 54h248v3H0z M0 69h19v1H0z M74 73h26v1H74z M212 72h31v1h-31z"/>
    <path fill="#58747B" d="M210 34h30v2h-30z"/><path fill="#EEE0BD" d="M220 21h7v13h-7z"/><path fill="#B66A58" d="M220 24h7v3h-7z M218 20h11v2h-11z M220 17h7v3h-7z"/><path fill="#F3CD82" d="M222 18h3v2h-3z"/>
    <path fill="#7C8582" d="M0 47h248v5H0z"/><path fill="#586A6D" d="M0 48h248v1H0z M0 51h248v1H0z"/><path stroke="#AB9680" strokeDasharray="3 5" strokeWidth="2" d="M0 50h248"/>
    <path fill="#536A72" d="M20 46V21h2v25z M14 22h15v1H14z M16 23h1v3h-1z M27 23h1v3h-1z M162 46V20h2v26z M156 21h15v1h-15z M158 22h1v3h-1z M169 22h1v3h-1z"/>
    <path fill="#6C858A" d="M22 24h30v1H22z M52 25h84v1H52z M136 24h27v1h-27z"/>
    <g className="railcar">
      <path fill="#687F87" opacity=".55" d="M52 55h66v2h7v2H47v-2h5z M50 62h72v2H50z M60 66h48v1H60z"/>
      <path fill="#AC7D75" opacity=".65" d="M49 58h73v3H49z M57 64h55v1H57z"/>
      <path fill="#4C555D" d="M53 47h10v4H53z M109 47h10v4h-10z"/>
      <path fill="#A35650" d="M47 34h73v3h5v4h3v7H46V36h1z"/>
      <path fill="#DA8A72" d="M48 38h77v7H48z"/><path fill="#E9C1A0" d="M49 37h74v5H49z"/>
      <path fill="#6F8587" d="M52 38h9v5h-9z M65 38h9v5h-9z M78 38h9v5h-9z M91 38h9v5h-9z M104 38h9v5h-9z M117 38h5v5h-5z"/>
      <path fill="#536973" d="M52 32h64v2h5v2H47v-2h5z M77 30h18v2H77z"/>
      <path fill="#BD675B" d="M46 45h82v2H46z"/><path fill="#F4D28D" d="M124 44h3v2h-3z"/>
    </g>
    <g className="water-glints" fill="#C6D9D2"><path d="M5 60h32v1H5z M29 65h21v1H29z M128 58h25v1h-25z M145 65h21v1h-21z M217 59h27v1h-27z M207 68h18v1h-18z"/></g>
    <g className="water-glints" fill="#B9C9E3" opacity=".65"><path d="M52 66h30v1H52z M107 73h23v1h-23z M178 69h17v1h-17z M192 60h12v1h-12z"/></g>
    <path fill="#E2D3D9" opacity=".7" d="M22 10h18v1H22z M144 13h11v1h-11z M210 9h19v1h-19z"/>
  </svg>;
}
function RailIcon({name}) {
  const paths={play:'m6 3 7 5-7 5z',pause:'M6 4v8m4-8v8',previous:'M4 3v10m8-10L6 8l6 5z',next:'M12 3v10M4 3l6 5-6 5z',shuffle:'M2 4h2l7 8h3m-3-3 3 3-3 2M2 12h2l2-2m4-4 1-2h3m-3-2 3 2-3 2',repeat:'M3 7V4h10m-2-2 2 2-2 2m2 3v3H3m2-2-2 2 2 2',menu:'M3 4h10M3 8h10M3 12h10',volume:'M3 6h3l3-3v10l-3-3H3z M11 6q2 2 0 4m2-6q4 4 0 8',close:'m4 4 8 8m0-8-8 8'};
  return <svg className="rail-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}

const vinyls = [['ink','Ink'],['amber','Amber'],['sea-glass','Sea Glass'],['rose','Rose']];
function timeLabel(value) {
  const seconds = Math.max(0,Math.floor(Number(value)||0));
  return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
}

export const render = (state, dispatch) => {
  const { data, position, menu, error, player } = state;
  const playing = player?.available === true && player.playing === true;
  const vinyl = vinyls.some(([id])=>id===data.vinyl) ? data.vinyl : 'ink';
  const duration = Math.max(0,Number(player?.track?.duration)||0);
  const elapsed = Math.min(duration,Math.max(0,Number(player?.position)||0));
  function patch(value) { dispatch({type:'PATCH',patch:value}); }
  function save(next, extra={}) {
    try { localStorage.setItem(key,JSON.stringify(next)); patch({data:next,error:'',...extra}); return true; }
    catch { patch({error:'Could not save changes.'}); return false; }
  }
  function drag(event) {
    beginDrag(event,position,event.currentTarget.closest('.sea-railway'),(next,active)=>patch({position:next,dragging:active}));
  }
  async function request(provider, action, value) {
    if (!provider) return;
    const listOnly = action==='playlists';
    const version = listOnly ? playbackVersion : ++playbackVersion;
    if (!listOnly) activeCommands++;
    try {
      const result = await bridge({op:'music',provider,action,value});
      if (read().provider !== provider) return;
      if (listOnly) patch({playlists:result.playlists||[],error:''});
      else if (version === playbackVersion) patch({player:result,error:''});
    } catch (cause) {
      if (read().provider===provider && (listOnly||version===playbackVersion)) {
        patch({error:cause.message||'Playback unavailable.'});
      }
    } finally { if(!listOnly) activeCommands--; }
  }
  function control(action,value) { request(data.provider,action,value); }
  function switchProvider(event) {
    const provider=event.target.value;
    if(!save({...data,provider},{player:null,playlists:[],playlistsOpen:false}))return;
    playbackVersion++;
    if(provider)request(provider,'status');
  }
  function toggleMenu(name) { patch({menu:menu===name?null:name,error:''}); }
  return <div onKeyDown={event=>{if(event.key==='Escape')patch({menu:null,error:''});}}>
    <section className={'sea-railway'+(playing?' playing':'')+(state.hideScene?' scene-hidden':'')} data-layout-id={widgetId}
      style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="rail-drag" onMouseDown={drag} title="Drag to move" aria-label="Move Sea Railway">⠿</button>}
      <header><div><div className="eyebrow"><span lang="ja">海の鉄道</span> Music</div><h1>Sea Railway</h1></div>
        <button className="options" aria-label="Playback options" aria-expanded={menu==='options'} onClick={()=>toggleMenu('options')}><RailIcon name="menu" /></button>
      </header>
      {!state.hideScene && <SeaRailArt />}
      <div className="now-playing">
        <button className="record-picker" aria-label="Choose vinyl" aria-expanded={menu==='vinyl'} onClick={()=>toggleMenu('vinyl')}>
          <span className="record" data-vinyl={vinyl} aria-hidden="true"><span><i /></span></span>
        </button>
        <div className="track-title"><small>{playing?'Now playing':player?.track?'Paused':'Playback'}</small>
          <strong title={player?.track?.title}>{player?.track?.title||'No track'}</strong>
          <span>{player?.track?.artist||player?.reason||(data.provider?'Player unavailable':'Choose a player in options')}</span>
        </div>
      </div>
      <div className="seek"><input type="range" min="0" max={duration||1} value={elapsed} disabled={!duration}
        aria-label="Playback position" onChange={event=>control('seek',Number(event.target.value))}/>
        <div><time>{timeLabel(elapsed)}</time><time>{timeLabel(duration)}</time></div>
      </div>
      <div className="transport">{[['shuffle','Shuffle'],['previous','Previous'],['play',playing?'Pause':'Play'],['next','Next'],['repeat','Repeat']].map(([name,label])=>
        <button key={name} className={name==='play'?'primary':''} aria-label={label} title={label}
          aria-pressed={name==='shuffle'||name==='repeat'?!!player?.[name]:undefined} disabled={!player?.available}
          onClick={()=>control(name)}><RailIcon name={name==='play'&&playing?'pause':name}/></button>)}
      </div>
      <label className="volume"><RailIcon name="volume" /><span>Volume</span><input type="range" min="0" max="100" value={player?.volume||0}
        aria-label="Volume" disabled={!player?.available} onChange={event=>control('volume',Number(event.target.value))}/></label>
      {menu && <section className="rail-options" role="region" aria-label={menu==='vinyl'?'Choose vinyl':'Playback options'} tabIndex={0}>
        <div className="options-head"><strong>{menu==='vinyl'?'Choose vinyl':'Playback options'}</strong>
          <button aria-label="Close options" onClick={()=>patch({menu:null})}><RailIcon name="close" /></button>
        </div>
        <fieldset className="vinyl-options"><legend>Vinyl</legend>{vinyls.map(([id,label])=>
          <button key={id} aria-pressed={vinyl===id} onClick={()=>save({...data,vinyl:id},{menu:menu==='vinyl'?null:menu})}>
            <span className="vinyl-chip" data-vinyl={id} aria-hidden="true" />{label}
          </button>)}
        </fieldset>
        {menu==='options' && <div className="source-options">
          <label>Source<select value={data.provider||''} onChange={switchProvider}>
            <option value="">Choose player</option><option value="Music">Apple Music</option><option value="Spotify">Spotify</option>
          </select></label>
          <div className="option-actions">
            <button onClick={()=>patch({hideScene:!state.hideScene})}>{state.hideScene?'Show scene':'Hide scene'}</button>
            <button disabled={!data.provider} aria-expanded={!!state.playlistsOpen} onClick={()=>{
              patch({playlistsOpen:!state.playlistsOpen});
              if(!state.playlistsOpen)control('playlists');
            }}>Lists</button>
            <button disabled={!player?.available||data.provider!=='Music'} aria-pressed={!!player?.favorite}
              onClick={()=>control('favorite')}>Favorite</button>
          </div>
          {state.playlistsOpen && <div className="option-actions">{(state.playlists||[]).map(name=>
            <button key={name} onClick={()=>control('playlist',name)}>{name}</button>)}</div>}
        </div>}
        {error && <p role="alert">{error}</p>}
      </section>}
      {error && !menu && <p className="rail-error" role="alert">{error}</p>}
      <style>{`

        .sea-railway{position:absolute;pointer-events:auto;box-sizing:border-box;max-width:100vw;max-height:100vh;color:#2e4650;font:11px system-ui,sans-serif;width:272px;height:248px;display:grid;grid-template-rows:30px 77px 36px 21px 28px 14px;gap:3px;padding:10px;border:1px solid #fff3de;border-radius:12px;background:#efe6d6;box-shadow:0 8px 24px #1e2f3b80;overflow:hidden}
        .sea-railway header{display:flex;align-items:center;justify-content:space-between}
        .sea-railway .eyebrow{font-size:8px;font-weight:750;letter-spacing:.15em;text-transform:uppercase;color:#577681}
        .sea-railway .eyebrow span{margin-right:4px}
        .sea-railway h1{font:normal 23px/.98 Georgia,serif;margin:2px 0 0}
        .sea-railway .sea-rail-art{width:100%;height:77px;display:block;border-radius:6px;background:#96b7c0}
        .sea-railway .sea-cloud{animation:sea-sky 15s steps(8,end) infinite alternate}
        .sea-railway .water-glints{animation:sea-glints 5s steps(3,end) infinite alternate}
        .sea-railway .railcar{animation:sea-crossing 10s steps(74,end) infinite;animation-play-state:paused}
        .sea-railway.playing .railcar{animation-play-state:running}
        @keyframes sea-sky{
        to{transform:translateX(6px)}}
        @keyframes sea-glints{
        to{transform:translateX(4px);opacity:.6}}
        @keyframes sea-crossing{
        0%,12%{transform:translateX(0)}
        65%,72%{transform:translateX(224px)}
        72.01%{transform:translateX(-132px)}
        100%{transform:translateX(0)}}
        .sea-railway .now-playing{display:grid;grid-template-columns:35px minmax(0,1fr);align-items:center;gap:7px}
        .sea-railway .record{width:33px;height:33px;display:grid;place-items:center;border-radius:50%;background:#304a55;border:2px solid #4b636b;box-shadow:inset 0 0 0 2px #2c4049,inset 0 0 0 4px #57717b,inset 0 0 0 5px #2c4049;transform-origin:center}
        .sea-railway .record span{width:13px;height:13px;display:grid;place-items:center;background:var(--label);border-radius:50%;border:2px solid var(--label-edge)}
        .sea-railway .record i{width:3px;height:3px;border-radius:50%;background:#304a55}
        .sea-railway .record{position:relative;animation:rail-spin 4.5s linear infinite;animation-play-state:paused;background:var(--disc);border-color:var(--ring);box-shadow:inset 0 0 0 2px var(--groove),inset 0 0 0 4px var(--ring),inset 0 0 0 5px var(--groove)}
        .sea-railway.playing .record{animation-play-state:running}
        .sea-railway .record::after{content:"";position:absolute;top:4px;left:7px;width:8px;height:5px;border-top:2px solid #9ab2b9;border-radius:75% 55% 0 0;transform:rotate(-26deg)}
        .sea-railway .record span{position:relative}
        .sea-railway .record span::after{content:"";position:absolute;top:0;left:1px;width:4px;height:2px;border-radius:1px;background:#fff0c7}
        @keyframes rail-spin{
        to{transform:rotate(360deg)}}
        .sea-railway .track-title{min-width:0;display:grid;gap:0}
        .sea-railway .track-title small{font-size:7px;letter-spacing:.14em;text-transform:uppercase;color:#577681;font-weight:750}
        .sea-railway .track-title strong{font:normal 17px/1.02 Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .sea-railway .track-title span{font-size:8px;color:#536970}
        .sea-railway .seek{display:grid;grid-template-rows:10px 9px;gap:1px}
        .sea-railway .seek div{display:flex;justify-content:space-between;color:#536970;font-size:8px;font-variant-numeric:tabular-nums}
        .sea-railway input[type=range]{width:100%;margin:0;accent-color:#4e7383;height:10px;cursor:pointer}
        .sea-railway button{appearance:none;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:5px;background:#d6e0dc;color:inherit;box-shadow:0 2px 0 #9bafab;padding:2px 6px;font:650 10px system-ui;cursor:pointer;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s}
        .sea-railway button:hover{background:#c7dad7}
        .sea-railway button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .sea-railway .options{background:transparent;box-shadow:none}
        .sea-railway .rail-icon{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
        .sea-railway .transport{display:flex;align-items:center;justify-content:center;gap:8px}
        .sea-railway .transport button{border-radius:50%;width:22px;height:22px;padding:0}
        .sea-railway .transport .primary{width:29px;height:29px;background:#466b7b;color:#fff1d8;box-shadow:0 2px 0 #304b56}
        .sea-railway .transport button[aria-pressed=true]{background:#d9a18c;color:#3c3f44;box-shadow:0 2px 0 #aa6f5e}
        .sea-railway .volume{display:grid;grid-template-columns:13px auto 1fr;align-items:center;gap:5px;padding:0 3px;font-size:8px;color:#536970}
        .sea-railway .volume .rail-icon{width:11px;height:11px}
        .sea-railway .volume input{height:8px}
        .sea-railway .rail-options{position:absolute;inset:45px 10px 10px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:7px;background:#f1e8d5;border:1px solid #a8bcb9;border-radius:6px;box-shadow:0 4px 12px #293e4b40;animation:rail-options-in .18s ease-out}
        .sea-railway .options-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}
        .sea-railway .options-head button{background:transparent;box-shadow:none}
        .sea-railway .rail-options label{display:block;margin:4px 0}
        .sea-railway .rail-options select{margin-left:5px;border:1px solid #a8bcb9;border-radius:4px;background:#fff4df;color:inherit;font:inherit}
        .sea-railway .rail-options button{margin-right:4px}
        .sea-railway .rail-options p{margin:4px 0}
        .sea-railway .record-picker{width:35px;height:35px;padding:1px;border-radius:50%;box-shadow:none;background:transparent}
        .sea-railway .record-picker:hover{background:#d9e0d5}
        .sea-railway .record-picker:active{transform:none}
        .sea-railway [data-vinyl=ink]{--disc:#304a55;--ring:#57717b;--groove:#2c4049;--label:#c58b78;--label-edge:#dfb49a}
        .sea-railway [data-vinyl=amber]{--disc:#a26838;--ring:#d69658;--groove:#8c542c;--label:#ead4a3;--label-edge:#fff0c7}
        .sea-railway [data-vinyl=sea-glass]{--disc:#5c938e;--ring:#99c4b2;--groove:#4a807b;--label:#d9d5a3;--label-edge:#ece4bd}
        .sea-railway [data-vinyl=rose]{--disc:#926776;--ring:#c5949e;--groove:#764d5d;--label:#e8b389;--label-edge:#f1d0a4}
        .sea-railway .vinyl-options{display:grid;grid-template-columns:1fr 1fr;gap:5px;border:0;padding:0 0 4px;margin:0 0 5px}
        .sea-railway .vinyl-options legend{padding:0 0 3px;font-size:9px;color:#536970}
        .sea-railway .vinyl-options button{justify-content:flex-start;gap:4px;margin:0}
        .sea-railway .vinyl-options [aria-pressed=true],.sea-railway #favorite[aria-pressed=true]{background:#d9a18c;box-shadow:0 2px 0 #aa6f5e}
        .sea-railway .vinyl-chip{width:13px;height:13px;border-radius:50%;background:radial-gradient(circle,var(--label) 28%,var(--disc) 30%,var(--disc) 52%,var(--ring) 54%,var(--disc) 70%)}
        .sea-railway [hidden]{display:none!important}
        .sea-railway button:focus-visible,.sea-railway input:focus-visible,.sea-railway select:focus-visible{outline:2px solid #9f6557;outline-offset:1px}
        @keyframes rail-options-in{
        from{opacity:.55;transform:translateY(2px)}}
        @media(prefers-reduced-motion:reduce){
        .sea-railway *{animation:none!important;transition:none!important}}

        .sea-railway *{box-sizing:border-box}
        .sea-railway.scene-hidden{grid-template-rows:30px 56px 22px 34px 16px;align-content:start}
        .sea-railway .rail-drag{position:absolute;z-index:2;right:4px;top:1px;padding:0 3px;opacity:.65;background:transparent;box-shadow:none;cursor:grab}
        .sea-railway button:disabled,.sea-railway input:disabled{opacity:.45;cursor:default}
        .sea-railway .track-title span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .sea-railway .option-actions{display:flex;flex-wrap:wrap;gap:4px;margin:5px 0}
        .sea-railway .option-actions button[aria-pressed=true]{background:#d9a18c}
        .sea-railway .rail-error{position:absolute;bottom:3px;left:10px;right:10px;margin:0;padding:4px;background:#efe6d6;color:#8a463d;border-radius:4px}
      `}</style>
    </section>
  </div>;
};
