// Desktop placement follows the perimeter widget map.
import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = 'date +%s';
export const refreshFrequency = 60000;

const storage = 'komorebi.weekly.v1';
const colors = ['#80977d', '#b96850', '#819eac', '#ab985e', '#927fa4'];
const emptyData = { sections: [{ id: 'general', name: 'General', color: 0 }], objectives: [] };
export const initialState = {
  timestamp: Date.now(), offset: 0, position: { x: 400, y: 40 },
  data: emptyData, expanded: [], form: null, dragging: false, error: '', filter: 'all', menu: null
};

export const init = dispatch => {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    if (saved && Array.isArray(saved.data?.sections) && Array.isArray(saved.data?.objectives)) {
      dispatch({ type: 'RESTORE', saved });
    }
  } catch {
    dispatch({ type: 'ERROR', message: 'Saved planner data could not be read.' });
  }
  function refreshSharedObjectives() {
    try {
      const saved = JSON.parse(localStorage.getItem(storage));
      if (saved && Array.isArray(saved.data?.objectives)) {
        dispatch({ type: 'PATCH', patch: { data: saved.data } });
      }
    } catch {}
  }
  window.addEventListener('storage', refreshSharedObjectives);
  dispatch({ type: 'PATCH', patch: { position: restorePosition('weekly') } });
};

export const updateState = (event, previous) => {
  switch (event.type) {
    case 'RESTORE': return { ...previous, ...event.saved, dragging: false, form: null };
    case 'PATCH': return { ...previous, ...event.patch };
    case 'ERROR': return { ...previous, error: event.message };
    default:
      return event.output
        ? { ...previous, timestamp: Number(event.output.trim()) * 1000 || Date.now() }
        : previous;
  }
};

function dateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function weekDays(date, offset) {
  const monday = new Date(date);
  monday.setHours(12, 0, 0, 0);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7 + offset * 7);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday);
    day.setDate(day.getDate() + index);
    return day;
  });
}

function weekNumber(date) {
  const day = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(day.getUTCFullYear(), 0, 1));
  return Math.ceil(((day - yearStart) / 86400000 + 1) / 7);
}

function makeId() {
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
}

function Stationery() {
  return <svg className="stationery" viewBox="0 0 104 66" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#D5B694" d="M4 47h96v14H4z"/>
    <path fill="#E8CDA5" d="M2 46h100v4H2z M12 54h22v1H12z M66 54h21v1H66z M29 58h32v1H29z"/>
    <path fill="#A27966" d="M18 21h55v33H18z M23 19h44v3H23z"/>
    <path fill="#765068" d="M16 23h58v29H16z M20 50h51v4H20z"/>
    <path fill="#F7EBD1" d="M20 24h19v2h6v24h-6v-2H20z M47 26h6v-2h17v24H53v2h-6z"/>
    <path fill="#D5BA9A" d="M44 27h2v22h-2z M23 29h13v1H23z M23 35h16v1H23z M23 41h16v1H23z M51 30h15v1H51z M51 35h15v1H51z M51 40h15v1H51z"/>
    <path fill="#AA776D" d="M25 28h6v2h-6z M51 34h3v3h-3z M51 39h3v3h-3z"/>
    <path fill="#A1646E" d="M60 47h4v10h-1v-1h-2v1h-1z"/>
    <path fill="#705671" d="M72 38h15v3H72z M85 38h5v3h-5z"/>
    <path fill="#C99654" d="M71 38h3v3h-3z M89 38h3v3h-3z"/>
    <path fill="#98765D" d="M92 39h3v1h-3z"/>
    <path fill="#9F7260" d="M81 49h13v7H81z"/>
    <path fill="#C78B6A" d="M81 49h13v2H81z M83 52h2v4h-2z"/>
    <path fill="#8B655B" d="M84 27h7v23h-7z"/>
    <path fill="#CF9C73" d="M85 29h4v19h-4z"/>
    <path fill="#907657" d="M87 28V12h1v16z M80 20h3v2h4v1h-5v-2h-2z M88 19h3v-2h4v1h-4v2h-3z M88 25h6v1h-6z"/>
    <g className="ginkgo">
      <path fill="#C38B42" d="M81 10h3V7h5v2h4v3h2v4h-4v2h-6v-2h-4z M74 17h3v-2h4v2h3v4h-5v1h-3v-2h-2z M91 21h4v-2h4v2h2v4h-3v2h-5v-2h-2z"/>
      <path fill="#E0AD60" d="M83 10h5V8h2v3h3v3h-4v2h-3v-2h-3z M76 17h4v3h-4z M94 21h5v3h-5z"/>
    </g>
    <path fill="#F5DEAA" d="M10 32h2v2h-2z M75 12h2v2h-2z M97 30h2v2h-2z"/>
    <path fill="#D8AE78" d="M17 52h42v1H17z M22 55h33v1H22z M88 44h2v3h-2z"/>
    <path fill="#B985A6" d="M11 40h3v1h-3z M73 32h2v2h-2z M76 37h1v1h-1z"/>
    <path fill="#F9E4B3" d="M89 26h3v1h-3z M86 30h2v8h-2z M92 10h1v2h-1z"/>
  </svg>;
}

