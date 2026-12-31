import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const key = "komorebi.notes.v1";
const widgetId = "notes";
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
function WritingDesk() {
  return <svg className="writing-desk" viewBox="0 0 104 54" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#BDC9C3" d="M2 7h100v43H2z"/><path fill="#D2D8C9" d="M3 8h98v30H3z"/>
    <path fill="#B8A286" d="M2 38h100v12H2z"/><path fill="#D3B996" d="M2 38h100v3H2z M8 46h29v1H8z M74 46h20v1H74z"/>
    <path fill="#9B8973" d="M10 23h53v24H10z"/><path fill="#F5E8CA" d="M9 21h53v23H9z"/>
    <path fill="#DAC9A7" d="m10 22 26 17 25-17v3L36 42 10 25z M10 42l16-10 2 2-16 10z M61 42 46 32l-2 2 15 10z"/>
    <path fill="#B9655E" d="M32 34h8v2h2v5h-2v2h-8v-2h-2v-5h2z"/><path fill="#DD9782" d="M33 36h6v2h-5v3h-2v-4h1z"/>
    <path fill="#F4E5C9" d="M45 11h29v25H45z"/><path fill="#AEC0BD" d="M48 15h15v1H48z M48 20h18v1H48z M48 25h11v1H48z"/>
    <path fill="#CA865F" d="M65 13h6v7h-6z"/><path fill="#E7AB7A" d="M66 14h4v4h-4z"/>
    <path fill="#859995" d="M69 34h28v13H69z"/><path fill="#416278" d="M74 27h18v5h4v13H70V32h4z"/>
    <path fill="#597D90" d="M72 34h5v9h-5z M79 31h12v2H79z"/><path fill="#293E51" d="M91 35h5v10h-5z M75 23h16v5H75z"/>
    <path fill="#B29066" d="M75 23h16v2H75z"/><path fill="#F0D8A7" d="M79 36h10v5H79z"/><path fill="#688797" d="M81 38h6v1h-6z"/>
    <path fill="#354C5D" d="M39 49h35v3H39z"/><path fill="#567888" d="M39 49h31v1H39z"/><path fill="#CAAC78" d="M73 49h5v3h-5z M78 50h4v1h-4z"/>
    <path className="ink-shine" fill="#D9ECE3" d="M74 34h2v2h-2z M72 36h2v4h-2z"/>
    <path fill="#E8B981" d="M63 13h2v5h-2z M66 15h3v1h-3z M84 37h2v1h-2z"/>
    <path fill="#9D7593" d="M26 23h8v1h-8z M24 25h5v1h-5z M53 28h9v1h-9z"/>
    <path fill="#D4A780" d="M13 48h10v1H13z M90 48h8v1h-8z"/>
  </svg>;
}

