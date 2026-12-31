import { restorePosition } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = 'inset:0; width:100vw; height:100vh; pointer-events:none;';
export const command = '';
export const refreshFrequency = false;
const key = 'komorebi.cinema.v1';
const poster = '/komorebi-cinema-assets/reference.png';
const initialData = { items:[], frames:[] };
export const initialState = { data:initialData, position:{x:0,y:0}, frameIndex:0, menu:null, error:'', urls:{}, busy:false };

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

let mediaQueue = Promise.resolve();
function resolveMedia(id) {
  const request = mediaQueue.then(() => bridge({op:'media',action:'start',id}));
  mediaQueue = request.catch(() => {});
  return request;
}

export const updateState = (event, state) => {
  if (event.type === 'SOURCE') return {...state, urls:{...state.urls,[event.id]:event.url}};
  return event.type === 'PATCH' ? {...state,...event.patch} : state;
};

export const init = dispatch => {
  let saved = initialData;
  try { saved = JSON.parse(localStorage.getItem(key)) || initialData; } catch {}
  const data = {...saved, items:saved.items || [], frames:(saved.frames || []).map(frame => ({...frame,playing:false}))};
  dispatch({type:'PATCH',patch:{data,position:restorePosition('cinema')}});
  for (const id of new Set(data.frames.map(frame => frame.item).filter(Boolean))) {
    resolveMedia(id).then(result => dispatch({type:'SOURCE',id,url:result.url})).catch(error => {
      dispatch({type:'PATCH',patch:{error:error.message}});
    });
  }
};

