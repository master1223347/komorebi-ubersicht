import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.study.v1";
const widgetId = "study";
const initialData = {"pins": [], "recent": []};
export const initialState = { data: initialData, position: { x:0, y:0 }, form:null, menu:null, error:'', dragging:false };
function read() {
  try { return JSON.parse(localStorage.getItem(key)) ?? initialData; } catch { return initialData; }
}
export const init = dispatch => {
  dispatch({ type:'PATCH', patch:{ data:read(), position:restorePosition(widgetId) } });
  listing().then(r=>dispatch({type:'PATCH',patch:{entries:r.entries,folder:''}})).catch(()=>{});
};
export const updateState = (event, previous) => event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;
function uid() { return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2); }
function quote(value) { return "'" + String(value).split("'").join("'" + String.fromCharCode(92) + "''") + "'"; }
function openUrl(value) {
  try {
    const url = new URL(value);
    if (!['https:','http:'].includes(url.protocol)) return;
    run('open '+quote(url.href)).catch(()=>{});
  } catch {}
}
function ReadingRoom() {
  const books = [
    [15,12,5,17,'#896679'],[21,10,5,19,'#788D89'],[27,15,6,14,'#BD9071'],[34,11,4,18,'#AD775E'],[39,13,7,16,'#718B94'],[47,9,5,20,'#D0B580'],[53,14,5,15,'#967881'],[60,12,4,17,'#B2936E'],
    [15,38,5,13,'#BD9874'],[21,34,7,17,'#7C9184'],[29,36,4,15,'#BD7760'],[34,33,6,18,'#AF9690'],[41,37,5,14,'#7897A0'],[47,35,6,16,'#D1AF75'],[54,32,4,19,'#8A6470'],[59,38,5,13,'#A18766']
  ];
  return <svg className="reading-room" viewBox="0 0 264 66" shapeRendering="crispEdges" role="img" aria-label="A reading room with walnut shelves, an open book, and a brass lamp beside a rainy window">
    <path fill="#8F6A59" d="M0 0h264v66H0z"/><path fill="#A67F68" d="M0 0h264v55H0z"/>
    <path fill="#97705D" d="M1 10h263v1H1z M1 24h263v1H1z M1 38h263v1H1z M1 52h263v1H1z"/>
    <path fill="#674C47" d="M10 5h59v51H10z"/><path fill="#4E3C3C" d="M14 8h51v45H14z"/>
    {books.map(([x,y,w,h,color])=><g key={x+':'+y}><rect x={x} y={y} width={w} height={h} fill={color}/><rect x={x+1} y={y+2} width="1" height={h-4} fill="#E8CFAB" opacity=".5"/><rect x={x} y={y+h-4} width={w} height="1" fill="#E2C69D" opacity=".75"/></g>)}
    <path fill="#946E59" d="M11 6h56v2H11z M12 29h55v3H12z M12 51h55v3H12z"/>
    <path fill="#6C504B" d="M104 5h62v43h-62z"/><path fill="#819CA5" d="M108 9h54v34h-54z"/>
    <path fill="#ADC1BE" d="M108 9h54v13h-54z"/><path fill="#BBCACC" d="M113 14h14v2h-14z M144 16h13v2h-13z"/>
    <path fill="#6E8E90" d="M108 36h5v-4h5v-4h5v-4h5v4h5v4h5v3h5v-5h5v-5h5v4h5v4h4v10h-54z"/>
    <path fill="#4F6D75" d="M108 40h12v-3h15v2h10v-3h17v7h-54z"/>
    <g className="window-rain" stroke="#D6E2DC" opacity=".56"><path d="M113 14l-2 4m9 2-2 4m9 3-2 4m23-20-2 5m7 7-2 4m8 4-2 4m-44-7-2 4m33-14-2 5"/></g>
    <path fill="#BD9475" d="M133 8h3v36h-3z M107 25h56v3h-56z M102 45h66v4h-66z"/>
    <path fill="#79584A" d="M0 56h264v10H0z"/><path fill="#BD9876" d="M0 55h264v3H0z M1 62h30v1H1z M40 64h37v1H40z M165 62h32v1h-32z M219 64h33v1h-33z"/>
    <path fill="#654841" d="M86 51h151v5H86z M94 54h5v12h-5z M223 54h5v12h-5z"/>
    <path fill="#C09774" d="M85 49h153v3H85z"/>
    <path fill="#79514F" d="M122 49h47v2h-47z"/><path fill="#F3DFC0" d="M124 44h14v1h8v4h-22z M147 45h7v-1h13v5h-20z"/><path fill="#C5AA85" d="M145 45h2v5h-2z M128 46h12v1h-12z M152 46h11v1h-11z"/>
    <path fill="#6B5444" d="M192 34h3v13h-3z M185 47h17v3h-17z"/><path fill="#CFAD70" d="M183 23h20v4h2v5h3v4h-30v-4h3v-5h2z"/>
    <path className="lamp-edge" fill="#F3D28B" d="M179 34h28v2h-28z M184 24h18v2h-18z"/>
    <path fill="#556F62" d="M219 44V28h2v16z M213 35h7v3h-7z M221 31h7v3h-7z M222 38h8v3h-8z M215 28h4v4h-4z"/>
    <path fill="#9C5E49" d="M214 42h14v8h-14z"/><path fill="#C28666" d="M213 42h16v2h-16z M216 45h3v4h-3z"/>
    <path fill="#BC9B77" d="M92 44h13v5H92z"/><path fill="#8B6271" d="M91 43h15v2H91z M91 48h15v1H91z"/>
    <path fill="#E4BF9F" opacity=".76" d="M177 50h24v1h-24z M100 51h16v1h-16z M187 31h12v1h-12z"/>
    <path fill="#D9C2C8" d="M17 14h1v7h-1z M28 14h2v1h-2z M43 17h1v6h-1z M58 16h2v1h-2z"/>
    <path fill="#FFF1D3" opacity=".55" d="M110 19h6v1h-6z M148 30h8v1h-8z"/>
  </svg>;
}

