import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { run } from 'uebersicht';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.cabinet.v1";
const widgetId = "cabinet";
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
function CabinetArt() {
  return <svg className="cabinet-art" viewBox="0 0 248 58" shapeRendering="crispEdges" role="img" aria-label="A six-drawer lacquer cabinet with brass labels, a ceramic vase, and a potted plant">
    <path fill="#D3D9CD" d="M0 0h248v58H0z"/>
    <path fill="#C2CEC4" d="M0 12h248v1H0z M0 26h248v1H0z M0 43h248v1H0z"/>
    <path fill="#A99D87" d="M0 49h248v9H0z"/><path fill="#BFB09A" d="M0 49h248v2H0z M0 55h248v1H0z"/>
    <path fill="#829387" d="M20 52h174v3H20z M204 53h24v2h-24z"/>
    <path fill="#5B474B" d="M25 15h163v36H25z M29 50h5v5h-5z M179 50h5v5h-5z"/>
    <path fill="#824D50" d="M28 16h157v33H28z"/><path fill="#9B6060" d="M30 18h153v29H30z"/>
    {[0,1].flatMap(row=>[0,1,2].map(col=>{
      const x=32+col*50,y=19+row*14;
      return <g key={x+':'+y} className={row===0&&col===1?'featured-drawer':''} transform={'translate('+x+' '+y+')'}>
        <path fill="#713F46" d="M0 0h48v13H0z"/><path fill="#AB6768" d="M1 1h46v10H1z"/><path fill="#C1837C" d="M2 2h44v1H2z M2 3h1v7H2z"/><path fill="#905256" d="M3 10h43v1H3z"/>
        <path fill="#846A53" d="M19 4h11v5H19z"/><path fill="#E4CB9B" d="M20 5h9v3h-9z"/><path fill="#A18461" d="M22 6h5v1h-5z"/><path fill="#60474A" d="M22 10h5v1h-5z"/>
      </g>;
    }))}
    <path fill="#6B444A" d="M20 13h173v5H20z"/><path fill="#AF7271" d="M20 13h173v2H20z"/>
    <path fill="#6B7D74" d="M43 9h28v4H43z"/><path fill="#B69B78" d="M48 6h27v4H48z"/><path fill="#DED0AB" d="M49 7h24v1H49z"/>
    <path fill="#799698" d="M144 4h8v4h3v5h-14V8h3z"/><path fill="#ADC2B8" d="M145 5h3v2h-3z M143 9h3v3h-3z"/>
    <path fill="#776655" d="M162 8h19v5h-19z"/><path fill="#E6DABF" d="M164 9h15v3h-15z M168 10h7v1h-7z"/>
    <path fill="#55786A" d="M214 44V18h3v26z M206 24h9v3h-9z M217 28h11v3h-11z M205 34h11v3h-11z"/>
    <g className="plant-leaf"><path fill="#7A9882" d="M205 22h8v5h-8z M215 14h6v8h-6z M222 25h8v5h-8z M204 32h8v6h-8z"/><path fill="#A4B7A0" d="M206 23h5v1h-5z M216 15h3v4h-3z M223 26h5v1h-5z"/></g>
    <path fill="#929684" d="M207 42h18v11h-18z"/><path fill="#BDC4AB" d="M206 41h20v3h-20z M210 44h4v7h-4z"/>
    <path fill="#E8B5A1" d="M25 14h23v1H25z M83 14h17v1H83z M125 14h18v1h-18z M159 14h27v1h-27z"/>
    <path fill="#DBC19A" opacity=".7" d="M27 26h8v1h-8z M82 26h9v1h-9z M142 26h12v1h-12z M151 41h11v1h-11z"/>
    <path fill="#DBDDD0" d="M145 9h2v1h-2z M210 45h2v3h-2z"/>
  </svg>;
}

