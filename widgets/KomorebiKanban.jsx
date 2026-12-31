// Desktop placement follows the perimeter widget map.
import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const storage = 'komorebi.kanban.v1';
const weeklyStorage = 'komorebi.weekly.v1';
const columns = [
  { id: 'todo', name: 'To do', color: '#a99474' },
  { id: 'doing', name: 'In progress', color: '#b77d60' },
  { id: 'done', name: 'Done', color: '#80977d', completed: true }
];
const initialData = { boards: [{ id: 'main', name: 'Project board', columns, cards: [] }], board: 'main' };
export const initialState = {
  data: initialData, position: { x: 400, y: 440 }, weekly: [], form: null, menu: null, dragging: false, error: ''
};
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    return saved && Array.isArray(saved.data?.boards) && saved.data.boards.length ? saved : null;
  } catch { return null; }
}
function readWeekly() {
  try { return JSON.parse(localStorage.getItem(weeklyStorage))?.data?.objectives || []; }
  catch { return []; }
}
export const init = dispatch => {
  const saved = read();
  if (saved) dispatch({ type: 'PATCH', patch: saved });
  let signature = '';
  function refresh() {
    const weekly = readWeekly();
    const next = JSON.stringify(weekly);
    if (next !== signature) {
      signature = next;
      dispatch({ type: 'PATCH', patch: { weekly } });
    }
  }
  refresh();
  window.addEventListener('storage', refresh);
  setInterval(refresh, 5000);
  dispatch({ type: 'PATCH', patch: { position: restorePosition('kanban') } });
};
export const updateState = (event, previous) =>
  event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;
function id() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }

function WorkshopArt() {
  return <svg className="workshop-art" viewBox="0 0 146 66" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#A07859" d="M1 5h144v58H1z"/>
    <path fill="#C39D77" d="M4 8h138v52H4z"/>
    <path fill="#A97F62" d="M4 17h138v1H4z M4 29h138v1H4z M4 41h138v1H4z"/>
    <path fill="#694739" d="M13 10h45v31H13z"/>
    <path fill="#B58A63" d="M15 12h41v27H15z"/>
    <path stroke="#886348" strokeDasharray="1 4" d="M17 15h37m-37 5h37m-37 5h37m-37 5h37m-37 5h37"/>
    <path fill="#E2D7BA" d="M20 16h10v4h-3v3h-4v-3h-3z M39 15h4v5h-4v3h-2v-5h2z M47 16h5v2h-2v12h-2V18h-1z"/>
    <path fill="#785141" d="M24 22h3v12h-3z M36 21h2v9h-2z"/>
    <path fill="#7A5140" d="M98 12h35v30H98z"/>
    <path fill="#D6DCC1" d="M101 15h29v24h-29z"/>
    <path fill="#ADC1B6" d="M101 25h29v14h-29z"/>
    <path fill="#789A91" d="M101 34h6v-3h6v-4h5v2h5v3h7v7h-29z"/>
    <path fill="#9C7653" d="M114 14h2v26h-2z M100 24h31v2h-31z"/>
    <path fill="#E9D5A1" d="M121 17h6v3h-6z"/>
    <path fill="#533B32" d="M65 9h15v2H65z M73 10h2v9h-2z M67 22l4-6h6l5 6z"/>
    <path className="lamp" fill="#EFC687" d="M68 22h13v2H68z M73 25h4v2h-4z"/>
    <path fill="#674537" d="M7 47h132v6H7z M13 52h6v11h-6z M127 52h6v11h-6z M19 56h108v3H19z"/>
    <path fill="#D2A57A" d="M6 45h134v4H6z"/>
    <path fill="#E7D3B0" d="M44 44h23l8 2H50z M53 42h21v2H53z"/>
    <path fill="#B76D4C" d="M60 42h17v1H60z M77 42h3v1h-3z"/>
    <path fill="#536F6C" d="M94 43h26v3H94z M97 41h6v4h-6z M109 40h6v5h-6z M104 46h7v3h-7z"/>
    <path fill="#8CA49A" d="M97 40h6v1h-6z M109 39h6v1h-6z M113 44h8v1h-8z"/>
    <path fill="#879879" d="M24 41v-8h2v8z M21 33h3v3h-3z M26 30h4v4h-4z"/>
    <path fill="#A75E46" d="M20 39h11v3h-1v4h-8v-4h-2z"/>
    <path fill="#EEF0C7" d="M75 35h1v1h-1z M83 30h1v1h-1z M64 33h1v1h-1z"/>
    <path fill="#F5C88F" opacity=".75" d="M12 46h23v1H12z M80 46h12v1H80z M124 46h13v1h-13z"/>
    <path fill="#D5AA7B" d="M31 16h2v2h-2z M38 16h2v2h-2z M31 23h2v2h-2z M38 23h2v2h-2z"/>
    <path fill="#9D6C57" d="M34 57h17v1H34z M58 57h9v1h-9z M99 55h21v1H99z"/>
  </svg>;
}