function StudyIcon({name}) {
  const paths={plus:'M8 3v10M3 8h10',search:'M10 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 3 4 4',book:'M4 2h8v11H5a2 2 0 0 0 0 2h7 M4 2v11m2-8h4m-4 3h4',back:'m9 3-5 5 5 5 M4 8h9',close:'m4 4 8 8m0-8-8 8',file:'M4 2h6l3 3v9H4z M10 2v4h3 M6 9h5m-5 2h4'};
  return <svg className="study-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}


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

function listing(path='') { return bridge({op:'list',path}); }
function join(folder,name) { return [folder,name].filter(Boolean).join('/'); }
function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^ )]+\)|\$[^$]+\$)/g).map((part,i)=>{
    if(part.startsWith('**')&&part.endsWith('**')) return <strong key={i}>{part.slice(2,-2)}</strong>;
    if(part.startsWith('`')&&part.endsWith('`')) return <code key={i}>{part.slice(1,-1)}</code>;
    const link=part.match(/^\[([^\]]+)\]\((https?:\/\/[^ )]+)\)$/);
    if(link) return <button key={i} onClick={()=>openUrl(link[2])}>{link[1]} ↗</button>;
    if(part.startsWith('$')&&part.endsWith('$')) return <span key={i} style={{fontFamily:'serif',fontStyle:'italic'}}>{part.slice(1,-1).replace(/\\(alpha|beta|gamma|theta|pi|times|sum|sqrt)/g,(_,v)=>({alpha:'α',beta:'β',gamma:'γ',theta:'θ',pi:'π',times:'×',sum:'∑',sqrt:'√'})[v])}</span>;
    return part;
  });
}
function Reader({text,path,images,onImage}) {
  let code=false, lines=[];
  for(const line of text.split('\n')) {
    if(line.startsWith('```')) {code=!code;continue;}
    if(code) {lines.push(<pre key={lines.length} style={{whiteSpace:'pre-wrap',margin:0}}>{line}</pre>);continue;}
    const image=line.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
    if(image) { const location=join(path.split('/').slice(0,-1).join('/'),decodeURIComponent(image[2])); lines.push(<div key={lines.length}>{images[location]?<img style={{maxWidth:'100%'}} src={images[location]} alt={image[1]}/>:<button onClick={()=>onImage(location)}>Load image · {image[1]||image[2]}</button>}</div>);continue; }
    const heading=line.match(/^(#{1,6})\s+(.*)/);
    lines.push(heading?<h3 key={lines.length}>{inline(heading[2])}</h3>:<div key={lines.length} style={{minHeight:'1em'}}>{inline(line)}</div>);
  }
  return <div style={{overflowWrap:'anywhere'}}>{lines}</div>;
}


export const render = (state, dispatch) => {
  const { data, position, form, menu, error, dragging } = state;
  function patch(value) { dispatch({ type:'PATCH', patch:value }); }
  function save(next, extra={}) {
    try { localStorage.setItem(key,JSON.stringify(next)); patch({ data:next, form:null, menu:null, error:'', ...extra }); }
    catch { patch({ error:'Could not save changes.' }); }
  }
  function change(value) { patch({ form:{ ...form, ...value } }); }
  function drag(event) {
    beginDrag(event,position,event.currentTarget.closest('.study-panel'),(next,active)=>patch({position:next,dragging:active}));
  }

const folder=state.folder||'';
function navigate(folder) {
  patch({folder,search:'',menu:null});
  perform(listing(folder),r=>patch({entries:r.entries}),patch);
}
function openFile(path) {
  perform(bridge({op:'read',path}),r=>{
    const next={...data,recent:[path,...(data.recent||[]).filter(p=>p!==path)].slice(0,20)};
    save(next,{document:{path,text:r.text,revision:r.revision},view:'reader',editing:false,dirty:false});
  },patch);
}


  const view = state.view || 'library';
  const recent = [...new Set([...(data.pins || []), ...(data.recent || [])])];
  const entries = state.entries || [];
  function showView(next) { patch({view:next,form:null,menu:null,creating:false,confirmTrash:null}); }
  return <div onKeyDown={event=>{if(event.key==='Escape') patch({form:null,menu:null,error:'',creating:false,confirmTrash:null});}}>
    <section className="study-panel" data-layout-id={widgetId} style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="study-drag" title="Drag to move" aria-label="Move The Study" onMouseDown={drag}>⠿</button>}
      <header>
        <div><div className="eyebrow"><span lang="ja">書斎</span> Knowledge library</div><h1>The Study</h1></div>
        <button className="primary create" aria-label="New file or folder" aria-expanded={!!state.creating || ['file','folder'].includes(form?.kind)}
          onClick={()=>patch({creating:!state.creating && !['file','folder'].includes(form?.kind),form:null,menu:null,confirmTrash:null})}><StudyIcon name="plus" /></button>
      </header>
      <ReadingRoom />
      <div className="toolbar">
        <div className="tabs" aria-label="Library view">
          <button aria-pressed={view==='library'} onClick={()=>showView('library')}>Library</button>
          <button aria-pressed={view==='recent'} onClick={()=>showView('recent')}>Recent</button>
        </div>
        <label className="search"><StudyIcon name="search" /><input type="search" aria-label="Search library" placeholder="Search"
          value={state.search || ''} onChange={event=>{
            const query=event.target.value;
            patch({search:query,view:'library',form:null,creating:false,menu:null,confirmTrash:null});
            perform(query?bridge({op:'search',query}):listing(folder),r=>patch({entries:r.entries}),patch);
          }}/></label>
      </div>
      <section className="library" role="region" aria-label="Library contents" tabIndex={0}
        ref={node=>{
          if(!node)return;
          const pane=form?.kind || (state.creating?'create':state.confirmTrash?'trash':view==='reader'?(state.editing?'editor':'reader'):view+folder);
          if(node.dataset.pane!==pane)node.scrollTop=0;
          node.dataset.pane=pane;
        }}>
      {state.creating && <div className="create-panel">
        <div className="reader-head"><strong>New library item</strong><button onClick={()=>patch({creating:false})} aria-label="Close"><StudyIcon name="close" /></button></div>
        <div className="create-actions">
          <button className="primary" onClick={()=>patch({creating:false,form:{kind:'file',name:''}})}>File</button>
          <button onClick={()=>patch({creating:false,form:{kind:'folder',name:''}})}>Folder</button>
          <button onClick={()=>{patch({creating:false,view:'library'});navigate(folder);}}>Refresh</button>
        </div>
      </div>}
{form && <div className="create-panel">
 <label>{form.kind==='folder'?'Folder name':form.kind==='file'?'Markdown filename':'Destination path'}<input value={form.name||''} onChange={e=>change({name:e.target.value})}/></label>
 <button className="primary" onClick={()=>{if(!form.name)return;
  let op=form.kind, path=join(folder,form.name);
  if(op==='file') {op='write';if(!path.endsWith('.md'))path+='.md';}
  if(op==='folder')op='mkdir';
  const req=op==='move'||op==='copy'?{op,path:form.path,destination:form.name}:{op,path,text:'',revision:null};
  perform(bridge(req),()=>{patch({form:null});navigate(folder);},patch);
 }}>{['move','copy'].includes(form.kind)?'Apply':'Create'}</button>
 <button onClick={()=>patch({form:null})}>Close</button>
</div>}
{!form && !state.creating && !state.confirmTrash && view==='reader' && state.document && <div className="reader">
  <div className="reader-head">
    <button onClick={()=>showView('library')} aria-label="Back to library"><StudyIcon name="back" /></button>
    <strong title={state.document.path}>{state.document.path.split('/').pop()}</strong>
    <button aria-pressed={!!state.editing} onClick={()=>patch({editing:!state.editing})}>{state.editing?'Read':'Edit'}</button>
  </div>
  {state.editing ? <div className="document-editor">
    <textarea rows={5} aria-label="Markdown text" value={state.document.text}
      onChange={event=>patch({document:{...state.document,text:event.target.value},dirty:true})}/>
    <button className="primary" onClick={()=>perform(bridge({op:'write',...state.document}),result=>patch({document:{...state.document,revision:result.revision},dirty:false,error:''}),patch)}>Save</button>
  </div> : <Reader text={state.document.text} path={state.document.path} images={state.images||{}}
    onImage={path=>perform(bridge({op:'asset',path}),result=>patch({images:{...(state.images||{}),[path]:result.url}}),patch)}/>}
  <div className="study-actions">
    <button onClick={()=>perform(bridge({op:'open',path:state.document.path}),()=>{},patch)}>Open in app</button>
    <button onClick={()=>openFile(state.document.path)}>Reload</button>
    {state.dirty && <span>Unsaved changes</span>}
  </div>
</div>}
{!form && !state.creating && !state.confirmTrash && view==='recent' && <div>
  {recent.map(path=><button className="recent-entry" key={path} title={path} onClick={()=>openFile(path)}>
    <StudyIcon name="file" />{path.split('/').pop()}{(data.pins||[]).includes(path) && <small>Pinned</small>}
  </button>)}
  {!recent.length && <div className="empty">No recent or pinned files</div>}
</div>}
{!form && !state.creating && !state.confirmTrash && view==='library' && <div>
  {(folder || state.search) && <div className="breadcrumb">
    <button aria-label="Up to parent folder" onClick={()=>navigate(folder.split('/').slice(0,-1).join('/'))}><StudyIcon name="back" /></button>
    <span>{state.search?'Search results':folder}</span>
    <button aria-label="Refresh library" title="Refresh" onClick={()=>navigate(folder)}>↻</button>
  </div>}
  {entries.map(entry=><div key={entry.path} className="study-entry" draggable
    onDragStart={event=>event.dataTransfer.setData('text/plain',entry.path)}
    onDragOver={event=>entry.directory&&event.preventDefault()} onDrop={event=>{
      event.preventDefault();
      if(!entry.directory)return;
      const source=event.dataTransfer.getData('text/plain');
      if(!source || source===entry.path)return;
      perform(bridge({op:'move',path:source,destination:join(entry.path,source.split('/').pop())}),()=>navigate(folder),patch);
    }}>
    <div className="entry-row">
      <button className="entry" onClick={()=>entry.directory?navigate(entry.path):openFile(entry.path)}>
        <span className="spine"><StudyIcon name={entry.directory?'book':'file'} /></span>
        <strong>{entry.name}</strong><span className="chevron" aria-hidden="true">›</span>
      </button>
      <button className="entry-more" aria-label={'Options for '+entry.name} aria-expanded={menu===entry.path}
        onClick={()=>patch({menu:menu===entry.path?null:entry.path})}>⋯</button>
    </div>
    {menu===entry.path && <div className="study-actions">
      <button onClick={()=>save({...data,pins:[...new Set([...(data.pins||[]),entry.path])]})}>Pin</button>
      <button onClick={()=>patch({menu:null,form:{kind:'move',path:entry.path,name:entry.path}})}>Rename / move</button>
      <button onClick={()=>patch({menu:null,form:{kind:'copy',path:entry.path,name:entry.path+' copy'}})}>Duplicate</button>
      <button className="k-danger" onClick={()=>patch({menu:null,confirmTrash:entry.path})}>Trash…</button>
    </div>}
  </div>)}
  {!entries.length && <div className="empty">{state.search?'No matching files':'No files or folders yet'}</div>}
</div>}
{state.confirmTrash && <div className="create-panel">Move {state.confirmTrash} to Trash?
 <button className="k-danger" onClick={()=>perform(bridge({op:'trash',path:state.confirmTrash}),()=>{patch({confirmTrash:null});navigate(folder);},patch)}>Confirm</button>
 <button onClick={()=>patch({confirmTrash:null})}>Close</button></div>}

        {error && <p role="alert">{error}</p>}
      </section>
      <style>{`

        .study-panel{position:absolute;pointer-events:auto;box-sizing:border-box;max-width:100vw;max-height:100vh;color:#463339;font:11px system-ui,sans-serif;width:288px;height:240px;display:grid;grid-template-rows:35px 66px 25px minmax(0,1fr);gap:6px;padding:11px;border:1px solid #fff3dd;border-radius:12px;background:#eee2cc;box-shadow:0 8px 24px #251a2278;overflow:hidden}
        .study-panel header{display:flex;align-items:center;justify-content:space-between;gap:6px}
        .study-panel .eyebrow{font-size:8px;font-weight:750;letter-spacing:.14em;text-transform:uppercase;color:#795763}
        .study-panel .eyebrow span{margin-right:4px}
        .study-panel h1{font:normal 26px/1 Georgia,serif;margin:2px 0 0}
        .study-panel .reading-room{display:block;width:100%;height:66px;border-radius:6px;background:#a67f68}
        .study-panel .window-rain{animation:study-rain 4s steps(4,end) infinite}
        .study-panel .lamp-edge{animation:study-lamp 7s steps(2,end) infinite alternate}
        @keyframes study-rain{
        to{transform:translate(-2px,4px);opacity:.12}}
        @keyframes study-lamp{
        to{opacity:.75}}
        .study-panel button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:5px;background:#e5d2b8;color:inherit;box-shadow:0 2px 0 #b9a085;padding:3px 7px;font:650 10px system-ui;cursor:pointer;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s}
        .study-panel button:hover{background:#e2c9ad}
        .study-panel button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .study-panel .primary{background:#764d55;color:#fff1d7;box-shadow:0 2px 0 #50363e}
        .study-panel .primary:hover{background:#875c63}
        .study-panel .create{width:23px;height:22px;padding:2px}
        .study-panel .study-icon{width:13px;height:13px;flex:none;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
        .study-panel .toolbar{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px;padding-bottom:1px}
        .study-panel .tabs{display:flex;padding:2px;gap:2px;background:#e2d0b8;border-radius:6px}
        .study-panel .tabs button{background:transparent;box-shadow:none;padding:2px 6px;font-size:9px}
        .study-panel .tabs [aria-pressed=true]{background:#f8edda;box-shadow:0 1px 2px #66474334}
        .study-panel .search{min-width:0;display:flex;align-items:center;gap:4px;padding:0 5px;border:1px solid #c9b497;border-radius:5px;background:#f8edda}
        .study-panel .search input{appearance:none;min-width:0;width:100%;padding:1px 0;border:0;background:transparent;color:inherit;font:10px system-ui}
        .study-panel .search input::placeholder{color:#725d57}
        .study-panel .library{position:relative;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ab8c7f transparent;padding:1px 2px}
        .study-panel .entry{display:grid;grid-template-columns:20px minmax(0,1fr) 6px;align-items:center;gap:5px;width:100%;min-height:21px;margin-bottom:4px;background:#f7ebd6;box-shadow:0 1px 0 #ba9f8680;padding:2px 6px;text-align:left}
        .study-panel .entry strong{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:10px}
        .study-panel .entry .count{font-size:9px;color:#6f5359;text-align:right}
        .study-panel .spine{display:grid;place-items:center;width:16px;height:16px;border-radius:3px;background:#77919c;color:#fff3db}
        .study-panel .spine.wine{background:#926671}
        .study-panel .spine.ochre{background:#a18355}
        .study-panel .spine.sage{background:#7a8c74}
        .study-panel .chevron{font-size:13px;color:#795763}
        .study-panel .reader,.study-panel .create-panel{background:#f7ebd6;border-radius:5px;padding:4px 5px;animation:study-open .18s ease-out}
        .study-panel .reader-head{display:flex;align-items:center;gap:5px}
        .study-panel .reader-head strong{flex:1;min-width:0;overflow-wrap:anywhere}
        .study-panel .reader-head button{box-shadow:none;padding:1px 4px}
        .study-panel .reader p{margin:5px 1px}
        .study-panel .reader textarea,.study-panel .create-panel input{width:100%;padding:3px 5px;border:1px solid #b9a085;border-radius:4px;background:#fff5e3;color:inherit;font:inherit}
        .study-panel .reader textarea{min-height:34px;resize:vertical;margin-top:4px}
        .study-panel .create-panel label{display:flex;align-items:center;gap:5px;margin:4px 0}
        .study-panel .create-actions{display:flex;gap:5px}
        .study-panel .empty{padding:5px;color:#725d57}
        .study-panel [hidden]{display:none!important}
        .study-panel button:focus-visible,.study-panel input:focus-visible,.study-panel textarea:focus-visible,.study-panel .library:focus-visible{outline:2px solid #926671;outline-offset:1px}
        @keyframes study-open{
        from{opacity:.55;transform:translateY(2px)}}
        @media(prefers-reduced-motion:reduce){
        .study-panel *{animation:none!important;transition:none!important}}

        .study-panel *{box-sizing:border-box}
        .study-panel .study-drag{position:absolute;z-index:1;top:2px;right:4px;padding:0 3px;opacity:.65;background:transparent;box-shadow:none;cursor:grab}
        .study-panel .entry-row{display:grid;grid-template-columns:minmax(0,1fr) 19px;align-items:start;gap:3px}
        .study-panel .entry-more{padding:1px 3px;box-shadow:none;background:transparent}
        .study-panel .breadcrumb,.study-panel .study-actions{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:3px 0 5px}
        .study-panel .breadcrumb span{flex:1;min-width:0;overflow-wrap:anywhere}
        .study-panel .recent-entry{display:flex;justify-content:flex-start;width:100%;margin-bottom:4px;overflow-wrap:anywhere}
        .study-panel .recent-entry small{margin-left:auto}
        .study-panel .document-editor{padding-top:3px}
        .study-panel .document-editor .primary{margin-top:4px}
        .study-panel .k-danger{color:#863b43}
      `}</style>
    </section>
  </div>;
};