function CabinetIcon({name}) {
  const paths={add:'M2 5V3h5l2 2h5v3 M2 5v8h7 M12 9v6m-3-3h6',search:'M10 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 3 4 4',grid:'M2 2h5v5H2z M9 2h5v5H9z M2 9h5v5H2z M9 9h5v5H9z',list:'M5 3h9M5 8h9m-9 5h9 M2 3h1m-1 5h1m-1 5h1',back:'m9 3-5 5 5 5 M4 8h9',close:'m4 4 8 8m0-8-8 8'};
  return <svg className="cabinet-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}
function FolderArt() {
  return <svg className="folder-art" viewBox="0 0 28 22" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="var(--folder-dark)" d="M1 3h10l3 3h13v14H1z"/><path fill="var(--folder)" d="M2 7h24v12H2z"/><path fill="var(--folder-light)" d="M2 8h24v1H2z"/>
    <path fill="#F4E8CC" d="M8 11h12v5H8z"/><path fill="#A89172" d="M10 12h8v1h-8z M11 14h6v1h-6z"/>
  </svg>;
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


export const render = (state, dispatch) => {
  const { data, position, form, menu, error, dragging } = state;
  function patch(value) { dispatch({ type:'PATCH', patch:value }); }
  function save(next, extra={}) {
    try { localStorage.setItem(key,JSON.stringify(next)); patch({ data:next, form:null, menu:null, error:'', ...extra }); }
    catch { patch({ error:'Could not save changes.' }); }
  }
  function change(value) { patch({ form:{ ...form, ...value } }); }
  function drag(event) {
    beginDrag(event,position,event.currentTarget.closest('.cabinet-panel'),(next,active)=>patch({position:next,dragging:active}));
  }

const folderColors=['sage','ochre','blue','clay','lilac','sand'];
const current=data.find(x=>x.id===state.folder);
const shortcuts=data.filter(x=>(state.search?x.name.toLowerCase().includes(state.search.toLowerCase()):x.parent===(state.folder||null)));
function load(path,query='') {perform(bridge({op:'external',action:'list',path}),r=>patch({entries:r.entries}),patch);}
function go(id) {const item=data.find(x=>x.id===id);patch({folder:id,entries:[],search:'',menu:null,form:null});if(item?.path)load(item.path);}
function enterActual(entry) {const item={id:uid(),name:entry.name,path:entry.path,parent:state.folder,color:0};save([...data,item],{folder:item.id,entries:[],search:''});load(item.path);}
function apply() {
 if(!form.name)return;
 if(form.kind==='virtual')return save([...data,{id:uid(),name:form.name,parent:state.folder||null,color:0}]);
 if(form.kind==='shortcut')return save(data.map(x=>x.id===form.id?{...x,name:form.name}:x));
 if(form.kind==='mkdir') {perform(bridge({op:'external-mkdir',path:current.path+'/'+form.name}),()=>{patch({form:null});load(current.path);},patch);return;}
 const dest=form.kind==='rename'?form.path.split('/').slice(0,-1).join('/')+'/'+form.name:form.name;
 patch({confirmAction:{action:form.kind,path:form.path,destination:dest},form:null});
}


  const entries = (state.entries || []).filter(item => item.name.toLowerCase().includes((state.search||'').toLowerCase()));
  const listView = state.view === 'list';
  const close = () => patch({form:null,menu:null,error:'',adding:false,confirm:null,confirmAction:null});
  return <div onKeyDown={event=>{if(event.key==='Escape')close();}}>
    <section className="cabinet-panel" data-layout-id={widgetId} style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="cabinet-drag" title="Drag to move" aria-label="Move The Cabinet" onMouseDown={drag}>⠿</button>}
      <header>
        <div><div className="eyebrow"><span lang="ja">収納</span> Folder library</div><h1>The Cabinet</h1></div>
        <button className="primary add" aria-label="Add folder or collection" aria-expanded={!!state.adding || form?.kind==='virtual'}
          onClick={()=>patch({adding:!state.adding && form?.kind!=='virtual',form:null,menu:null,confirm:null,confirmAction:null})}><CabinetIcon name="add" /></button>
      </header>
      <CabinetArt />
      <div className="toolbar">
        {current ? <button className="toolbar-back" title={current.name} aria-label={'Back from '+current.name} onClick={()=>go(current.parent||null)}><CabinetIcon name="back" /><strong>{current.name}</strong></button> : <strong>Favorite folders</strong>}
        <label className="search"><CabinetIcon name="search" /><input type="search" aria-label="Find a folder" placeholder="Find" value={state.search||''}
          onChange={event=>{patch({search:event.target.value,menu:null});}}/></label>
        <button aria-pressed={listView} aria-label={listView?'Switch to grid view':'Switch to list view'}
          onClick={()=>patch({view:listView?'grid':'list'})}><CabinetIcon name={listView?'list':'grid'} /></button>
      </div>
      <section className="cabinet-content" aria-label="Folder library and options" tabIndex={0}
        ref={node=>{
          if(!node)return;
          const pane=form?.kind || (state.adding?'add':state.confirm||state.confirmAction?'confirm':state.folder||'root');
          if(node.dataset.pane!==pane)node.scrollTop=0;
          node.dataset.pane=pane;
        }}>
      {state.adding && <div className="cabinet-options">
        <div className="panel-head"><strong>Add to cabinet</strong><button aria-label="Close" onClick={close}><CabinetIcon name="close" /></button></div>
        <div className="panel-actions">
          <button className="primary" onClick={()=>perform(bridge({op:'choose',kind:'folder'}),r=>save([...data,{id:uid(),name:r.path.split('/').filter(Boolean).pop(),path:r.path.replace(/\/$/,''),color:0,parent:state.folder||null}],{adding:false}),patch)}>Folder</button>
          <button onClick={()=>patch({adding:false,form:{kind:'virtual',name:''}})}>Collection</button>
        </div>
      </div>}
{form && <div className="cabinet-options">
 <label>{form.kind==='virtual'?'Collection name':form.kind==='shortcut'?'Shortcut name':'Destination or new name'}<input value={form.name||''} onChange={e=>change({name:e.target.value})}/></label>
 <button onClick={apply}>Apply</button><button onClick={()=>patch({form:null})}>Close</button>
</div>}
{!state.adding && !form && !state.confirm && !state.confirmAction && <div>
  <div className={'favorites'+(listView?' list-view':'')}>
    {shortcuts.map(item=><div key={item.id} className={'shortcut'+(menu===item.id?' expanded':'')} draggable
      onDragStart={event=>event.dataTransfer.setData('text/plain',item.id)}
      onDragOver={event=>event.preventDefault()} onDrop={event=>{
        event.preventDefault();
        const id=event.dataTransfer.getData('text/plain'), from=data.find(x=>x.id===id);
        if(!from || from.id===item.id)return;
        // A collection cannot be placed inside one of its own descendants.
        let ancestor=item;
        const seen=new Set();
        while(!item.path && ancestor && !seen.has(ancestor.id)){
          if(ancestor.id===from.id)return;
          seen.add(ancestor.id);
          ancestor=data.find(x=>x.id===ancestor.parent);
        }
        const list=data.filter(x=>x.id!==id);
        list.splice(list.findIndex(x=>x.id===item.id),0,{...from,parent:item.path?from.parent:item.id});
        save(list);
      }}>
      <div className="shortcut-row">
        <button className={'folder '+(folderColors[item.color]||folderColors[0])} onClick={()=>go(item.id)}>
          <FolderArt /><strong>{item.name}</strong>{!item.path && <small>{data.filter(child=>child.parent===item.id).length}</small>}
        </button>
        <button className="shortcut-more" aria-label={'Options for '+item.name} aria-expanded={menu===item.id}
          onClick={()=>patch({menu:menu===item.id?null:item.id})}>⋯</button>
      </div>
      {menu===item.id && <div className="panel-actions">
        <button onClick={()=>patch({form:{kind:'shortcut',id:item.id,name:item.name},menu:null})}>Rename shortcut</button>
        <button onClick={()=>save(data.map(x=>x.id===item.id?{...x,color:((x.color||0)+1)%folderColors.length}:x),{menu:item.id})}>Color</button>
        <button onClick={()=>patch({confirm:{kind:'remove',id:item.id,name:item.name},menu:null})}>Remove shortcut…</button>
        {item.path && <button onClick={()=>perform(bridge({op:'external',action:'open',path:item.path}),()=>{},patch)}>Open Finder</button>}
      </div>}
    </div>)}
  </div>
  {current?.path && <div className="panel-actions"><button onClick={()=>load(current.path)}>Refresh</button>
    <button onClick={()=>patch({form:{kind:'mkdir',name:''}})}>＋ Subfolder</button></div>}
  {entries.map(entry=><div className="shortcut" key={entry.path}>
    <div className="shortcut-row">
      <button className="folder" onClick={()=>entry.directory?enterActual(entry):perform(bridge({op:'external',action:'open',path:entry.path}),()=>{},patch)}>
        {entry.directory?<FolderArt />:<CabinetIcon name="list" />}<strong>{entry.name}</strong>
      </button>
      <button className="shortcut-more" aria-label={'Options for '+entry.name} aria-expanded={menu===entry.path}
        onClick={()=>patch({menu:menu===entry.path?null:entry.path})}>⋯</button>
    </div>
    {menu===entry.path && <div className="panel-actions">
      {['rename','copy','move'].map(action=><button key={action} onClick={()=>patch({menu:null,form:{kind:action,path:entry.path,name:action==='rename'?entry.name:entry.path+' copy'}})}>{action}</button>)}
      <button className="k-danger" onClick={()=>patch({menu:null,confirm:{kind:'trash',path:entry.path}})}>Trash…</button>
      {entry.directory && <button onClick={()=>save([...data,{id:uid(),name:entry.name,path:entry.path,parent:state.folder||null,color:0}])}>Save shortcut</button>}
    </div>}
  </div>)}
  {!shortcuts.length && !entries.length && <div className="empty">{state.search?'No matching folders':current?'No items here':'No favorite folders yet'}</div>}
</div>}
{state.confirm && <div className="cabinet-options">Confirm {state.confirm.kind==='remove'?'shortcut removal':'move to Trash'} · {state.confirm.path||state.confirm.name}
 <button className="k-danger" onClick={()=>{const c=state.confirm;if(c.kind==='remove'){
 const removed=new Set([c.id]);let changed=true;while(changed){changed=false;for(const x of data)if(removed.has(x.parent)&&!removed.has(x.id)){removed.add(x.id);changed=true;}}
 save(data.filter(x=>!removed.has(x.id)),{confirm:null,folder:removed.has(state.folder)?null:state.folder});
 }else perform(bridge({op:'external',action:'trash',path:c.path}),()=>{patch({confirm:null});load(current.path);},patch);}}>Confirm</button>
 <button onClick={()=>patch({confirm:null})}>Close</button></div>}

{state.confirmAction && <div className="cabinet-options">Confirm {state.confirmAction.action} from {state.confirmAction.path} to {state.confirmAction.destination}
 <button onClick={()=>perform(bridge({op:'external',...state.confirmAction}),()=>{patch({confirmAction:null});load(current.path);},patch)}>Confirm</button>
 <button onClick={()=>patch({confirmAction:null})}>Close</button></div>}

        {error && <p role="alert">{error}</p>}
      </section>
      <style>{`

        .cabinet-panel{position:absolute;pointer-events:auto;box-sizing:border-box;max-width:100vw;max-height:100vh;color:#40363a;font:11px system-ui,sans-serif;width:272px;height:208px;display:grid;grid-template-rows:33px 58px 22px minmax(0,1fr);gap:5px;padding:10px;border:1px solid #f1eee2;border-radius:12px;background:#e9e4d6;overflow:hidden;box-shadow:0 8px 24px #21313275}
        .cabinet-panel header{display:flex;justify-content:space-between;align-items:center;gap:6px}
        .cabinet-panel .eyebrow{font-size:8px;font-weight:750;letter-spacing:.13em;text-transform:uppercase;color:#70565b}
        .cabinet-panel .eyebrow span{margin-right:4px}
        .cabinet-panel h1{font:normal 25px/1 Georgia,serif;margin:2px 0 0}
        .cabinet-panel .cabinet-art{display:block;width:100%;height:58px;border-radius:6px;background:#d3d9cd}
        .cabinet-panel .plant-leaf{transform-origin:215px 36px;animation:cabinet-leaf 7s steps(2,end) infinite alternate}
        @keyframes cabinet-leaf{
        to{transform:rotate(5deg)}}
        .cabinet-panel button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:5px;background:#d6ded3;color:inherit;box-shadow:0 2px 0 #a3a99b;padding:2px 6px;font:650 10px system-ui;cursor:pointer;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s}
        .cabinet-panel button:hover{background:#cbd8cc}
        .cabinet-panel button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .cabinet-panel .primary{background:#824d50;color:#fff1d7;box-shadow:0 2px 0 #5b474b}
        .cabinet-panel .primary:hover{background:#955c60}
        .cabinet-panel .add{width:25px;height:22px;padding:2px}
        .cabinet-panel .cabinet-icon{width:13px;height:13px;flex:none;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
        .cabinet-panel .toolbar{display:grid;grid-template-columns:1fr 69px 23px;gap:5px;align-items:center;padding-bottom:2px}
        .cabinet-panel .toolbar strong{font-size:8px;text-transform:uppercase;letter-spacing:.095em;color:#62575a}
        .cabinet-panel .toolbar button{height:20px}
        .cabinet-panel .search{display:flex;align-items:center;gap:3px;min-width:0;height:20px;padding:0 4px;border:1px solid #bbb5a6;border-radius:5px;background:#f5efe2}
        .cabinet-panel .search input{appearance:none;min-width:0;width:100%;padding:0;border:0;background:transparent;color:inherit;font:9px system-ui}
        .cabinet-panel .search input::placeholder{color:#655d5b}
        .cabinet-panel .search svg{width:11px;height:11px}
        .cabinet-panel .grid-icon,.cabinet-panel .list-icon{display:flex}
        .cabinet-panel .list-icon,.cabinet-panel [aria-pressed=true] .grid-icon{display:none}
        .cabinet-panel [aria-pressed=true] .list-icon{display:flex}
        .cabinet-panel .cabinet-content{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#a59c8d transparent;padding:1px 2px}
        .cabinet-panel .favorites{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
        .cabinet-panel .favorites.list-view{grid-template-columns:1fr}
        .cabinet-panel .folder{min-width:0;min-height:24px;display:grid;grid-template-columns:17px minmax(0,1fr) 10px;gap:5px;padding:2px 5px;text-align:left;background:#f3ecde;box-shadow:0 1px 0 #aca29680;--folder:#94AAB6;--folder-dark:#798F9F;--folder-light:#BECED1}
        .cabinet-panel .folder strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9px}
        .cabinet-panel .folder small{font-size:8px;text-align:right;color:#685d5a}
        .cabinet-panel .folder.sage{--folder:#9DAE96;--folder-dark:#788F7A;--folder-light:#B8C8B2}
        .cabinet-panel .folder.ochre{--folder:#BDAE85;--folder-dark:#A2926B;--folder-light:#D5C6A4}
        .cabinet-panel .folder.clay{--folder:#C79D88;--folder-dark:#AA816E;--folder-light:#DDB7A4}
        .cabinet-panel .folder.lilac{--folder:#ABA5BF;--folder-dark:#8C84A4;--folder-light:#CBC2D8}
        .cabinet-panel .folder.sand{--folder:#C7B697;--folder-dark:#AA9879;--folder-light:#D9CAAF}
        .cabinet-panel .folder-art{width:17px;height:14px}
        .cabinet-panel .folder:hover{background:#e9dfce}
        .cabinet-panel .panel-head{display:flex;align-items:center;gap:5px;padding-bottom:3px}
        .cabinet-panel .panel-head strong{flex:1}
        .cabinet-panel .panel-head button{box-shadow:none;padding:1px 4px}
        .cabinet-panel .placeholder-row{padding:3px 5px;margin-top:3px;background:#f3ecde;border-radius:4px}
        .cabinet-panel .placeholder-row small{color:#685d5a}
        .cabinet-panel .panel-actions{display:flex;gap:5px;padding:3px 0}
        .cabinet-panel .cabinet-content label{display:flex;align-items:center;gap:5px}
        .cabinet-panel .cabinet-content label input{min-width:0;flex:1;padding:3px 5px;border:1px solid #bbb5a6;border-radius:4px;background:#f5efe2;color:inherit;font:inherit}
        .cabinet-panel [hidden]{display:none!important}
        .cabinet-panel button:focus-visible,.cabinet-panel input:focus-visible,.cabinet-panel .cabinet-content:focus-visible{outline:2px solid #824d50;outline-offset:1px}
        @media(prefers-reduced-motion:reduce){
        .cabinet-panel *{animation:none!important;transition:none!important}}

        .cabinet-panel *{box-sizing:border-box}
        .cabinet-panel .cabinet-drag{position:absolute;z-index:1;top:1px;right:3px;padding:0 3px;opacity:.65;background:transparent;box-shadow:none;cursor:grab}
        .cabinet-panel .toolbar-back{min-width:0;justify-content:flex-start;padding:1px 3px;box-shadow:none;background:transparent}
        .cabinet-panel .toolbar-back strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .cabinet-panel .shortcut{min-width:0}
        .cabinet-panel .shortcut.expanded{grid-column:1/-1}
        .cabinet-panel .shortcut-row{display:grid;grid-template-columns:minmax(0,1fr) 17px;align-items:center;gap:2px}
        .cabinet-panel .shortcut-more{padding:1px 2px;box-shadow:none;background:transparent}
        .cabinet-panel .panel-actions{flex-wrap:wrap}
        .cabinet-panel .cabinet-options{background:#f3ecde;border-radius:5px;padding:5px;overflow-wrap:anywhere}
        .cabinet-panel .cabinet-options label{margin-bottom:5px}
        .cabinet-panel .cabinet-options button{margin:1px 3px 2px 0}
        .cabinet-panel .empty{font-size:10px;color:#685d5a;padding:5px}
        .cabinet-panel .k-danger{color:#853f47}
      `}</style>
    </section>
  </div>;
};