export const render = (state, dispatch) => {
  const { data, position, weekly, form, menu, dragging, error } = state;
  const board = data.boards.find(item => item.id === data.board) || data.boards[0];
  function patch(value) { dispatch({ type: 'PATCH', patch: value }); }
  function save(value) {
    const next = { ...state, ...value };
    try {
      localStorage.setItem(storage, JSON.stringify({ data: next.data, position: next.position }));
      patch({ form: null, menu: null, error: '', ...value });
    } catch { patch({ error: 'Could not save the board.' }); }
  }
  function saveBoard(next) {
    save({ data: { ...data, boards: data.boards.map(item => item.id === board.id ? next : item) } });
  }
  function updateForm(value) { patch({ form: { ...form, ...value } }); }
  function show(kind, values = {}) {
    const same = form?.kind === kind && (form.id || '') === (values.id || '') &&
      (kind !== 'card' || form.column === values.column);
    patch({ form: same ? null : { kind, ...values }, menu: null });
  }
  function cardInfo(card) {
    const linked = card.weeklyId && weekly.find(item => item.id === card.weeklyId);
    const done = board.columns.find(col => col.completed);
    const fallback = board.columns.find(col => !col.completed);
    let column = card.column;
    if (linked && done && fallback) {
      if (linked.completed) column = done.id;
      else if (column === done.id) column = fallback.id;
    }
    return { ...card, column, title: linked?.text || card.title, missing: Boolean(card.weeklyId && !linked) };
  }
  function moveCard(cardId, column, beforeId = null) {
    const card = board.cards.find(item => item.id === cardId);
    if (!card || cardId === beforeId) return;
    const destination = board.columns.find(item => item.id === column);
    if (!destination) return;
    if (card.weeklyId) {
      const record = JSON.parse(localStorage.getItem(weeklyStorage) || 'null');
      const objective = record?.data?.objectives?.find(item => item.id === card.weeklyId);
      if (!objective) { patch({ error: 'Linked weekly objective is unavailable.' }); return; }
      const completed = Boolean(destination.completed);
      try {
        objective.completed = completed;
        localStorage.setItem(weeklyStorage, JSON.stringify(record));
        patch({ weekly: record.data.objectives });
      } catch { patch({ error: 'Could not update the weekly objective.' }); return; }
    }
    const cards = board.cards.filter(item => item.id !== cardId);
    const index = beforeId ? cards.findIndex(item => item.id === beforeId) : -1;
    cards.splice(index < 0 ? cards.length : index, 0, { ...card, column });
    saveBoard({ ...board, cards });
  }
  function submit() {
    if (!form) return;
    const title = form.title?.trim();
    if (form.kind === 'card' && title) {
      const card = { id: form.id || id(), title, description: form.description || '', tag: form.tag || '',
        column: form.column, weeklyId: form.weeklyId || '', archived: false };
      if (card.weeklyId) {
        const linked = weekly.find(item => item.id === card.weeklyId);
        if (!linked || data.boards.some(b => b.cards.some(c => c.weeklyId === card.weeklyId && c.id !== card.id))) {
          patch({ error: 'That objective is unavailable or already linked.' }); return;
        }
        card.title = linked.text;
        const target = board.columns.find(col => Boolean(col.completed) === Boolean(linked.completed));
        if (target) card.column = target.id;
      }
      saveBoard({ ...board, cards: form.id
        ? board.cards.map(item => item.id === form.id ? card : item) : [...board.cards, card] });
    }
    if (form.kind === 'board' && title) {
      if (form.id) saveBoard({ ...board, name: title });
      else {
        const next = { id: id(), name: title, columns: columns.map(col => ({ ...col })), cards: [] };
        save({ data: { boards: [...data.boards, next], board: next.id } });
      }
    }
    if (form.kind === 'column' && title) {
      const column = { id: form.id || id(), name: title, color: form.color || '#a99474', completed: Boolean(form.completed) };
      const next = form.id ? board.columns.map(item => item.id === form.id ? column : item) : [...board.columns, column];
      if (next.filter(item => item.completed).length > 1) {
        patch({ error: 'Only one column can mark cards complete.' }); return;
      }
      if (!next.some(item => item.completed) || !next.some(item => !item.completed)) {
        patch({ error: 'Keep a completed column and an open column.' }); return;
      }
      saveBoard({ ...board, columns: next });
    }
  }
  function reorderColumn(index, direction) {
    const next = [...board.columns];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    save({ data: { ...data, boards: data.boards.map(item => item.id === board.id
      ? { ...board, columns: next } : item) }, form: { kind: 'columns' } });
  }
  function drag(event) {
    beginDrag(event, position, event.currentTarget.closest('.kanban-board'), (next, active) => {
      if (active) patch({ position: next, dragging: true });
      else { save({ position: next }); patch({ dragging: false }); }
    });
  }
  function drop(event, column, before) {
    event.preventDefault();
    const cardId = event.dataTransfer.getData('text/plain');
    if (cardId) moveCard(cardId, column, before);
    patch({ dropColumn: null });
  }
  function addCard(column) { show('card', { title: '', description: '', tag: '', column }); }
  return <div onKeyDown={event => { if (event.key === 'Escape') patch({ form: null, menu: null }); }}>
    <section className="kanban-board" data-layout-id="kanban" style={{ left: position.x, top: position.y }}>
      <div className="workbench-content">
      {widgetDraggingEnabled && <button className="kanban-drag" onMouseDown={drag} title="Drag to move">⠿</button>}
      <header>
        <div className="workbench-heading">
          <div className="kanban-eyebrow"><span lang="ja">工房</span> Workbench</div>
          <h1 title={board.name}>{board.name}</h1>
          <select className="board-switch" value={board.id} aria-label="Select board" onChange={event => save({ data: { ...data, board: event.target.value } })}>
            {data.boards.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        <WorkshopArt />
      </header>
      <div className="kanban-toolbar">
        <button className="kanban-primary" onClick={() => addCard(board.columns[0].id)} aria-expanded={form?.kind === 'card' && !form.id}>＋ New card</button>
        <button onClick={() => show('board', { title: '' })} aria-expanded={form?.kind === 'board' && !form.id}>New board</button>
        <button onClick={() => show('columns')} aria-expanded={form?.kind === 'columns'}>Columns</button>
        <button onClick={() => show('archive')} aria-expanded={form?.kind === 'archive'}>Archive</button>
      </div>
      <div className="workbench-stage">
      {form && <div className="kanban-form" key={form.kind} role="region" aria-label="Board options" tabIndex={0}>
        <div className="kanban-form-head">
          <strong>{({ card: form.id ? 'Edit card' : 'New card', board: form.id ? 'Rename board' : 'New board',
            column: form.id ? 'Edit column' : 'New column', columns: 'Columns', archive: 'Archived cards',
            delete: 'Delete card?', removeColumn: 'Remove column?' })[form.kind]}</strong>
          <button onClick={() => patch({ form: null, error: '' })} aria-label="Close panel">×</button>
        </div>
        {['card', 'board', 'column'].includes(form.kind) && <div className="kanban-fields">
          <label>Name<input value={form.title || ''} onChange={event => updateForm({ title: event.target.value })} /></label>
          {form.kind === 'card' && <div>
            <label>Description<textarea value={form.description || ''} onChange={event => updateForm({ description: event.target.value })} /></label>
            <label>Category<input value={form.tag || ''} onChange={event => updateForm({ tag: event.target.value })} /></label>
            <label>Column<select value={form.column} onChange={event => updateForm({ column: event.target.value })}>
              {board.columns.map(col => <option key={col.id} value={col.id}>{col.name}</option>)}
            </select></label>
            {!form.id && <label>Link weekly objective<select value={form.weeklyId || ''} onChange={event => {
              const linked = weekly.find(item => item.id === event.target.value);
              updateForm({ weeklyId: event.target.value, title: linked?.text || form.title });
            }}>
              <option value="">None</option>
              {weekly.map(item => <option key={item.id} value={item.id}>{item.text} · {item.week}</option>)}
            </select></label>}
          </div>}
          {form.kind === 'column' && <label className="check-label"><input type="checkbox" checked={Boolean(form.completed)}
            onChange={event => updateForm({ completed: event.target.checked })} /> Marks completion</label>}
          <button className="kanban-primary" disabled={!form.title?.trim()} onClick={submit}>Save</button>
        </div>}
        {form.kind === 'columns' && <div className="column-settings">
          {board.columns.map((col, index) => <div key={col.id}><span>{col.name}</span>
            <button disabled={index === 0} onClick={() => reorderColumn(index, -1)} aria-label="Move column left">←</button>
            <button disabled={index === board.columns.length - 1} onClick={() => reorderColumn(index, 1)} aria-label="Move column right">→</button>
            <button onClick={() => show('column', { ...col, title: col.name })}>Edit</button>
            {board.columns.length > 2 && <button onClick={() => show('removeColumn', { id: col.id, destination: '' })}>Remove</button>}
          </div>)}
          <button onClick={() => show('column', { title: '', color: '#a99474' })}>+ Column</button>
          <button onClick={() => show('board', { id: board.id, title: board.name })}>Rename board</button>
        </div>}
        {form.kind === 'removeColumn' && <div>
          <label>Move cards to<select value={form.destination} onChange={event => updateForm({ destination: event.target.value })}>
            <option value="">Choose column</option>
            {board.columns.filter(col => col.id !== form.id).map(col => <option key={col.id} value={col.id}>{col.name}</option>)}
          </select></label>
          <button disabled={!form.destination || board.columns.find(c => c.id === form.id)?.completed} onClick={() =>
            saveBoard({ ...board, columns: board.columns.filter(col => col.id !== form.id),
              cards: board.cards.map(card => card.column === form.id ? { ...card, column: form.destination } : card) })}>Remove column</button>
        </div>}
        {form.kind === 'archive' && <div>
          {board.cards.filter(card => card.archived).map(card => <div className="archive-row" key={card.id}>
            <span>{card.title}</span><button onClick={() => saveBoard({ ...board,
              cards: board.cards.map(item => item.id === card.id ? { ...item, archived: false } : item) })}>Restore</button>
          </div>)}
          {!board.cards.some(card => card.archived) && <p>No archived cards.</p>}
        </div>}
        {form.kind === 'delete' && <button onClick={() => saveBoard({ ...board, cards: board.cards.filter(c => c.id !== form.id) })}>Confirm delete</button>}
      </div>}
      <div className="kanban-columns" hidden={!!form}>
        {board.columns.map(col => {
          const cards = board.cards.filter(card => !card.archived).map(cardInfo).filter(card => card.column === col.id);
          return <div className={'kanban-column ' + (col.completed ? 'lane-completed' : '') + (state.dropColumn === col.id ? ' drop-active' : '')} key={col.id}
            onDragOver={event => { event.preventDefault(); if (state.dropColumn !== col.id) patch({ dropColumn: col.id }); }}
            onDrop={event => drop(event, col.id)}>
            <div className="column-heading"><span className="column-dot" style={{ background: col.color }} />
              <strong>{col.name}</strong><span className="column-count">{cards.length}</span></div>
            <div className="kanban-card-list" role="region" aria-label={col.name + ' cards'} tabIndex={0}>
            {cards.map(card => <div className={'kanban-card' + (col.completed ? ' done-card' : '')} key={card.id}
              draggable={!card.missing} onDragStart={event => { event.dataTransfer.setData('text/plain', card.id); patch({ menu: null }); }}
              onDragEnd={() => patch({ dropColumn: null })}
              onDragOver={event => event.preventDefault()} onDrop={event => { event.stopPropagation(); drop(event, col.id, card.id); }}>
              <span className="card-pin" style={{ background: col.color }} />
              <div className="card-title">{card.title}</div>
              {card.tag && <small>{card.tag}</small>}
              {card.weeklyId && <small>{card.missing ? 'Link unavailable' : 'Linked objective'}</small>}
              <button className="card-menu-button" aria-label="Card actions" aria-expanded={menu === card.id}
                onClick={() => patch({ menu: menu === card.id ? null : card.id })}>⋯</button>
              {menu === card.id && <div className="card-actions">
                <label>Move to<select value={card.column} onChange={event => moveCard(card.id, event.target.value)}>
                  {board.columns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select></label>
                {!card.weeklyId && <button onClick={() => show('card', { ...card })}>Edit</button>}
                <button onClick={() => saveBoard({ ...board, cards: board.cards.map(c => c.id === card.id ? { ...c, archived: true } : c) })}>Archive</button>
                <button onClick={() => show('delete', { id: card.id })}>Delete</button>
              </div>}
            </div>)}
            </div>
            <button className="add-card" onClick={() => addCard(col.id)}
              aria-expanded={form?.kind === 'card' && !form.id && form.column === col.id}>+ Add card</button>
          </div>;
        })}
      </div>
      {error && <p className="workbench-error" role="alert">{error}</p>}
      </div>
      <footer>
        <span>{board.cards.filter(card => !card.archived).length} cards</span>
        <span>{board.cards.filter(card => !card.archived && board.columns.find(col => col.id === cardInfo(card).column)?.completed).length} completed</span>
      </footer>
      </div>
      <style>{`
        .kanban-board { position:absolute; pointer-events:auto; box-sizing:border-box; width:448px; height:272px; max-width:100vw; max-height:100vh; overflow:hidden; border:1px solid #f4dec3; border-radius:12px; background:#e9d5b9; color:#49362d; font:11px/1.35 system-ui,sans-serif; box-shadow:0 8px 24px #21171355; }
        .kanban-board * { box-sizing:border-box; }
        .kanban-board .workbench-content { height:100%; display:grid; grid-template-rows:66px 26px minmax(0,1fr) 14px; gap:7px; padding:11px; }
        .kanban-board header { display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .kanban-board .workbench-heading { min-width:0; }
        .kanban-board .kanban-eyebrow { color:#714e40; letter-spacing:.15em; font-size:8px; font-weight:750; text-transform:uppercase; }
        .kanban-board .kanban-eyebrow span { margin-right:4px; }
        .kanban-board h1 { font:normal 28px/1 Georgia,serif; margin:3px 0 5px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
        .kanban-board .workshop-art { width:146px; height:66px; border-radius:6px; flex:none; }
        .kanban-board .lamp { animation:workbench-lamp 7s steps(2,end) infinite alternate; }
        .kanban-board button { appearance:none; border:0; border-radius:6px; background:#dec2a2; color:inherit; box-shadow:0 2px 0 #b8906e; cursor:pointer; padding:4px 8px; font:650 10px system-ui; transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .14s,filter .14s; }
        .kanban-board button:hover { filter:brightness(1.05); }
        .kanban-board button:active { transform:translateY(2px); box-shadow:none; transition-duration:.08s; }
        .kanban-board button:disabled { opacity:.45; cursor:default; }
        .kanban-board :focus-visible { outline:2px solid #4e6f6c; outline-offset:1px; }
        .kanban-board input,.kanban-board select,.kanban-board textarea { max-width:100%; padding:3px 5px; border:1px solid #b8906e; border-radius:4px; color:inherit; background:#fff4e2; font:inherit; }
        .kanban-board .board-switch { font-size:9px; padding:1px 4px; background:#f0dfc6; border-color:transparent; }
        .kanban-board .kanban-drag { position:absolute; z-index:2; right:4px; top:1px; padding:0 3px; opacity:.65; cursor:grab; background:transparent; box-shadow:none; }
        .kanban-board .kanban-toolbar { display:flex; gap:6px; padding-bottom:2px; }
        .kanban-board .kanban-primary { background:#754e3d; color:#fff0da; box-shadow:0 2px 0 #4e342b; }
        .kanban-board .kanban-toolbar .kanban-primary { margin-right:auto; }
        .kanban-board .workbench-stage { position:relative; min-height:0; overflow:hidden; }
        .kanban-board .kanban-columns { height:100%; display:grid; grid-auto-flow:column; grid-auto-columns:minmax(126px,1fr); grid-template-rows:minmax(0,1fr); gap:7px; overflow-x:auto; scrollbar-width:thin; }
        .kanban-board .kanban-columns[hidden] { display:none; }
        .kanban-board .kanban-column { min-height:0; min-width:0; display:grid; grid-template-rows:21px minmax(0,1fr) 18px; gap:3px; padding:5px; border-radius:7px; background:#d9bda0; }
        .kanban-board .kanban-column:nth-child(2) { background:#dbc1a6; }
        .kanban-board .kanban-column.lane-completed { background:#c7cbb3; }
        .kanban-board .kanban-column.drop-active { box-shadow:inset 0 0 0 1px #526e60; background:#d1d6bf; }
        .kanban-board .column-heading { display:flex; align-items:center; gap:5px; padding:0 3px; font-size:10px; }
        .kanban-board .column-heading strong { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .kanban-board .column-dot,.kanban-board .card-pin { flex:none; width:6px; height:6px; border-radius:50%; }
        .kanban-board .column-count { margin-left:auto; color:#674d40; font-size:9px; }
        .kanban-board .kanban-card-list { min-height:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#9e7a62 transparent; padding:1px 2px; }
        .kanban-board .kanban-card { position:relative; padding:5px 17px 4px 11px; margin-bottom:4px; border-radius:4px; background:#f7ead5; box-shadow:0 1px 0 #75503c49; font-size:9.5px; line-height:1.2; overflow-wrap:anywhere; cursor:grab; }
        .kanban-board .card-pin { position:absolute; top:7px; left:4px; width:4px; height:4px; }
        .kanban-board .card-title { font-weight:650; }
        .kanban-board .kanban-card small { display:block; color:#725646; font-size:8px; margin-top:2px; }
        .kanban-board .card-menu-button { position:absolute; top:2px; right:2px; padding:0 2px; box-shadow:none; background:transparent; }
        .kanban-board .card-actions { display:flex; flex-wrap:wrap; gap:3px; margin:4px -12px 1px 0; }
        .kanban-board .card-actions label { width:100%; }
        .kanban-board .card-actions select { display:block; width:100%; }
        .kanban-board .card-actions button { font-size:9px; padding:2px 4px; }
        .kanban-board .add-card { padding:1px 4px; background:#f0dcc47d; box-shadow:none; font-size:9px; text-align:left; }
        .kanban-board .lane-completed .add-card { background:#e7ead27d; }
        .kanban-board .kanban-form { position:absolute; inset:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; background:#f4e5cd; border:1px solid #c5a98a; border-radius:7px; padding:7px; animation:workbench-sheet .18s ease-out; }
        .kanban-board .kanban-form-head,.kanban-board .archive-row { display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px; }
        .kanban-board .kanban-form-head button { padding:1px 6px; box-shadow:none; }
        .kanban-board .kanban-fields label { display:block; margin:4px 0; }
        .kanban-board .kanban-fields label input:not([type=checkbox]),.kanban-board .kanban-fields select,.kanban-board .kanban-fields textarea { display:block; width:100%; margin-top:2px; }
        .kanban-board .column-settings button { margin:2px; }
        .kanban-board .workbench-error { position:absolute; bottom:0; left:0; right:0; margin:0; padding:3px 6px; background:#f4e5cd; color:#843b2e; }
        .kanban-board footer { display:flex; align-items:end; justify-content:space-between; border-top:1px solid #c5a98a; color:#674d40; font-size:9px; }
        @keyframes workbench-lamp { to { opacity:.76; } }
        @keyframes workbench-sheet { from { opacity:.5; transform:translateY(2px); } }
        @media(prefers-reduced-motion:reduce) { .kanban-board * { animation:none!important; transition:none!important; } }
      `}</style>
    </section>
  </div>;
};