function Mark({type}) {
  const paths={prev:'m9 4-4 4 4 4',next:'m7 4 4 4-4 4',plus:'M8 3v10M3 8h10',check:'m4 8 3 3 5-6'};
  return <svg className="mark" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[type]}/></svg>;
}

export const render = (state, dispatch) => {
  const { timestamp, offset, position, data, expanded, form, dragging, error, filter } = state;
  const days = weekDays(new Date(timestamp), offset);
  const week = dateKey(days[0]);
  const objectives = data.objectives.filter(item => item.week === week);
  const visible = objectives.filter(item => filter === 'all' || item.sectionId === filter);
  const done = objectives.filter(item => item.completed).length;
  const percent = objectives.length ? Math.round(done / objectives.length * 100) : 0;

  function patch(value) { dispatch({ type: 'PATCH', patch: value }); }
  function save(value) {
    const next = { ...state, ...value, form: null, dragging: false, error: '' };
    try {
      const current = JSON.parse(localStorage.getItem(storage) || 'null');
      if (current && JSON.stringify(current.data) !== JSON.stringify(state.data)) {
        patch({ data: current.data, error: 'Objectives changed elsewhere. Review and retry.' });
        return;
      }
      localStorage.setItem(storage, JSON.stringify({
        data: next.data, position: next.position, expanded: next.expanded
      }));
      patch({ form: null, ...value, error: '' });
    } catch {
      dispatch({ type: 'ERROR', message: 'Could not save local planner data.' });
    }
  }
  function saveData(next) { save({ data: next }); }
  function openObjective(sectionId, item) {
    if (!item && form?.kind === 'objective' && !form.id) {
      patch({ form: null });
      return;
    }
    patch({ menu: null, form: { kind: 'objective', id: item?.id || '', text: item?.text || '', sectionId }, error: '' });
  }
  function submit() {
    if (!form) return;
    const text = form.text?.trim();
    if (form.kind === 'objective' && text) {
      const item = { id: form.id || makeId(), text, sectionId: form.sectionId, week,
        completed: data.objectives.find(row => row.id === form.id)?.completed || false };
      saveData({ ...data, objectives: form.id
        ? data.objectives.map(row => row.id === form.id ? item : row)
        : [...data.objectives, item] });
    }
    if (form.kind === 'section' && text) {
      const section = { id: form.id || makeId(), name: text, color: Number(form.color) };
      saveData({ ...data, sections: form.id
        ? data.sections.map(row => row.id === form.id ? section : row)
        : [...data.sections, section] });
    }
  }
  function complete(id) {
    saveData({ ...data, objectives: data.objectives.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item) });
  }
  function reorder(index, direction) {
    const sections = [...data.sections];
    const target = index + direction;
    if (target < 0 || target >= sections.length) return;
    [sections[index], sections[target]] = [sections[target], sections[index]];
    save({ data: { ...data, sections }, form: { kind: 'categories' } });
  }
  function deleteSection(id, destination) {
    const hasItems = data.objectives.some(item => item.sectionId === id);
    if (hasItems && !destination) return;
    const sections = data.sections.filter(section => section.id !== id);
    if (!sections.length) return;
    save({ data: { sections, objectives: data.objectives.map(item =>
      item.sectionId === id ? { ...item, sectionId: destination } : item) }, filter: 'all' });
  }
  function drag(event) {
    beginDrag(event, position, event.currentTarget.closest('.weekly-planner'), (next, active) => {
      patch({ position: next, dragging: active });
      if (!active) {
        try { const current = JSON.parse(localStorage.getItem(storage) || 'null');
          localStorage.setItem(storage, JSON.stringify({ data: current?.data || data, position: next, expanded })); }
        catch { dispatch({ type: 'ERROR', message: 'Position could not be saved.' }); }
      }
    });
  }
  function toggleSection(id) {
    const next = expanded.includes(id) ? expanded.filter(item => item !== id) : [...expanded, id];
    save({ expanded: next });
  }
  const range = days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' – ' +
    days[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return <div onKeyDown={event => { if (event.key === 'Escape') patch({ form: null, menu: null }); }}>
    <section className="weekly-planner" data-layout-id="weekly" style={{ left: position.x, top: position.y }}>
      <div className="weekly-content">
      {widgetDraggingEnabled && <button className="week-drag" title="Drag to move" onMouseDown={drag} aria-label="Move weekly planner">⠿</button>}
      <header>
        <div>
          <div className="week-eyebrow"><span lang="ja">週間</span> Weekly Planner</div>
          <h1>Week {weekNumber(days[0])}</h1>
          {offset === 0 ? <div className="week-range">{range}</div>
            : <button className="return-week" onClick={() => patch({ offset: 0, menu: null, form: null })} title="Return to this week">{range} · Today</button>}
        </div>
        <Stationery />
      </header>
      <nav className="week-days" aria-label="Week navigation">
        <button onClick={() => patch({ offset: offset - 1, form: null, menu: null })} aria-label="Previous week"><Mark type="prev" /></button>
        {days.map(day => <div className="week-day" key={dateKey(day)}>
          <span>{day.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1)}</span>
          <b className={dateKey(day) === dateKey(new Date(timestamp)) ? 'today' : ''}>{day.getDate()}</b>
        </div>)}
        <button onClick={() => patch({ offset: offset + 1, form: null, menu: null })} aria-label="Next week"><Mark type="next" /></button>
      </nav>
      <div className="week-toolbar">
        <button className="primary-action" aria-expanded={form?.kind === 'objective' && !form.id} onClick={() => openObjective(
          filter !== 'all' ? filter : data.sections[0].id
        )}><Mark type="plus" />New objective</button>
        <button className="quiet-action" aria-expanded={form?.kind === 'categories'}
          onClick={() => patch({ form: form?.kind === 'categories' ? null : { kind: 'categories' }, menu: null })}>
          Categories
        </button>
      </div>
      <div className="week-scroll" role="region" aria-label="Objectives and options" tabIndex={0}
        ref={node => {
          if (!node) return;
          const panel = form?.kind || '';
          if (panel && node.dataset.panel !== panel) node.scrollTop = 0;
          node.dataset.panel = panel;
        }}>
      {form?.kind === 'categories' && <div className="filter-line">
        <label>Show
          <select value={filter} onChange={event => patch({ filter: event.target.value, menu: null })}>
            <option value="all">All categories</option>
            {data.sections.map(section => <option key={section.id} value={section.id}>{section.name}</option>)}
          </select>
        </label>
      </div>}
      {form && <div className="week-form" key={form.kind}>
        <div className="form-heading">
          <strong>{form.kind === 'categories' ? 'Categories' : form.kind === 'objective'
            ? (form.id ? 'Edit objective' : 'New objective') : form.kind === 'section'
            ? (form.id ? 'Edit category' : 'New category') : 'Confirm removal'}</strong>
          <button className="close-panel" aria-label="Close panel" onClick={() => patch({ form: null })}>×</button>
        </div>
        {form.kind === 'categories' ? <div>
          {data.sections.map((section, index) => <div className="category-row" key={section.id}>
            <span style={{ color: colors[section.color] }}>●</span><span className="category-name">{section.name}</span>
            <button onClick={() => patch({ form: { kind: 'section', id: section.id, text: section.name, color: section.color } })}>Edit</button>
            <button disabled={index === 0} onClick={() => reorder(index, -1)}>↑</button>
            <button disabled={index === data.sections.length - 1} onClick={() => reorder(index, 1)}>↓</button>
            {data.sections.length > 1 && <button onClick={() => patch({ form: { kind: 'delete-section', id: section.id } })}>Remove</button>}
          </div>)}
          <button onClick={() => patch({ form: { kind: 'section', text: '', color: 0 } })}>+ New category</button>
        </div> : form.kind === 'delete-objective' ? <div>
          Delete this objective? <button className="danger-action" onClick={() => saveData({ ...data,
            objectives: data.objectives.filter(item => item.id !== form.id) })}>Delete</button>
        </div> : form.kind === 'delete-section' ? <div>
          Move any objectives to another category before removing it.
          <select value={form.destination || ''} onChange={event => patch({ form: { ...form, destination: event.target.value } })}>
            <option value="">Choose destination</option>
            {data.sections.filter(section => section.id !== form.id).map(section =>
              <option key={section.id} value={section.id}>{section.name}</option>)}
          </select>
          <button onClick={() => deleteSection(form.id, form.destination)}>Remove category</button>
        </div> : <div>
          <label>{form.kind === 'section' ? 'Category name' : 'Objective'}
            <input value={form.text} onChange={event => patch({ form: { ...form, text: event.target.value } })}
              onKeyDown={event => { if (event.key === 'Enter') submit(); }} />
          </label>
          {form.kind === 'section' ? <select aria-label="Category color" value={form.color} onChange={event => patch({ form: { ...form, color: event.target.value } })}>
            {colors.map((color, index) => <option key={color} value={index}>{['Matcha', 'Terracotta', 'Sky', 'Gold', 'Lavender'][index]}</option>)}
          </select> : <select aria-label="Objective category" value={form.sectionId} onChange={event => patch({ form: { ...form, sectionId: event.target.value } })}>
            {data.sections.map(section => <option key={section.id} value={section.id}>{section.name}</option>)}
          </select>}
          <button className="primary-action" onClick={submit} disabled={!form.text?.trim()}>Save</button>
        </div>}
      </div>}
      <div className="week-content" key={week}>
        {['Open objectives', 'Accomplished'].map((title, index) => <div className="objective-group" key={title}>
          <div className="objective-title">{title}<span>{visible.filter(item => item.completed === Boolean(index)).length}</span></div>
          {visible.filter(item => item.completed === Boolean(index)).map(item => {
            const section = data.sections.find(row => row.id === item.sectionId);
            return <div className="objective-item" key={item.id}>
              <div className={'objective-row' + (item.completed ? ' finished' : '')}
                style={{ borderColor: colors[section?.color || 0] }}>
                <div className="objective-text"><span>{item.text}</span><small>{section?.name}</small></div>
                <button className="complete-button" role="checkbox" aria-checked={item.completed} onClick={() => complete(item.id)}
                  aria-label={(item.completed ? 'Undo ' : 'Complete ') + item.text}>{item.completed && <Mark type="check" />}</button>
                <button className="more-button" onClick={() => patch({ menu: state.menu === item.id ? null : item.id })}
                  aria-label={'More actions for ' + item.text} aria-expanded={state.menu === item.id}>⋯</button>
              </div>
              {state.menu === item.id && <div className="objective-menu">
                <button onClick={() => openObjective(item.sectionId, item)}>Edit / move</button>
                <button className="danger-action" onClick={() => patch({ menu: null, form: { kind: 'delete-objective', id: item.id } })}>Delete</button>
                <button onClick={() => patch({ menu: null })}>Close</button>
              </div>}
            </div>;
          })}
          {!index && !visible.length && <p className="week-empty">No objectives for this week.</p>}
        </div>)}
      </div>
      {error && <p role="alert">{error}</p>}
      </div>
      <footer title="Local planner · sync disconnected">
        <span>{done} of {objectives.length} accomplished</span>
        <div className="week-track" role="progressbar" aria-label="Objectives accomplished" aria-valuenow={percent}>
          <div style={{ width: percent + '%' }} />
        </div>
      </footer>
      </div>
      <style>{`
        .weekly-planner { position:absolute; pointer-events:auto; box-sizing:border-box; width:272px; height:320px; max-width:100vw; max-height:100vh; overflow:hidden; border:1px solid #fff1dd; border-radius:12px; background:#f2e4d3; color:#48313f; box-shadow:0 8px 24px #251b2855; font:11px/1.35 system-ui,sans-serif; }
        .weekly-planner * { box-sizing:border-box; }
        .weekly-planner .weekly-content { height:100%; padding:12px; display:grid; grid-template-rows:64px 45px 28px minmax(0,1fr) 17px; gap:7px; }
        .weekly-planner header { display:flex; justify-content:space-between; align-items:center; gap:4px; }
        .weekly-planner .week-eyebrow { font-size:8px; font-weight:750; letter-spacing:.14em; text-transform:uppercase; color:#725464; }
        .weekly-planner .week-eyebrow span { margin-right:4px; }
        .weekly-planner h1 { margin:3px 0 2px; font:normal 28px/1.04 Georgia,serif; }
        .weekly-planner .week-range,.weekly-planner .return-week { color:#76576a; font-size:10px; }
        .weekly-planner .stationery { width:100px; height:64px; flex:none; }
        .weekly-planner .ginkgo { transform-origin:87px 26px; animation:weekly-ginkgo 6s steps(2,end) infinite alternate; }
        .weekly-planner button { appearance:none; border:0; border-radius:6px; background:#e7d4c3; color:inherit; font:650 10px system-ui; display:inline-flex; align-items:center; justify-content:center; gap:4px; cursor:pointer; padding:4px 8px; box-shadow:0 2px 0 #c6a794; transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .13s,filter .13s; }
        .weekly-planner button:hover { filter:brightness(1.04); }
        .weekly-planner button:active { transform:translateY(2px); box-shadow:none; transition-duration:.08s; }
        .weekly-planner button:disabled { opacity:.45; cursor:default; }
        .weekly-planner :focus-visible { outline:2px solid #89536b; outline-offset:1px; }
        .weekly-planner .mark { width:13px; height:13px; stroke:currentColor; stroke-width:1.6; fill:none; stroke-linecap:round; stroke-linejoin:round; }
        .weekly-planner .week-drag,.weekly-planner .return-week { padding:0; background:transparent; box-shadow:none; }
        .weekly-planner .week-drag { position:absolute; right:5px; top:2px; padding:0 3px; opacity:.65; cursor:grab; z-index:1; }
        .weekly-planner .week-days { display:grid; grid-template-columns:18px repeat(7,minmax(0,1fr)) 18px; gap:3px; align-items:center; background:#ead9c6; border-radius:7px; padding:3px; }
        .weekly-planner .week-days button { height:26px; padding:0; background:transparent; box-shadow:none; }
        .weekly-planner .week-days button:hover { background:#f8eddc; }
        .weekly-planner .week-day { display:grid; justify-items:center; gap:1px; color:#76596b; font-size:8px; }
        .weekly-planner .week-day b { display:grid; place-items:center; width:21px; height:21px; border-radius:5px; font-size:10px; color:#48313f; font-variant-numeric:tabular-nums; }
        .weekly-planner .week-day .today { background:#765068; color:#fff4df; box-shadow:0 1px 0 #4e3548; }
        .weekly-planner .week-toolbar { display:grid; grid-template-columns:1.4fr 1fr; gap:7px; padding-bottom:2px; }
        .weekly-planner .primary-action { background:#765068; color:#fff4df; box-shadow:0 2px 0 #4e3548; }
        .weekly-planner .week-toolbar [aria-expanded=true] { background:#dfc9db; color:#48313f; box-shadow:inset 0 1px 2px #4e354839; }
        .weekly-planner .week-scroll { min-height:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#b18e9e transparent; padding:2px 3px 3px; }
        .weekly-planner .objective-title { display:flex; justify-content:space-between; align-items:center; padding:4px 1px; color:#725464; font-size:9px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; }
        .weekly-planner .objective-group + .objective-group { margin-top:3px; border-top:1px solid #dbc4b4; }
        .weekly-planner .objective-row { min-height:22px; display:grid; grid-template-columns:12px minmax(0,1fr) 18px; align-items:center; gap:5px; padding:3px 5px; margin:2px 0; background:#faf0e2; border-left:2px solid; border-radius:4px; }
        .weekly-planner .objective-text { grid-column:2; grid-row:1; min-width:0; display:flex; align-items:center; gap:4px; font-size:10px; overflow-wrap:anywhere; }
        .weekly-planner .objective-text > span { flex:1; min-width:0; }
        .weekly-planner .objective-text small { max-width:40%; font-size:8px; color:#725464; background:#ead9e5; border-radius:3px; padding:1px 4px; }
        .weekly-planner .complete-button { grid-column:1; grid-row:1; width:11px; height:11px; padding:0; border:1px solid #ab8398; border-radius:3px; background:transparent; box-shadow:none; }
        .weekly-planner .finished .complete-button { background:#765068; border-color:#765068; color:#fff4df; }
        .weekly-planner .finished .objective-text > span { color:#76596b; }
        .weekly-planner .more-button { grid-column:3; grid-row:1; height:16px; padding:0; background:transparent; box-shadow:none; }
        .weekly-planner .objective-menu { display:flex; flex-wrap:wrap; gap:4px; padding:4px; }
        .weekly-planner .danger-action { color:#873d4b; }
        .weekly-planner .week-form { padding:6px; margin:0 0 6px; border-radius:6px; background:#ead9c6; animation:weekly-appear .19s ease-out; }
        .weekly-planner .form-heading,.weekly-planner .category-row { display:flex; align-items:center; gap:4px; margin-bottom:4px; }
        .weekly-planner .form-heading { justify-content:space-between; }
        .weekly-planner .category-row { flex-wrap:wrap; }
        .weekly-planner .category-name { flex:1; overflow-wrap:anywhere; }
        .weekly-planner .category-row button,.weekly-planner .close-panel { padding:2px 4px; }
        .weekly-planner input,.weekly-planner select { max-width:100%; padding:4px; border:1px solid #c6a794; border-radius:4px; background:#faf0e2; color:inherit; font:inherit; }
        .weekly-planner .week-form input,.weekly-planner .week-form select { display:block; width:100%; margin:3px 0 5px; }
        .weekly-planner .filter-line { margin-bottom:5px; }
        .weekly-planner .filter-line select { margin-left:5px; }
        .weekly-planner .week-empty { margin:4px 1px 8px; color:#725464; font-size:10px; }
        .weekly-planner footer { display:flex; justify-content:space-between; align-items:end; border-top:1px solid #d9c1ae; font-size:9px; color:#725464; }
        .weekly-planner .week-track { width:75px; height:4px; margin-bottom:3px; border-radius:4px; background:#e4ccba; overflow:hidden; }
        .weekly-planner .week-track div { height:100%; background:#765068; border-radius:inherit; transition:width .25s ease; }
        @keyframes weekly-ginkgo { to { transform:rotate(5deg); } }
        @keyframes weekly-appear { from { opacity:.6; transform:translateY(2px); } }
        @media(prefers-reduced-motion:reduce) { .weekly-planner * { animation:none!important; transition:none!important; } }
      `}</style>
    </section>
  </div>;
};
