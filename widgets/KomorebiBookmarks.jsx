// Second Little Station position adjustment.
// Little Station position adjustment.
import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.bookmarks.v1";
const widgetId = "bookmarks";
const initialData = [];
export const initialState = { data: initialData, position: { x:0, y:0 }, form:null, menu:null, error:'', dragging:false };
function read() {
  try { return JSON.parse(localStorage.getItem(key)) ?? initialData; } catch { return initialData; }
}
export const init = dispatch => {
  dispatch({ type:'PATCH', patch:{ data:read(), position:restorePosition(widgetId) } });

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
function StationScene() {
  return <svg className="station-scene" viewBox="0 0 248 58" shapeRendering="crispEdges" role="img" aria-label="A countryside station with an enamel roof, lit ticket window, platform bench, and a passing local train">
    <path fill="#B8D1D2" d="M0 0h248v58H0z"/>
    <path fill="#EDE2BF" d="M15 11h12V8h20v3h10v3H15z M163 9h17V5h24v4h19v3h-60z"/>
    <path fill="#90AAA3" d="M0 31h14v-5h12v-5h13v-5h13v5h11v5h14v6h25v-5h18v-6h18v-5h19v5h16v6h17v-5h13v-5h15v5h11v6h19v30H0z"/>
    <path fill="#789687" d="M0 36h29v-3h29v4h40v-3h47v3h36v-4h36v3h31v22H0z"/>
    <path fill="#9F8B70" d="M0 43h248v7H0z"/><path fill="#C6B597" d="M0 41h248v4H0z M0 47h248v2H0z"/>
    <path fill="#AE8C6D" d="M12 23h102v18H12z"/><path fill="#E5D3AA" d="M15 24h96v16H15z"/>
    <path fill="#43686E" d="M7 24v-3h4v-4h4v-4h4V9h82v4h4v4h5v4h5v3z"/>
    <path fill="#668A88" d="M19 10h81v2H19z M15 20h4v-4h4v-4h2v5h-4v4h-6z M34 20h4v-4h4v-4h2v5h-4v4h-6z M54 20h4v-4h4v-4h2v5h-4v4h-6z M74 20h4v-4h4v-4h2v5h-4v4h-6z M94 20h4v-4h4v-4h2v5h-4v4h-6z"/>
    <path fill="#3B575D" d="M7 22h108v3H7z"/><path fill="#A78B6D" d="M22 27h21v7H22z M49 25h17v16H49z M76 27h24v10H76z"/>
    <path fill="#EFE2BE" d="M24 28h17v5H24z"/><path fill="#5A7677" d="M28 29h2v3h-2z M32 29h2v3h-2z M36 29h2v3h-2z"/>
    <path fill="#879A92" d="M52 27h11v14H52z"/><path fill="#F1CD87" d="M78 29h20v6H78z"/><path fill="#B29471" d="M84 29h1v6h-1z M91 29h1v6h-1z M56 31h2v10h-2z"/>
    <path fill="#8D715D" d="M127 23h51v3h-51z M130 25h3v17h-3z M172 25h3v17h-3z M137 35h28v3h-28z M139 38h2v4h-2z M162 38h2v4h-2z"/>
    <path fill="#557878" d="M142 27h20v4h-20z"/><path fill="#EEDEB8" d="M145 28h14v1h-14z"/>
    <path fill="#806955" d="M195 42V18h3v24z M219 42V26h3v16z"/><path fill="#F0E4C3" d="M186 16h22v7h-22z"/><path fill="#688182" d="M188 18h18v2h-18z"/>
    <path fill="#6B8D7A" d="M214 23h6v-5h10v4h6v9h-4v4h-15v-4h-4z"/><path fill="#A0B094" d="M219 22h10v5h-10z"/>
    <path fill="#827461" d="M0 50h248v8H0z"/><path stroke="#B8A17D" strokeDasharray="4 7" strokeWidth="6" d="M0 54h248"/><path fill="#5F6060" d="M0 50h248v2H0z M0 56h248v2H0z"/>
    <g className="station-train" transform="translate(-88 0)">
      <path fill="#CEB07E" d="M0 35h72v2h7v3h4v12H0z"/><path fill="#496D76" d="M0 45h83v5H0z"/><path fill="#4F5860" d="M0 34h71v2H0z M9 51h7v3H9z M55 51h8v3h-8z"/>
      <path fill="#6A8E96" d="M6 38h9v6H6z M19 38h9v6h-9z M32 38h9v6h-9z M45 38h9v6h-9z M58 38h9v6h-9z M72 39h6v5h-6z"/><path fill="#F4D18D" d="M79 47h3v2h-3z"/>
    </g>
    <path fill="#A3C2AC" opacity=".65" d="M20 20h17v1H20z M53 19h11v1H53z M75 19h15v1H75z"/>
    <path fill="#EDD09A" d="M105 42h14v1h-14z M159 45h19v1h-19z M181 43h7v1h-7z"/>
    <path fill="#DDE5CB" d="M27 12h18v1H27z M226 13h8v1h-8z"/>
  </svg>;
}

function StationIcon({name}) {
  const paths={plus:'M8 3v10M3 8h10',search:'M10 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 3 4 4',ticket:'M2 4h12v3a1 1 0 0 0 0 2v3H2V9a1 1 0 0 0 0-2z M10 5v1m0 2v1m0 2v1',pin:'m6 3 7 5-2 2-2-1-3 3-2-2 3-3-2-2z M4 12l-2 2',close:'m4 4 8 8m0-8-8 8'};
  return <svg className="station-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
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

function cleanUrl(value) {try {const u=new URL(value);return ['http:','https:'].includes(u.protocol)?u.href:'';}catch{return '';}}
function parseBookmarks(text) {
 const doc=new DOMParser().parseFromString(text,'text/html'), result=[];
 function visit(dl,parent) {
  if(!dl)return;
  for(const dt of Array.from(dl.children).filter(n=>n.tagName==='DT')) {
   const a=dt.querySelector(':scope > a'), h=dt.querySelector(':scope > h3');
   if(a&&cleanUrl(a.getAttribute('href')))result.push({id:uid(),title:a.textContent,url:cleanUrl(a.getAttribute('href')),parent});
   else if(h) {const id=uid();result.push({id,title:h.textContent,parent});visit(dt.querySelector(':scope > dl')||((dt.nextElementSibling?.tagName==='DL')?dt.nextElementSibling:null),id);}
  }
 }
 visit(doc.querySelector('dl'),null);return result;
}
function escapeHtml(v) {return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);}
function exportBookmarks(items) {
 function children(parent) {return '<DL><p>\n'+items.filter(x=>(x.parent||null)===parent).map(x=>x.url?
 '<DT><A HREF="'+escapeHtml(x.url)+'">'+escapeHtml(x.title)+'</A>':
 '<DT><H3>'+escapeHtml(x.title)+'</H3>\n'+children(x.id)).join('\n')+'\n</DL><p>';}
 return '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">\n<TITLE>Bookmarks</TITLE><H1>Bookmarks</H1>\n'+children(null);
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
    beginDrag(event,position,event.currentTarget.closest('.little-station'),(next,active)=>patch({position:next,dragging:active}));
  }

const parent=data.find(x=>x.id===state.folder);
function descendant(id,ancestor) {if(!ancestor)return false;let seen=new Set();while(id&&!seen.has(id)){if(id===ancestor)return true;seen.add(id);id=data.find(x=>x.id===id)?.parent;}return false;}
const visible=data.filter(x=>state.search?(x.title+' '+(x.url||'')).toLowerCase().includes(state.search.toLowerCase()):(x.parent||null)===(state.folder||null));
function edit(kind){patch({form:form?.kind===kind?null:{kind,title:'',url:'',parent:state.folder||null}});}
function apply(){if(!form.title)return;const url=form.kind==='link'?cleanUrl(form.url):undefined;if(form.kind==='link'&&!url)return patch({error:'Enter a valid HTTP or HTTPS URL.'});
 const item={...form,id:form.id||uid(),url,parent:form.parent||null};delete item.kind;
 save(form.id?data.map(x=>x.id===form.id?item:x):[...data,item]);}
function drop(e,target) {
 const id=e.dataTransfer.getData('application/x-komorebi-bookmark'), from=data.find(x=>x.id===id);
 if(from) {if(target&&(target.id===id||descendant(target.id,id)))return;
  const list=data.filter(x=>x.id!==id);const item={...from,parent:target&&!target.url?target.id:target?.parent||state.folder||null};
  const index=target&&target.url?list.findIndex(x=>x.id===target.id):-1;if(index>=0)list.splice(index,0,item);else list.push(item);save(list);return;}
 const url=cleanUrl(e.dataTransfer.getData('text/uri-list').split('\n').find(v=>!v.startsWith('#'))||e.dataTransfer.getData('text/plain'));
 if(url)save([...data,{id:uid(),title:url,url,parent:target&&!target.url?target.id:state.folder||null}]);
}


  const query = (state.search || '').toLowerCase();
  const pinned = data.filter(item=>item.pinned && item.url && (item.title+' '+item.url).toLowerCase().includes(query));
  const close = () => patch({form:null,menu:null,error:'',confirm:null});
  return <div onKeyDown={event=>{if(event.key==='Escape')close();}}>
    <section className="little-station" data-layout-id={widgetId} style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="station-drag" title="Drag to move" aria-label="Move Little Station" onMouseDown={drag}>⠿</button>}
      <header>
        <div><div className="eyebrow"><span lang="ja">駅</span> Bookmark library</div><h1>Little Station</h1></div>
        <button className="primary station-add" aria-label="Add destination or manage bookmarks"
          aria-expanded={menu==='tools'||!!form}
          onClick={()=>patch({menu:menu==='tools'||form?null:'tools',form:null,confirm:null,error:''})}><StationIcon name="plus" /></button>
      </header>
      <StationScene />
      <label className="search"><StationIcon name="search" /><input type="search" aria-label="Find a destination" placeholder="Find a destination…"
        value={state.search||''} onChange={event=>patch({search:event.target.value,form:null,menu:null,confirm:null})}/></label>
      <section className="station-content" aria-label="Destinations, collections and options" tabIndex={0}
        ref={node=>{
          if(!node)return;
          const pane=form?.kind || (state.confirm?'confirm':menu==='tools'?'tools':state.folder||'root');
          if(node.dataset.pane!==pane)node.scrollTop=0;
          node.dataset.pane=pane;
        }}
        onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();drop(event,null);}}>
        {menu==='tools' && <div className="station-panel">
          <div className="panel-head"><strong>Station options</strong><button aria-label="Close options" onClick={close}><StationIcon name="close" /></button></div>
          <div className="panel-actions">
            <button className="primary" onClick={()=>edit('link')}>＋ Site</button>
            <button onClick={()=>edit('folder')}>＋ Collection</button>
            <button onClick={()=>perform(bridge({op:'import'}),result=>save([...data,...parseBookmarks(result.text)]),patch)}>Import HTML</button>
            <button onClick={()=>perform(bridge({op:'export',text:exportBookmarks(data)}),()=>patch({menu:null}),patch)}>Export HTML</button>
          </div>
        </div>}
        {form && <div className="station-panel">
          <div className="panel-head"><strong>{form.id?'Edit or move':form.kind==='link'?'New destination':'New collection'}</strong>
            <button aria-label="Close editor" onClick={close}><StationIcon name="close" /></button></div>
          <label>Title<input value={form.title} onChange={event=>change({title:event.target.value})}/></label>
          {form.kind==='link' && <label>URL<input value={form.url||''} onChange={event=>change({url:event.target.value})}/></label>}
          <label>Collection<select value={form.parent||''} onChange={event=>change({parent:event.target.value||null})}>
            <option value="">Station</option>
            {data.filter(item=>!item.url&&item.id!==form.id&&!descendant(item.id,form.id)).map(item=><option key={item.id} value={item.id}>{item.title}</option>)}
          </select></label>
          <button className="primary" onClick={apply}>Save</button>
        </div>}
        {state.confirm && <div className="station-panel">
          <div className="panel-head"><strong>Delete this item and its contents?</strong><button aria-label="Cancel deletion" onClick={close}><StationIcon name="close" /></button></div>
          <button className="station-danger" onClick={()=>save(data.filter(item=>item.id!==state.confirm&&!descendant(item.id,state.confirm)),{confirm:null})}>Confirm delete</button>
        </div>}
        {!form && !state.confirm && menu!=='tools' && <div>
          {!!pinned.length && <div className="pins" aria-label="Pinned destinations">{pinned.map(item=><button className="pin" key={item.id} title={item.url} onClick={()=>openUrl(item.url)}>
            <span className="pin-mark"><StationIcon name="pin" /></span><span>{item.title}</span>
          </button>)}</div>}
          {parent && <div className="panel-head breadcrumb"><button onClick={()=>patch({folder:parent.parent||null,search:'',menu:null})}>‹ Up</button><strong>{parent.title}</strong><button onClick={()=>patch({folder:null,search:'',menu:null})}>Station</button></div>}
          {visible.map((item,index)=><div className={'collection '+['blue','sage','brass','rose'][index%4]} key={item.id} draggable
            onDragStart={event=>event.dataTransfer.setData('application/x-komorebi-bookmark',item.id)}
            onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();event.stopPropagation();drop(event,item);}}>
            <div className="destination-row">
              <button className="destination" onClick={()=>item.url?openUrl(item.url):patch({folder:item.id,search:'',menu:null})}>
                <span className="ticket"><StationIcon name={item.url?'pin':'ticket'} /></span><strong>{item.title}</strong>
                {!item.url&&<small>{data.filter(child=>child.parent===item.id).length} ›</small>}
              </button>
              <button className="station-more" aria-label={'Options for '+item.title} aria-expanded={menu===item.id}
                onClick={()=>patch({menu:menu===item.id?null:item.id})}>⋯</button>
            </div>
            {menu===item.id && <div className="panel-actions">
              <button onClick={()=>patch({form:{...item,kind:item.url?'link':'folder'},menu:null})}>Edit / move</button>
              {item.url && <button onClick={()=>save(data.map(entry=>entry.id===item.id?{...entry,pinned:!entry.pinned}:entry))}>{item.pinned?'Unpin':'Pin'}</button>}
              {item.url && <button onClick={()=>save([...data,{...item,id:uid(),pinned:false,title:item.title+' copy'}])}>Duplicate</button>}
              <button className="station-danger" onClick={()=>patch({confirm:item.id,menu:null})}>Delete…</button>
            </div>}
          </div>)}
          {!visible.length && !pinned.length && <div className="station-empty">{query?'No matching destinations':'No destinations yet'}</div>}
        </div>}
        {error && <p role="alert">{error}</p>}
      </section>
      <style>{`

        .little-station{position:absolute;pointer-events:auto;box-sizing:border-box;max-width:100vw;max-height:100vh;color:#30474e;font:11px system-ui,sans-serif;width:272px;height:208px;display:grid;grid-template-rows:33px 58px 21px minmax(0,1fr);gap:5px;padding:10px;border:1px solid #fff4d9;border-radius:12px;background:#efe5cd;overflow:hidden;box-shadow:0 8px 24px #20303877}
        .little-station header{display:flex;align-items:center;justify-content:space-between;gap:6px}
        .little-station .eyebrow{font-size:8px;font-weight:750;letter-spacing:.14em;text-transform:uppercase;color:#5a7477}
        .little-station .eyebrow span{margin-right:4px}
        .little-station h1{font:normal 25px/1 Georgia,serif;margin:2px 0 0}
        .little-station .station-scene{display:block;width:100%;height:58px;border-radius:5px;background:#b8d1d2}
        .little-station .station-train{animation:station-pass 24s steps(84,end) infinite}
        @keyframes station-pass{
        0%,71%{transform:translateX(-88px)}
        96%,100%{transform:translateX(268px)}}
        .little-station button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:5px;background:#d9e0d5;color:inherit;box-shadow:0 2px 0 #99aaa0;padding:2px 6px;font:650 10px system-ui;cursor:pointer;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s}
        .little-station button:hover{background:#cfdcd4}
        .little-station button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .little-station .primary{background:#466b77;color:#fff1d8;box-shadow:0 2px 0 #304b56}
        .little-station .primary:hover{background:#527d88}
        .little-station .station-add{width:23px;height:21px;padding:2px}
        .little-station .station-icon{width:13px;height:13px;flex:none;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
        .little-station .search{display:flex;align-items:center;gap:4px;padding:0 6px;border:1px solid #c6b797;border-radius:5px;background:#faf1dc}
        .little-station .search input{appearance:none;width:100%;min-width:0;padding:0;border:0;background:transparent;color:inherit;font:10px system-ui}
        .little-station .search input::placeholder{color:#5b6f70}
        .little-station .station-content{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#a5afa2 transparent;padding:1px 2px}
        .little-station .pins{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:4px}
        .little-station .pin{min-width:0;min-height:26px;padding:2px 3px;background:#e6dbc0;box-shadow:0 1px 0 #bca884;font-size:9px}
        .little-station .pin span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .little-station .pin-mark{height:15px;min-width:16px;display:grid;place-items:center;border-radius:3px;color:#fff2d8;background:#4c6d78;font-size:7px}
        .little-station .pin-1{background:#8a6d45}
        .little-station .pin-2{background:#946358}
        .little-station .collection{margin-bottom:3px;border-radius:5px;background:#f7eed8}
        .little-station .collection summary{list-style:none;display:grid;grid-template-columns:17px minmax(0,1fr) 10px 5px;align-items:center;gap:5px;padding:2px 5px;min-height:21px;cursor:pointer;box-shadow:0 1px 0 #bca88470;border-radius:5px}
        .little-station .collection summary::-webkit-details-marker{display:none}
        .little-station .collection summary:hover{background:#e3e8dc}
        .little-station .collection strong{font-size:9px}
        .little-station .ticket{display:grid;place-items:center;background:#72919a;color:#fff3db;width:16px;height:14px;border-radius:3px}
        .little-station .ticket svg{width:12px;height:12px}
        .little-station .sage .ticket{background:#778C76}
        .little-station .brass .ticket{background:#A08558}
        .little-station .rose .ticket{background:#9F746E}
        .little-station .collection small{color:#596e70;font-size:8px;text-align:right}
        .little-station .chevron{font-size:13px;color:#5a7477}
        .little-station .collection[open] .chevron{transform:rotate(90deg)}
        .little-station .destination{width:100%;justify-content:flex-start;background:transparent;box-shadow:none;padding:3px 8px 3px 26px;font-size:9px}
        .little-station .station-panel{padding:5px;border-radius:5px;background:#f7eed8;animation:station-panel-in .18s ease-out}
        .little-station .panel-head{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:3px}
        .little-station .panel-head button{box-shadow:none;padding:1px 3px}
        .little-station .station-panel label{display:flex;align-items:center;gap:4px;margin:3px 0}
        .little-station .station-panel input{min-width:0;flex:1;padding:2px 4px;border:1px solid #c6b797;border-radius:4px;background:#fff5df;color:inherit;font:inherit}
        .little-station .station-panel p{margin:3px 0;font-size:9px}
        .little-station .panel-actions{display:flex;gap:4px;padding:1px 0 3px}
        .little-station #empty{padding:5px;font-size:10px;color:#5b6f70}
        .little-station [hidden]{display:none!important}
        .little-station button:focus-visible,.little-station summary:focus-visible,.little-station input:focus-visible,.little-station .station-content:focus-visible{outline:2px solid #466b77;outline-offset:1px}
        @keyframes station-panel-in{
        from{opacity:.6;transform:translateY(2px)}}
        @media(prefers-reduced-motion:reduce){
        .little-station *{animation:none!important;transition:none!important}}

        .little-station *{box-sizing:border-box}
        .little-station .station-drag{position:absolute;z-index:1;top:1px;right:3px;padding:0 3px;opacity:.65;background:transparent;box-shadow:none;cursor:grab}
        .little-station .destination-row{display:grid;grid-template-columns:minmax(0,1fr) 18px;align-items:center;gap:2px}
        .little-station .destination{display:flex;min-width:0;gap:5px;padding:2px 5px}
        .little-station .destination strong{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
        .little-station .destination small{flex:none}
        .little-station .station-more{padding:1px 2px;box-shadow:none;background:transparent}
        .little-station .pin-mark .station-icon{width:11px;height:11px}
        .little-station .panel-actions{flex-wrap:wrap;padding:2px 4px 4px}
        .little-station .station-panel select{min-width:0;flex:1;padding:2px 4px;border:1px solid #c6b797;border-radius:4px;background:#fff5df;color:inherit;font:inherit}
        .little-station .station-danger{color:#8a463d}
        .little-station .station-empty{padding:4px;color:#5b6f70}
        .little-station .breadcrumb{margin:2px 0 5px}
      `}</style>
    </section>
  </div>;
};