const glyphs = {
  previous:'M5 4v12m10-11L8 10l7 5z', next:'M15 4v12M5 5l7 5-7 5z',
  play:'M7 4l9 6-9 6z', pause:'M7 5v10m6-10v10',
  repeat:'M4 8a6 6 0 0 1 10-3l2 2m0-4v4h-4m4 5a6 6 0 0 1-10 3l-2-2m0 4v-4h4',
  shuffle:'M3 5h3l8 10h3m-3-3 3 3-3 3M3 15h3l2-3m4-4 2-3h3m-3-3 3 3-3 3',
  mute:'M3 8h3l4-4v12l-4-4H3zm10 0 4 4m0-4-4 4',
  sound:'M3 8h3l4-4v12l-4-4H3zm10-1a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10',
  settings:'M3 6h5m4 0h5M3 14h9m4 0h1M8 4v4m4 4v4',
  plus:'M10 4v12M4 10h12'
};
function Icon({name}) {
  return <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
    <path d={glyphs[name]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

export const render = (state, dispatch) => {
  const {data,position,menu,error,urls,busy} = state;
  const index = Math.min(state.frameIndex,Math.max(0,data.frames.length-1));
  const frame = data.frames[index];
  const item = data.items.find(clip => clip.id === frame?.item);
  const url = urls[item?.id];
  const isImage = item?.type?.startsWith('image/');
  const mediaId = frame && 'komorebi-cinema-video-'+frame.id;
  const patch = values => dispatch({type:'PATCH',patch:values});
  function save(next, extra={}) {
    try {
      localStorage.setItem(key,JSON.stringify(next));
      patch({data:next,error:'',...extra});
    } catch { patch({error:'Could not save Cinema settings.'}); }
  }
  function update(values, extra) {
    if (frame) save({...data,frames:data.frames.map(f => f.id === frame.id ? {...f,...values} : f)},extra);
  }
  function connected(id) {
    return resolveMedia(id).then(result => {
      dispatch({type:'SOURCE',id,url:result.url});
      return result.url;
    }).catch(error => patch({error:error.message}));
  }
  function select(id) {
    if (!id || id === frame?.item) return;
    update({item:id,playing:false,start:0,end:0});
    if (!urls[id]) connected(id);
  }
  function step(delta, shuffle=false) {
    const others = data.items.filter(clip => clip.id !== item?.id);
    if (!others.length) return;
    const current = data.items.findIndex(clip => clip.id === item?.id);
    const next = shuffle ? others[Math.floor(Math.random()*others.length)] :
      data.items[(current+delta+data.items.length)%data.items.length];
    select(next.id);
  }
  function importClip(relink) {
    if (busy) return;
    patch({busy:true,error:''});
    bridge({op:'media',action:relink?'relink':'choose',id:relink}).then(({item:clip}) => {
      const next = relink ? {...data,items:data.items.map(old => old.id === relink ? clip : old)} : {
        items:[...data.items,clip],
        frames:[...data.frames,{id:Date.now().toString(36),item:clip.id,muted:true,playing:false}]
      };
      save(next,{menu:relink?'library':null,frameIndex:relink?index:next.frames.length-1});
      return connected(clip.id);
    }).catch(error => patch({error:error.message})).finally(() => patch({busy:false}));
  }
  function removeClip(clip) {
    if (data.frames.some(f => f.item === clip.id)) {
      patch({error:'Remove or switch the frames using this clip first.'});
      return;
    }
    patch({busy:true});
    bridge({op:'media',action:'remove',id:clip.id})
      .then(() => save({...data,items:data.items.filter(old => old.id !== clip.id)}))
      .catch(error => patch({error:error.message})).finally(() => patch({busy:false}));
  }
  function togglePlayback() {
    const video = document.getElementById(mediaId);
    if (!video) { if (item && !isImage) connected(item.id); return; }
    if (!video.paused) video.pause();
    else {
      if (video.ended || (frame.end>0 && video.currentTime>=frame.end)) video.currentTime=Number(frame.start)||0;
      video.play().catch(() => patch({error:'Playback could not start. Try relinking the clip.'}));
    }
  }
  function setPoint(which,value) {
    const seconds = Math.max(0,Number(value)||0);
    const length = document.getElementById(mediaId)?.duration;
    const start = which === 'start' ? seconds : Number(frame.start)||0;
    const end = which === 'end' ? seconds : Number(frame.end)||0;
    if ((end && end <= start) || (Number.isFinite(length) && (start >= length || end > length))) {
      patch({error:'Use an end after the start and within the clip duration.'});
      return;
    }
    update({[which]:seconds});
  }
  function icon(name,label,action,disabled=false,pressed) {
    return <button type="button" title={label} aria-label={label} aria-pressed={pressed}
      disabled={disabled || busy} onClick={action}><Icon name={name}/></button>;
  }
  const showPoster = !url;
  const style = frame?.style || 'wood';
  return <section data-layout-id="cinema" className={'komorebi-cinema frame-'+style}
    style={{left:position.x,top:position.y}} tabIndex="0" aria-label="Cinema"
    onKeyDown={event=>{if(event.key==='Escape'){patch({menu:null,error:''});event.currentTarget.focus();}}}>
    <div className="cinema-screen">
      {showPoster ? <img src={poster} alt="Cinema reference still, a train beneath a sunset sky"/> :
        isImage ? <img key={item.id} src={url} alt={item.name} className={frame.crop?'crop':''}
          onError={()=>patch({error:'This image could not load. Try relinking the clip.'})}/> :
        <video id={mediaId} key={frame.id+'-'+item.id} src={url} preload="metadata" playsInline
          className={frame.crop?'crop':''} muted={frame.muted!==false}
          onLoadedMetadata={event=>{
            const video=event.currentTarget;
            video.playbackRate=frame.speed||1;
            video.volume=frame.volume ?? 1;
            if (frame.start>0 && frame.start<video.duration) video.currentTime=frame.start;
          }}
          onPlay={()=>update({playing:true})} onPause={()=>update({playing:false})}
          onTimeUpdate={event=>{
            const video=event.currentTarget;
            if (Number(frame.end)>(Number(frame.start)||0) && video.currentTime>=frame.end) {
              if (frame.repeat!==false) video.currentTime=Number(frame.start)||0;
              else video.pause();
            }
          }}
          onEnded={event=>{
            const video=event.currentTarget;
            if (frame.repeat!==false) {
              video.currentTime=Number(frame.start)||0;
              video.play().catch(()=>patch({error:'Could not restart playback.'}));
            } else update({playing:false});
          }}
          onError={()=>patch({error:'This codec or file is unavailable. Try relinking or importing a supported clip.'})}/>}
      {!menu && <div className={'cinema-overlay'+(error?' has-error':'')}>
        <div className="cinema-caption">
          <div><strong>{item ? item.name.replace(/\.[^.]+$/,'') : 'The sixth station'}</strong>
            <small>{error || (item ? (isImage?'Animated image':'Local clip') : 'Spirited Away · Reference still')}</small></div>
          {frame && icon(frame.muted===false?'sound':'mute',frame.muted===false?'Mute':'Unmute',()=>update({muted:frame.muted===false}),!item||isImage)}
        </div>
        <div className="cinema-transport">
          {icon('previous','Previous clip',()=>step(-1),!frame||data.items.length<2)}
          {icon(frame?.playing?'pause':'play',frame?.playing?'Pause':'Play clip',togglePlayback,!item||isImage)}
          {icon('next','Next clip',()=>step(1),!frame||data.items.length<2)}
          {icon('repeat','Repeat',()=>update({repeat:frame.repeat===false}),!item||isImage,!!frame && frame.repeat!==false)}
          {icon('shuffle','Shuffle',()=>step(1,true),!frame||data.items.length<2)}
          <span className="cinema-spacer"/>
          {icon('plus','Import local clip',()=>importClip())}
          {icon('settings','Cinema options',()=>patch({menu:'settings',error:''}))}
        </div>
      </div>}
      {menu && <div className="cinema-sheet" aria-label="Cinema options">
        <div className="cinema-sheet-bar">
          <button onClick={()=>patch({menu:'settings'})} aria-pressed={menu==='settings'}>Settings</button>
          <button onClick={()=>patch({menu:'library'})} aria-pressed={menu==='library'}>Library</button>
          <span className="cinema-spacer"/>
          <button aria-label="Close Cinema options" onClick={()=>patch({menu:null,error:''})}>×</button>
        </div>
        <div className="cinema-sheet-body">
          {error && <p role="alert">{error}</p>}
          {menu==='library' ? <div>
            <button disabled={busy} onClick={()=>importClip()}>+ Import clip</button>
            {data.items.map(clip=><div className="cinema-library-row" key={clip.id}>
              <button disabled={busy || !frame || frame.item===clip.id} title={clip.name} onClick={()=>select(clip.id)}>{clip.name}</button>
              <button disabled={busy} onClick={()=>importClip(clip.id)}>Relink</button>
              <button disabled={busy} onClick={()=>removeClip(clip)}>Remove</button>
            </div>)}
          </div> : <div>
            <div className="cinema-library-row">
              <button disabled={busy} onClick={()=>importClip()}>+ Import clip</button>
              <button disabled={busy || !data.items.length} onClick={()=>save({...data,
                frames:[...data.frames,{id:Date.now().toString(36),item:item?.id || data.items[0].id,muted:true,playing:false}]
              },{frameIndex:data.frames.length})}>+ Frame</button>
            </div>
            {frame && <fieldset disabled={busy}>
              {data.frames.length>1 && <label>Active frame<select value={index} onChange={event=>update({playing:false}, {frameIndex:Number(event.target.value)})}>
                {data.frames.map((f,i)=><option value={i} key={f.id}>Frame {i+1}</option>)}
              </select></label>}
              <label>Clip<select value={frame.item||''} onChange={event=>select(event.target.value)}>
                {data.items.map(clip=><option value={clip.id} key={clip.id}>{clip.name}</option>)}
              </select></label>
              <label>Frame finish<select value={style} onChange={event=>update({style:event.target.value})}>
                {['wood','cream','charcoal','none'].map(value=><option key={value}>{value}</option>)}
              </select></label>
              <label><input type="checkbox" checked={!!frame.crop} onChange={event=>update({crop:event.target.checked})}/> Fill frame</label>
              {!isImage && <div>
                <label>Speed<select value={frame.speed||1} onChange={event=>{
                  const speed=Number(event.target.value),video=document.getElementById(mediaId);
                  if (video) video.playbackRate=speed;
                  update({speed});
                }}>{[.5,1,1.5,2].map(value=><option key={value} value={value}>{value}×</option>)}</select></label>
                <label>Volume<input type="range" min="0" max="1" step=".05" value={frame.volume??1} onChange={event=>{
                  const volume=Number(event.target.value),video=document.getElementById(mediaId);
                  if (video) video.volume=volume;
                  update({volume});
                }}/></label>
                {['start','end'].map(which=><label key={which}>Loop {which} (seconds)
                  <input type="number" min="0" step=".1" key={frame.id+which+(frame[which]||0)}
                    defaultValue={frame[which]||0} onBlur={event=>setPoint(which,event.target.value)}
                    onKeyDown={event=>{if(event.key==='Enter')event.currentTarget.blur();}}/>
                </label>)}
              </div>}
              <button onClick={()=>save({...data,frames:data.frames.filter(f=>f.id!==frame.id)})}>Remove frame</button>
            </fieldset>}
          </div>}
        </div>
      </div>}
    </div>
    <style>{styles}</style>
  </section>;
};

const styles = `
  section.komorebi-cinema[data-layout-id="cinema"] {
    position:absolute; pointer-events:auto; box-sizing:border-box; width:288px; height:168px;
    padding:6px; border:1px solid #7d624a; border-radius:10px; overflow:hidden;
    background:#a88b68 linear-gradient(150deg,#c8ab80,#a08360 52%,#8d6f51)!important;
    color:#fff0d5!important; font:12px/1.25 system-ui,sans-serif;
    box-shadow:inset 0 1px 0 #fff0c78c,inset 0 -1px 0 #4f3a30a0,0 4px 9px #231c2f6b!important;
  }
  section.komorebi-cinema.frame-cream[data-layout-id="cinema"] {background:#dfcba8!important;border-color:#bda785!important}
  section.komorebi-cinema.frame-charcoal[data-layout-id="cinema"] {background:#434247!important;border-color:#605957!important}
  section.komorebi-cinema.frame-none[data-layout-id="cinema"] {padding:0;border-color:transparent!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
  .komorebi-cinema .cinema-screen {position:relative;width:100%;height:100%;overflow:hidden;border-radius:5px;background:#202725;box-shadow:0 0 0 2px #342f2a99}
  .komorebi-cinema.frame-none .cinema-screen {box-shadow:none}
  .komorebi-cinema .cinema-screen > :is(img,video) {display:block;width:100%;height:100%;object-fit:contain}
  .komorebi-cinema .cinema-screen > .crop {object-fit:cover}
  .komorebi-cinema .cinema-overlay {
    position:absolute; inset:auto 0 0; opacity:0; pointer-events:none; transform:translateY(4px);
    transition:opacity .18s ease,transform .18s ease;
  }
  .komorebi-cinema:hover .cinema-overlay,.komorebi-cinema:has(:focus-visible) .cinema-overlay,.komorebi-cinema:focus-visible .cinema-overlay {opacity:1;pointer-events:auto;transform:translateY(0)}
  .komorebi-cinema .cinema-caption {display:flex;align-items:center;justify-content:space-between;gap:6px;padding:13px 7px 5px;background:linear-gradient(transparent,#1e2825f2 33%)}
  .komorebi-cinema .cinema-caption > div {min-width:0}
  .komorebi-cinema .cinema-caption strong {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
  .komorebi-cinema .cinema-caption small {display:block;color:#e0d2b5;font-size:10px}
  .komorebi-cinema .cinema-transport,.komorebi-cinema .cinema-sheet-bar {
    display:flex;align-items:center;gap:3px;padding:3px 5px;background:#775d45;
  }
  .komorebi-cinema .cinema-spacer {flex:1}
  .komorebi-cinema button,.komorebi-cinema select,.komorebi-cinema input {
    font:inherit;color:inherit;border:1px solid #ddc39a37;border-radius:4px;background:#352f2a;padding:3px 5px;
  }
  .komorebi-cinema button {cursor:pointer;transition:background .15s,translate .15s}
  .komorebi-cinema :is(.cinema-transport,.cinema-caption) button {display:grid;place-items:center;background:transparent;border-color:transparent;padding:3px;min-width:24px}
  .komorebi-cinema button:hover:not(:disabled),.komorebi-cinema button[aria-pressed=true] {background:#b29a6b45}
  .komorebi-cinema button:active:not(:disabled) {translate:0 1px}
  .komorebi-cinema button:disabled {opacity:.4;cursor:default}
  .komorebi-cinema :focus-visible {outline:1px solid #ffe6a6;outline-offset:-1px}
  .komorebi-cinema .cinema-sheet {position:absolute;inset:0;display:flex;flex-direction:column;background:#252e2a}
  .komorebi-cinema .cinema-sheet-body {min-height:0;overflow:auto;scrollbar-width:thin;padding:6px}
  .komorebi-cinema .cinema-sheet fieldset {margin:5px 0 0;padding:0;border:0;min-width:0}
  .komorebi-cinema .cinema-sheet label,.komorebi-cinema .cinema-library-row {display:flex;align-items:center;gap:5px;margin:4px 0}
  .komorebi-cinema .cinema-sheet select,.komorebi-cinema .cinema-sheet input:not([type=checkbox]) {margin-left:auto;width:54%;min-width:0}
  .komorebi-cinema .cinema-library-row button:first-child {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .komorebi-cinema [role=alert] {color:#ffd3a9;margin:0 0 5px}
  @media(prefers-reduced-motion:reduce) {.komorebi-cinema * {transition:none!important}}
`;