function NoteIcon({name}) {
  const paths={plus:'M8 3v10M3 8h10',archive:'M3 5h10v8H3z M2 3h12v3H2z M6 8h4',search:'M10 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 3 4 4',pin:'m6 3 7 5-2 2-2-1-3 3-2-2 3-3-2-2z M4 12l-2 2',close:'m4 4 8 8m0-8-8 8'};
  return <svg className="note-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}

const palette = [
  { name:'Honey', color:'#f4e1b4' }, { name:'Sage', color:'#dce3c6' },
  { name:'Blue', color:'#dce6e6' }, { name:'Rose', color:'#eac8c1' },
  { name:'Lavender', color:'#ddd5e7' }
];
const paper = index => palette[index]?.color || palette[0].color;

export const render = (state, dispatch) => {
  const { data, position, form, menu, error, archive, search } = state;
  function patch(value) { dispatch({ type:'PATCH', patch:value }); }
  function save(next, extra={}) {
    try { localStorage.setItem(key,JSON.stringify(next)); patch({ data:next, form:null, menu:null, error:'', ...extra }); }
    catch { patch({ error:'Could not save changes.' }); }
  }
  function drag(event) {
    beginDrag(event,position,event.currentTarget.closest('.quick-notes'),(next,active)=>patch({position:next,dragging:active}));
  }
  function updateNote(changes) {
    const next = { ...form, ...changes };
    if (!next.id && !next.text) { patch({ form:next }); return; }
    next.id = next.id || uid();
    const { kind, ...note } = next;
    const updated = data.some(item => item.id === note.id)
      ? data.map(item => item.id === note.id ? { ...item, ...note } : item)
      : [note, ...data];
    save(updated, { form:next });
  }
  function reorder(event, target) {
    event.preventDefault();
    const from = data.find(item => item.id === event.dataTransfer.getData('text/plain'));
    if (!from || from.id === target.id) return;
    const list = data.filter(item => item.id !== from.id);
    list.splice(list.findIndex(item => item.id === target.id), 0, from);
    save(list);
  }
  const noteList = data.filter(note => Boolean(note.archived) === Boolean(archive)
    && note.text.toLowerCase().includes((search || '').toLowerCase()))
    .sort((a,b) => Number(b.pinned) - Number(a.pinned));
  const close = () => patch({ form:null, menu:null, error:'' });
  return <div onKeyDown={event => { if (event.key === 'Escape') close(); }}>
    <section className="quick-notes" data-layout-id={widgetId} style={{left:position.x,top:position.y}}>
      {widgetDraggingEnabled && <button className="notes-drag" title="Drag to move" aria-label="Move Quick Notes" onMouseDown={drag}>⠿</button>}
      <header><div><div className="eyebrow"><span lang="ja">手帖</span> Stationery</div><h1>Quick Notes</h1></div><WritingDesk /></header>
      <div className="tools">
        <button className="primary" aria-expanded={form?.kind==='new'} onClick={()=>patch({form:form?.kind==='new'?null:{kind:'new',text:'',color:0,archived:false},menu:null,archive:false})}><NoteIcon name="plus" />Note</button>
        <label className="search"><NoteIcon name="search" /><input type="search" aria-label="Search notes" placeholder="Search" value={search||''} onChange={event=>patch({search:event.target.value})}/></label>
        <button aria-label={archive?'Show active notes':'Show archive'} title={archive?'Active notes':'Archive'} aria-pressed={!!archive} onClick={()=>patch({archive:!archive,form:null,menu:null})}><NoteIcon name="archive" /></button>
      </div>
      <div className="note-list" role="region" aria-label={archive?'Archived notes':'Notes'} tabIndex={0}>
        {noteList.map(note=>{
          const [first,...rest] = note.text.trim().split('\n');
          return <div className="note" key={note.id} style={{background:paper(note.color)}} draggable
            onDragStart={event=>event.dataTransfer.setData('text/plain',note.id)}
            onDragOver={event=>event.preventDefault()} onDrop={event=>reorder(event,note)}>
            <button className="note-open" onClick={()=>patch({form:{...note,kind:'edit'},menu:null})}>
              <span className="note-title">{note.pinned && <NoteIcon name="pin" />}{first || 'Empty note'}</span>
              {rest.length > 0 && <span className="snippet">{rest.join(' ')}</span>}
            </button>
            <button className="note-more" aria-label="Note options" aria-expanded={menu===note.id} onClick={()=>patch({menu:menu===note.id?null:note.id})}>⋯</button>
            {menu===note.id && <div className="note-actions">
              <button onClick={()=>save(data.map(item=>item.id===note.id?{...item,pinned:!item.pinned}:item))}>{note.pinned?'Unpin':'Pin'}</button>
              <button onClick={()=>save(data.map(item=>item.id===note.id?{...item,archived:!item.archived}:item))}>{note.archived?'Restore':'Archive'}</button>
              <button className="danger" onClick={()=>patch({form:{kind:'delete',id:note.id},menu:null})}>Delete…</button>
            </div>}
          </div>;
        })}
        {!noteList.length && <div className="empty">{search?'No matching notes':archive?'No archived notes':'No notes yet'}</div>}
      </div>
      {form && <div className="note-editor" role="region" aria-label={form.kind==='delete'?'Delete note':'Note editor'}
        style={{background:form.kind==='delete'?undefined:paper(form.color)}}>
        <div className="editor-head"><strong>{form.kind==='delete'?'Delete this note?':form.id?'Edit note':'New note'}</strong>
          <button aria-label="Close note panel" onClick={close}><NoteIcon name="close" /></button></div>
        {form.kind==='delete' ? <button className="danger" onClick={()=>save(data.filter(note=>note.id!==form.id))}>Confirm delete</button>
          : <div>
            <textarea autoFocus aria-label="Note text" value={form.text} onChange={event=>updateNote({text:event.target.value})} placeholder="Write a thought…"/>
            <div className="swatches" aria-label="Note paper color">{palette.map(({name,color},index)=>
              <button key={name} style={{'--paper':color}} aria-label={name} aria-pressed={form.color===index}
                onClick={()=>updateNote({color:index})}/>)}</div>
          </div>}
      </div>}
      {error && <p className="notes-error" role="alert">{error}</p>}
      <style>{`

        .quick-notes{position:absolute;pointer-events:auto;box-sizing:border-box;max-width:100vw;max-height:100vh;color:#263e4b;font:11px system-ui,sans-serif;width:264px;height:208px;display:grid;grid-template-rows:52px 24px minmax(0,1fr);gap:6px;padding:10px;border:1px solid #fff4df;border-radius:12px;background:#f0e7d5;overflow:hidden;box-shadow:0 8px 24px #1c2b3470}
        .quick-notes header{display:flex;justify-content:space-between;align-items:center;gap:3px}
        .quick-notes .eyebrow{font-size:8px;font-weight:750;letter-spacing:.14em;text-transform:uppercase;color:#567078}
        .quick-notes .eyebrow span{margin-right:3px}
        .quick-notes h1{font:normal 24px/1.05 Georgia,serif;margin:3px 0 0;white-space:nowrap}
        .quick-notes .writing-desk{width:100px;height:52px;flex:none;border-radius:5px}
        .quick-notes .ink-shine{animation:quick-notes-ink-light 6s steps(3,end) infinite alternate}
        @keyframes quick-notes-ink-light{
        to{opacity:.45}}
        .quick-notes .tools{display:grid;grid-template-columns:auto minmax(0,1fr) 26px;gap:6px;padding-bottom:2px}
        .quick-notes button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:5px;background:#d6e0db;color:inherit;box-shadow:0 2px 0 #9baea9;padding:3px 6px;font:650 10px system-ui;cursor:pointer;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,background .15s}
        .quick-notes button:hover{background:#c8dad5}
        .quick-notes button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .quick-notes .primary{background:#385c70;color:#fff2d8;box-shadow:0 2px 0 #263f51}
        .quick-notes .primary:hover{background:#426c80}
        .quick-notes button[aria-pressed=true]{outline:1px solid #385c70;outline-offset:1px}
        .quick-notes .note-icon{width:12px;height:12px;flex:none;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
        .quick-notes .search{min-width:0;display:flex;align-items:center;gap:3px;padding:0 5px;background:#faf3e3;border:1px solid #c4bda7;border-radius:5px}
        .quick-notes .search input{width:100%;min-width:0;appearance:none;background:transparent;border:0;color:inherit;font:10px system-ui;padding:2px 0}
        .quick-notes .search input::placeholder{color:#596a6c}
        .quick-notes button:focus-visible,.quick-notes input:focus-visible,.quick-notes textarea:focus-visible,.quick-notes .note-list:focus-visible{outline:2px solid #507387;outline-offset:1px}
        .quick-notes .note-list{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#9baea9 transparent;padding:2px}
        .quick-notes .note{width:100%;display:block;text-align:left;background:#dce6e6;border-radius:5px;box-shadow:0 1px 0 #9dadae;padding:5px 8px;margin:0 0 5px}
        .quick-notes .note.pinned{background:#f4e1b4;box-shadow:0 1px 0 #c3a879}
        .quick-notes .note:hover,.quick-notes .note.pinned:hover{filter:brightness(.97)}
        .quick-notes .note-title{display:flex;align-items:center;gap:4px;font-size:10px}
        .quick-notes .pinned .note-icon{color:#9f594f;width:10px;height:10px}
        .quick-notes .snippet{display:block;font-size:9px;font-weight:400;line-height:1.2;margin-top:2px;color:#48595d;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
        .quick-notes .note[hidden],.quick-notes .empty[hidden],.quick-notes .note-editor[hidden]{display:none}
        .quick-notes .empty{padding:7px 4px;color:#596a6c}
        .quick-notes .note-editor{position:absolute;inset:98px 10px 10px;overflow:auto;overscroll-behavior:contain;padding:6px;border-radius:6px;background:#f4e1b4;border:1px solid #b9a581;box-shadow:0 3px 10px #2c3f4930;animation:quick-notes-editor-in .19s ease-out}
        .quick-notes .editor-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:3px}
        .quick-notes .editor-head button{box-shadow:none;background:transparent;padding:1px 3px}
        .quick-notes .note-editor textarea{display:block;width:100%;height:42px;padding:4px;border:1px solid #a9b7ad;border-radius:4px;background:#fff8e9;color:inherit;resize:vertical;font:11px system-ui}
        .quick-notes .swatches{display:flex;align-items:center;gap:6px;margin-top:3px}
        .quick-notes .swatches button{width:14px;height:14px;border:1px solid #627579;box-shadow:none;padding:0;border-radius:50%;background:var(--paper)}
        .quick-notes [data-color=honey]{--paper:#f4e1b4}
        .quick-notes [data-color=blue]{--paper:#dce6e6}
        .quick-notes [data-color=rose]{--paper:#eac8c1}
        .quick-notes [data-color=sage]{--paper:#dce3c6}
        .quick-notes [data-color=lavender]{--paper:#ddd5e7}
        .quick-notes .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
        @keyframes quick-notes-editor-in{
        from{opacity:.6;transform:translateY(3px)}}
        @media(prefers-reduced-motion:reduce){
        .quick-notes *{animation:none!important;transition:none!important}}

        .quick-notes *{box-sizing:border-box}
        .quick-notes .notes-drag{position:absolute;right:3px;top:1px;z-index:2;padding:0 3px;background:transparent;box-shadow:none;cursor:grab;opacity:.65}
        .quick-notes .note{position:relative;padding:0;cursor:grab}
        .quick-notes .note-open{width:100%;min-width:0;display:block;text-align:left;background:transparent;box-shadow:none;padding:5px 24px 5px 8px}
        .quick-notes .note-open:hover,.quick-notes .note-more:hover{background:#ffffff38}
        .quick-notes .note-title{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .quick-notes .note-title svg{vertical-align:middle;margin-right:4px;color:#9f594f}
        .quick-notes .note-more{position:absolute;right:3px;top:2px;padding:1px 3px;background:transparent;box-shadow:none}
        .quick-notes .note-actions{display:flex;flex-wrap:wrap;gap:4px;padding:0 5px 5px}
        .quick-notes .danger{color:#8d413f}
        .quick-notes .notes-error{position:absolute;left:10px;right:10px;bottom:3px;margin:0;padding:3px 5px;background:#f0e7d5;color:#8d413f}
      `}</style>
    </section>
  </div>;
};
