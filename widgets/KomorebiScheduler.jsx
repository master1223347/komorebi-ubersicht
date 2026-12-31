import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';
import { dateKey, addDays, occurrences, validDate } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/calendar.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const calendarKey = 'komorebi.calendar.v1';
const storage = 'komorebi.scheduler.v1';
const dailyTasks = [];
const actions = ['Idle','Studying','Writing','Coding','Workout','Reading','Eating','Sleeping','Meditation','Walking','Cooking','Personal care'];
const today = dateKey(new Date());
export const initialState = {
  day: today, position: { x: 760, y: 660 }, calendar: { events: [], categories: [] },
  routines: [], library: false, form: null, dragging: false, error: ''
};
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}
function calendar() { return read(calendarKey, { events: [], categories: [
  { id: 'academic', name: 'Academic', color: '#80977d' },
  { id: 'projects', name: 'Projects', color: '#b77d60' },
  { id: 'personal', name: 'Personal', color: '#819eac' }
] }); }
export const init = dispatch => {
  const saved = read(storage, { routines: [] });
  dispatch({ type: 'PATCH', patch: { routines: saved.routines || [], calendar: calendar(), position: restorePosition('scheduler') } });
  let signature = JSON.stringify(calendar());
  function refresh() {
    const next = calendar(), value = JSON.stringify(next);
    if (value !== signature) {
      signature = value;
      dispatch({ type: 'PATCH', patch: { calendar: next } });
    }
  }
  window.addEventListener('storage', refresh);
  setInterval(refresh, 5000);
  setTimeout(() => {
    const timeline = document.querySelector('.schedule-timeline');
    if (timeline) timeline.scrollTop = Math.max(0, (new Date().getHours() - 1) * 36);
  }, 100);
};
export const updateState = (event, previous) =>
  event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;
function id() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }
function minutes(value) {
  const time = value.slice(11, 16).split(':').map(Number);
  return time[0] * 60 + time[1];
}
function timeText(value) {
  const bounded = Math.max(0, Math.min(1439, value));
  return String(Math.floor(bounded / 60)).padStart(2, '0') + ':' + String(bounded % 60).padStart(2, '0');
}
function stamp(day, minute) {
  return minute === 1440 ? addDays(day, 1) + 'T00:00' : day + 'T' + timeText(minute);
}
function wallMinutes(start, end) {
  const days = (Date.parse(end.slice(0, 10)) - Date.parse(start.slice(0, 10))) / 86400000;
  return days * 1440 + minutes(end) - minutes(start);
}


function Icon({name}) {
  const paths = {prev:'m10 4-4 4 4 4',next:'m6 4 4 4-4 4',plus:'M8 3v10M3 8h10',book:'M3 3h4l1 1 1-1h4v9H9l-1 1-1-1H3z M8 4v9',close:'m4 4 8 8m0-8-8 8'};
  return <svg className="icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}

function WindowArt() {
  return <svg className="window-art" viewBox="0 0 92 54" width="92" height="54" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#D6B68C" d="M6 3h80v47H6z"/>
    <path fill="#977452" d="M8 5h76v42H8z"/>
    <path fill="#E9D4A6" d="M11 8h70v37H11z"/>
    <path fill="#F6E8B9" d="M12 9h68v14H12z"/>
    <path fill="#EAC67F" d="M61 11h7v2h2v7h-2v2h-7v-2h-2v-7h2z"/>
    <path className="cloud" fill="#FFF3D4" d="M17 14h5v-2h8v2h5v2H17z M50 16h4v2h-8v-1h4z"/>
    <path fill="#A7AC87" d="M11 32h4v-3h5v-3h5v-3h5v-3h4v2h5v3h6v2h4v2h4v-3h4v-2h4v-3h5v-2h4v2h4v3h4v3h3v18H11z"/>
    <path fill="#808F75" d="M11 36h10v-3h7v-2h12v2h8v2h9v-3h9v-2h9v2h6v13H11z"/>
    <path fill="#647E67" d="M11 39h14v-2h15v2h13v-2h10v-2h18v10H11z"/>
    <path fill="#C6B584" d="M45 44h13v1H45z M54 42h9v1h-9z M64 40h6v1h-6z"/>
    <path fill="#554E41" d="M47 33h9v2h3v2H44v-2h3z"/>
    <path fill="#A16B4D" d="M46 37h11v5H46z"/>
    <path fill="#F5D286" d="M48 38h2v2h-2z M53 38h2v2h-2z"/>
    <path fill="#B59169" d="M44 7h3v39h-3z M10 29h72v2H10z"/>
    <path fill="#DBB98B" d="M44 8h1v37h-1z M12 29h68v1H12z"/>
    <path fill="#8C694C" d="M4 45h84v4H4z M8 50h76v2H8z"/>
    <path fill="#C39B71" d="M3 45h86v2H3z M7 49h78v1H7z"/>
    <path fill="#5F795D" d="M21 41h2V27h-2z M16 33h4v2h2v2h-4v-2h-2z M23 36h3v-2h3v3h-4v2h-2z"/>
    <path className="leaf" fill="#46644C" d="M21 30h-3v-2h-2v-3h4v2h2v3z M23 31v-4h2v-2h4v3h-2v2h-3z"/>
    <path fill="#824836" d="M15 40h15v3h-2v7H18v-2h-1v-5h-2z"/>
    <path fill="#B27153" d="M16 40h13v2H16z M19 43h4v5h-4z"/>
    <path fill="#E3C99C" d="M68 41h10v7H68z M78 42h3v4h-3v-1h2v-2h-2z"/>
    <path fill="#AF895F" d="M68 40h10v2H68z M67 48h13v1H67z"/>
    <path fill="#F0D19F" d="M7 46h17v1H7z M35 46h25v1H35z M81 46h5v1h-5z M70 42h5v1h-5z"/>
    <path fill="#CBB988" opacity=".73" d="M9 14h10v1H9z M13 17h8v1h-8z M63 23h14v1H63z"/>
  </svg>;
}

export const render = (state, dispatch) => {
  const { day, position, calendar: cal, routines, library, form, dragging, error } = state;
  const entries = occurrences(cal.events, day, day);
  const weekly = read('komorebi.weekly.v1', { data: { objectives: [] } }).data?.objectives || [];
  const links = [
    ...dailyTasks.map(task => ({ id: 'daily:' + task, title: task })),
    ...weekly.map(task => ({ id: 'weekly:' + task.id, title: task.text }))
  ];
  function patch(value) { dispatch({ type: 'PATCH', patch: value }); }
  function change(value) { patch({ form: { ...form, ...value } }); }
  function saveRoutines(next) {
    try {
      localStorage.setItem(storage, JSON.stringify({ routines: next }));
      patch({ routines: next, form: null, error: '' });
    } catch { patch({ error: 'Could not save routines.' }); }
  }
  function saveCalendar(next) {
    try {
      localStorage.setItem(calendarKey, JSON.stringify(next));
      patch({ calendar: next, form: null, error: '' });
      window.dispatchEvent(new Event('storage'));
      return true;
    } catch { patch({ error: 'Could not save schedule.' }); return false; }
  }
  function navigate(amount) {
    patch({ day: addDays(day, amount), form: null, error: '' });
  }
  function newBlock(start = 540, duration = 30) {
    patch({ form: { kind: 'block', title: '', start: timeText(start), duration,
      category: cal.categories[0]?.id || '', action: 'Idle', link: '', recurrence: 'none' }, error: '' });
  }
  function editBlock(entry, scope) {
    const original = cal.events.find(item => item.id === entry.seriesId);
    const item = scope === 'series' ? original : entry;
    const start = item.allDay ? '00:00' : item.start.slice(11, 16);
    const duration = item.allDay ? 1440 : wallMinutes(item.start, item.end);
    patch({ form: { kind: 'block', id: entry.seriesId, occurrence: entry.occurrence, scope,
      title: item.title, start, duration, date: item.start.slice(0, 10), category: item.category,
      action: item.action || 'Idle', link: item.link || '', recurrence: item.recurrence || 'none',
      original: item }, error: '' });
  }
  function overlapsExisting(events, start, end, exclude) {
    const first = start.slice(0, 10), last = end.slice(0, 10);
    return occurrences(events, first, last).some(item =>
      item.seriesId !== exclude && item.start < end && item.end > start);
  }
  function saveBlock(force = false) {
    if (!form.title.trim() || !Number.isInteger(Number(form.duration)) || Number(form.duration) < 5 ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(form.start)) {
      patch({ error: 'Enter a title, start time and duration of at least 5 minutes.' }); return;
    }
    const current = calendar();
    const date = form.date || day;
    if (!validDate(date)) { patch({ error: 'Invalid date.' }); return; }
    const startMinute = Number(form.start.slice(0,2))*60 + Number(form.start.slice(3));
    const total = startMinute + Number(form.duration);
    const start = date + 'T' + form.start;
    const end = stamp(addDays(date, Math.floor(total/1440)), total % 1440);
    const event = { ...form.original, id: form.id || id(), title: form.title.trim(), start, end,
      allDay: false, category: form.category, recurrence: form.scope === 'occurrence' ? 'none' : form.recurrence,
      action: form.action, link: form.link, schedule: true };
    if (!force && overlapsExisting(current.events, start, end, form.id)) {
      change({ confirmOverlap: true }); return;
    }
    delete event.seriesId; delete event.occurrence;
    let events;
    if (form.scope === 'occurrence') {
      delete event.exceptions;
      events = current.events.map(item => item.id === form.id
        ? { ...item, exceptions: { ...item.exceptions, [form.occurrence]: event } } : item);
    } else {
      events = form.id ? current.events.map(item => item.id === form.id ? event : item) : [...current.events, event];
    }
    saveCalendar({ ...current, events });
  }
  function removeBlock(scope) {
    const current = calendar();
    const events = scope === 'occurrence'
      ? current.events.map(item => item.id === form.id
        ? { ...item, exceptions: { ...item.exceptions, [form.occurrence]: null } } : item)
      : current.events.filter(item => item.id !== form.id);
    saveCalendar({ ...current, events });
  }
  function routineForm(routine) {
    patch({ form: { kind: 'routine', id: routine?.id || '', name: routine?.name || '',
      blocks: routine ? routine.blocks.map(block => ({ ...block })) :
        [{ title: '', offset: 0, duration: 30, action: 'Idle', category: cal.categories[0]?.id || '' }] }, error: '' });
  }
  function changeBlock(index, value) {
    change({ blocks: form.blocks.map((block, i) => i === index ? { ...block, ...value } : block) });
  }
  function saveRoutine() {
    if (!form.name.trim() || !form.blocks.length || form.blocks.some(b => !b.title.trim() ||
        !Number.isInteger(Number(b.offset)) || Number(b.offset) < 0 ||
        !Number.isInteger(Number(b.duration)) || Number(b.duration) < 5)) {
      patch({ error: 'Each block needs a name, offset and duration of at least 5 minutes.' }); return;
    }
    const routine = { id: form.id || id(), name: form.name.trim(), blocks: form.blocks.map(b =>
      ({ ...b, offset: Number(b.offset), duration: Number(b.duration) })) };
    saveRoutines(form.id ? routines.map(item => item.id === form.id ? routine : item) : [...routines, routine]);
  }
  function insertRoutine(force = false) {
    const routine = routines.find(item => item.id === form.routine);
    if (!routine || !/^([01]\d|2[0-3]):[0-5]\d$/.test(form.start)) return;
    const base = Number(form.start.slice(0,2))*60 + Number(form.start.slice(3));
    const current = calendar();
    const events = routine.blocks.map(block => {
      const start = base + Number(block.offset), end = start + Number(block.duration);
      return { id: id(), title: block.title, start: stamp(addDays(day, Math.floor(start/1440)), start%1440),
        end: stamp(addDays(day, Math.floor(end/1440)), end%1440), category: block.category,
        action: block.action, link: block.link || '', schedule: true, recurrence: 'none' };
    });
    if (!force && events.some(event => overlapsExisting(current.events, event.start, event.end))) {
      change({ confirmOverlap: true }); return;
    }
    saveCalendar({ ...current, events: [...current.events, ...events] });
  }
  function drag(event) {
    beginDrag(event, position, event.currentTarget.closest('.scheduler-widget'), (next, active) =>
      patch({ position: next, dragging: active }));
  }
  function minuteAt(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    return Math.max(0, Math.min(1435, Math.round((event.clientY - rect.top) / rect.height * 1440 / 5)*5));
  }
  function startSelection(event) {
    if (event.button !== 0 || event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const start = minuteAt(event);
    function finish(endEvent) {
      window.removeEventListener('mouseup', finish);
      const end = Math.max(0, Math.min(1440, Math.round((endEvent.clientY-rect.top)/rect.height*1440/5)*5));
      newBlock(Math.min(start, end, 1435), Math.max(5, Math.abs(end-start)));
    }
    window.addEventListener('mouseup', finish);
  }
  function reorderBlock(index, direction) {
    const blocks = [...form.blocks], target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    [blocks[index], blocks[target]] = [blocks[target], blocks[index]];
    change({ blocks });
  }
  function drop(event) {
    event.preventDefault();
    const minute = minuteAt(event);
    const payload = event.dataTransfer.getData('text/plain');
    if (payload.startsWith('resize:')) {
      const entry = entries.find(item => item.seriesId + '/' + item.occurrence === payload.slice(7));
      if (!entry) return;
      const start = entry.start.slice(0, 10) < day ? 0 : minutes(entry.start);
      patch({ form: { kind: 'block', id: entry.seriesId, occurrence: entry.occurrence, scope: 'occurrence',
        title: entry.title, start: timeText(start), date: day, duration: Math.max(5, minute-start),
        category: entry.category, action: entry.action || 'Idle', link: entry.link || '',
        recurrence: 'none', original: entry }, error: '' });
    } else if (payload.startsWith('routine:')) {
      patch({ form: { kind: 'insert', routine: payload.slice(8), start: timeText(minute) }, library: true });
    } else if (payload.startsWith('block:')) {
      const entry = entries.find(item => item.seriesId + '/' + item.occurrence === payload.slice(6));
      if (!entry) return;
      editBlock(entry, 'occurrence');
      patch({ form: { kind: 'block', id: entry.seriesId, occurrence: entry.occurrence, scope: 'occurrence',
        title: entry.title, start: timeText(minute), date: day, duration: wallMinutes(entry.start, entry.end),
        category: entry.category, action: entry.action || 'Idle', link: entry.link || '',
        recurrence: 'none', original: entry } });
    }
  }
  return <div onKeyDown={event => { if (event.key === 'Escape') patch({ form: null, error: '' }); }}>
    <section className="scheduler-widget" data-layout-id="scheduler" style={{ left: position.x, top: position.y }}>
      <div className="scheduler-content">
        {widgetDraggingEnabled && <button className="scheduler-drag" onMouseDown={drag} title="Move widget">⠿</button>}
        <header className="scheduler-header">
          <div>
            <div className="scheduler-label">一日 <span>Day Planner</span></div>
            <h1 key={day}>{new Date(day + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' })}</h1>
            <time className="scheduler-date" dateTime={day}>{new Date(day + 'T12:00:00').toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'})}</time>
          </div>
          <WindowArt />
        </header>
        <nav className="scheduler-nav" aria-label="Date navigation">
          <button onClick={() => navigate(-1)} aria-label="Previous day"><Icon name="prev" /></button>
          <button onClick={() => patch({ day: dateKey(new Date()), form: null })}>Today</button>
          <button onClick={() => navigate(1)} aria-label="Next day"><Icon name="next" /></button>
        </nav>
        <div className="scheduler-actions">
          <button className="scheduler-primary" aria-expanded={form?.kind === 'block' && !form.id} onClick={() => form?.kind === 'block' && !form.id ? patch({ form: null }) : newBlock()}><Icon name="plus" />New block</button>
          <button aria-expanded={library && !form} onClick={() => patch({ library: form ? true : !library, form: null })}><Icon name="book" />Routines</button>
        </div>
        <div className={'scheduler-stage' + (library && !form ? ' with-library' : '')}>
        <div className="schedule-timeline" hidden={!!form}>
          <div className="timeline-body" onDragOver={event => event.preventDefault()} onDrop={drop}
            onMouseDown={startSelection}>
            {Array.from({ length: 24 }, (_, hour) => <div className="hour-line" key={hour}>
              <span>{String(hour).padStart(2, '0')}:00</span>
            </div>)}
            {entries.map(entry => {
              const start = entry.start.slice(0,10) < day ? 0 : entry.allDay ? 0 : minutes(entry.start);
              const end = entry.end.slice(0,10) > day ? 1440 : entry.allDay ? 1440 : minutes(entry.end);
              const color = cal.categories.find(c => c.id === entry.category)?.color || '#a99474';
              return <button className="schedule-block" key={entry.seriesId + entry.occurrence} draggable
                style={{ top: start / 1440 * 100 + '%', height: Math.max(1, end-start) / 1440 * 100 + '%', '--event-color': color }}
                onDragStart={event => event.dataTransfer.setData('text/plain', 'block:' + entry.seriesId + '/' + entry.occurrence)}
                onClick={() => patch({ form: { kind: 'inspect', entry }, error: '' })}>
                {entry.title}
                <span className="resize-block" draggable title="Drag to resize"
                  onDragStart={event => { event.stopPropagation(); event.dataTransfer.setData('text/plain', 'resize:' + entry.seriesId + '/' + entry.occurrence); }}>═</span>
              </button>;
            })}
            {day === dateKey(new Date()) && <div className="now-line" style={{
              top: (new Date().getHours()*60 + new Date().getMinutes()) / 1440 * 100 + '%'
            }} />}
          </div>
        </div>
        {library && !form && <div className="routine-library">
          <strong>Routine library</strong>
          <button className="scheduler-primary" onClick={() => routineForm(null)}><Icon name="plus" />Routine</button>
          {routines.map(routine => <div className="routine-card" key={routine.id} draggable
            onDragStart={event => event.dataTransfer.setData('text/plain', 'routine:' + routine.id)}>
            <b>{routine.name}</b>
            {routine.blocks.map((block, index) => <small key={index}>{block.title} · {block.duration}m at +{block.offset}m</small>)}
            <button onClick={() => patch({ form: { kind: 'insert', routine: routine.id, start: '09:00' } })}>Insert</button>
            <button onClick={() => routineForm(routine)}>Edit</button>
            <button onClick={() => saveRoutines([...routines, { ...routine, id: id(), name: routine.name + ' copy' }])}>Copy</button>
            <button onClick={() => patch({ form: { kind: 'delete-routine', id: routine.id } })}>Delete</button>
          </div>)}
        </div>}
        {form && <div className="scheduler-form" key={form.kind}>
          <div className="scheduler-form-head"><strong>{({
            block: form.id ? 'Edit block' : 'New block', inspect: 'Block actions',
            routine: 'Routine editor', insert: 'Insert routine', 'delete-routine': 'Delete routine?',
            'delete-block': 'Delete block?'
          })[form.kind]}</strong><button onClick={() => patch({ form: null, error: '' })} aria-label="Close panel"><Icon name="close" /></button></div>
          {form.kind === 'inspect' && <div>
            <b>{form.entry.title}</b>
            <button onClick={() => editBlock(form.entry, 'occurrence')}>Edit block</button>
            {form.entry.recurrence !== 'none' && <button onClick={() => editBlock(form.entry, 'series')}>Edit series</button>}
            <button onClick={() => patch({ form: { kind: 'delete-block', id: form.entry.seriesId,
              occurrence: form.entry.occurrence, recurring: form.entry.recurrence !== 'none' } })}>Delete</button>
          </div>}
          {form.kind === 'block' && <div>
            <label>Title<input value={form.title} onChange={e => change({ title: e.target.value })} /></label>
            <label>Date<input type="date" value={form.date || day} onChange={e => change({ date: e.target.value })} /></label>
            <label>Start<input type="time" step="300" value={form.start} onChange={e => change({ start: e.target.value })} /></label>
            <label>Minutes<input type="number" min="5" step="5" value={form.duration} onChange={e => change({ duration: e.target.value })} /></label>
            <label>Calendar<select value={form.category} onChange={e => change({ category: e.target.value })}>
              {cal.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label>Companion action<select value={form.action} onChange={e => change({ action: e.target.value })}>
              {actions.map(a => <option key={a}>{a}</option>)}</select></label>
            <label>Linked task<select value={form.link || ''} onChange={e => change({ link: e.target.value })}>
              <option value="">None</option>
              {links.map(link => <option key={link.id} value={link.id}>{link.title}</option>)}
            </select></label>
            {form.scope !== 'occurrence' && <label>Repeat<select value={form.recurrence} onChange={e => change({ recurrence: e.target.value })}>
              {['none','daily','weekly','monthly'].map(v => <option key={v}>{v}</option>)}</select></label>}
            {form.confirmOverlap ? <div>Time overlaps another block.
              <button onClick={() => saveBlock(true)}>Save overlap</button>
              <button onClick={() => change({ confirmOverlap: false })}>Review</button>
            </div> : <button className="scheduler-primary" onClick={() => saveBlock()}>Save block</button>}
          </div>}
          {form.kind === 'routine' && <div>
            <label>Name<input value={form.name} onChange={e => change({ name: e.target.value })} /></label>
            {form.blocks.map((block, index) => <div className="routine-edit" key={index}>
              <label>Block<input value={block.title} onChange={e => changeBlock(index,{ title:e.target.value })} /></label>
              <label>Offset minutes<input type="number" min="0" value={block.offset} onChange={e => changeBlock(index,{ offset:e.target.value })} /></label>
              <label>Duration<input type="number" min="5" value={block.duration} onChange={e => changeBlock(index,{ duration:e.target.value })} /></label>
              <label>Action<select value={block.action} onChange={e => changeBlock(index,{ action:e.target.value })}>
                {actions.map(a => <option key={a}>{a}</option>)}</select></label>
              <label>Calendar<select value={block.category} onChange={e => changeBlock(index,{ category:e.target.value })}>
                {cal.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select></label>
              <label>Linked task<select value={block.link || ''} onChange={e => changeBlock(index,{ link:e.target.value })}>
                <option value="">None</option>
                {links.map(link => <option key={link.id} value={link.id}>{link.title}</option>)}
              </select></label>
              <button disabled={index === 0} onClick={() => reorderBlock(index,-1)}>↑</button>
              <button disabled={index === form.blocks.length-1} onClick={() => reorderBlock(index,1)}>↓</button>
              <button onClick={() => change({ blocks: form.blocks.filter((_,i) => i !== index) })}>Remove block</button>
            </div>)}
            <button onClick={() => change({ blocks: [...form.blocks, { title:'', offset:0, duration:30, action:'Idle', category:cal.categories[0]?.id || '' }] })}>+ Block</button>
            <button className="scheduler-primary" onClick={saveRoutine}>Save routine</button>
          </div>}
          {form.kind === 'insert' && <div>
            <label>Routine<select value={form.routine} onChange={e => change({ routine: e.target.value })}>
              {routines.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
            <label>Start<input type="time" step="300" value={form.start} onChange={e => change({ start: e.target.value })} /></label>
            {form.confirmOverlap ? <div>Routine overlaps existing blocks.
              <button onClick={() => insertRoutine(true)}>Insert anyway</button>
              <button onClick={() => change({ confirmOverlap: false })}>Review</button>
            </div> : <button onClick={() => insertRoutine()}>Insert routine</button>}
          </div>}
          {form.kind === 'delete-routine' && <button onClick={() => saveRoutines(routines.filter(r => r.id !== form.id))}>Confirm delete</button>}
          {form.kind === 'delete-block' && <div>
            <button onClick={() => removeBlock('occurrence')}>Delete occurrence</button>
            {form.recurring && <button onClick={() => removeBlock('series')}>Delete series</button>}
          </div>}
        </div>}
        {error && <p className="scheduler-error" role="alert">{error}</p>}
        </div>
      </div>
      <style>{`
        .scheduler-widget { position:absolute; pointer-events:auto; box-sizing:border-box; width:280px; height:304px; max-width:100vw; max-height:100vh; overflow:hidden; background:#f3e9d4; color:#293d35; border:1px solid #f9efda; border-radius:12px; font:12px/1.35 system-ui,sans-serif; box-shadow:0 8px 24px #121e1855; }
        .scheduler-content { box-sizing:border-box; height:100%; display:grid; grid-template-rows:61px 27px 30px minmax(0,1fr); gap:8px; padding:13px; }
        .scheduler-content * { box-sizing:border-box; }
        .scheduler-header { display:flex; align-items:center; justify-content:space-between; gap:5px; }
        .scheduler-label { font-size:10px; font-weight:650; letter-spacing:.07em; color:#43594c; }
        .scheduler-label span { margin-left:4px; text-transform:uppercase; font-size:8px; letter-spacing:.14em; }
        .scheduler-widget h1 { font:normal 27px/1.08 Georgia,serif; margin:2px 0; animation:schedule-in .2s ease-out; }
        .scheduler-date { font-size:10px; color:#536153; }
        .scheduler-widget .window-art { flex:none; filter:drop-shadow(0 2px 1px #71533938); }
        .scheduler-widget .leaf { transform-origin:22px 31px; animation:planner-leaf 5.5s steps(2,end) infinite alternate; }
        .scheduler-widget .cloud { animation:planner-cloud 13s steps(6,end) infinite alternate; }
        .scheduler-widget .icon { width:14px; height:14px; fill:none; stroke:currentColor; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
        .scheduler-widget button { appearance:none; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:6px; border:0; border-radius:6px; background:#e7dbc0; color:inherit; font:600 11px system-ui; padding:4px 9px; transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .15s,filter .15s; }
        .scheduler-widget button:hover { filter:brightness(1.05); }
        .scheduler-widget button:active { transform:translateY(2px); transition-duration:.08s; }
        .scheduler-widget button:disabled { opacity:.45; cursor:default; }
        .scheduler-widget :focus-visible { outline:2px solid #a45d47; outline-offset:2px; }
        .scheduler-widget .scheduler-drag { position:absolute; z-index:2; top:2px; right:5px; background:transparent; cursor:grab; padding:0 3px; opacity:.6; }
        .scheduler-nav { display:grid; grid-template-columns:30px 1fr 30px; gap:3px; padding:2px; border-radius:7px; background:#e7dbc0; }
        .scheduler-nav button { background:transparent; padding:0; }
        .scheduler-nav button:nth-child(2) { background:#faf3e4; box-shadow:0 1px 2px #593d2330; }
        .scheduler-actions { display:grid; grid-template-columns:1.15fr 1fr; gap:8px; padding-bottom:2px; }
        .scheduler-actions button { box-shadow:0 2px 0 #c5b28e,0 3px 4px #593d2320; }
        .scheduler-widget .scheduler-primary { background:#3e5d4c; color:#faf3e4; box-shadow:0 2px 0 #2a4337,0 3px 4px #593d2330; }
        .scheduler-actions button:active,.scheduler-widget .scheduler-primary:active { box-shadow:none; }
        .scheduler-actions button[aria-expanded=true] { background:#dce5d6; color:#293d35; box-shadow:inset 0 1px 2px #293d3529; }
        .scheduler-stage { position:relative; min-height:0; display:grid; grid-template-rows:minmax(0,1fr); background:#faf3e4; border-radius:7px; overflow:hidden; }
        .scheduler-stage.with-library { grid-template-rows:minmax(28px,1fr) minmax(0,1.5fr); }
        .scheduler-stage [hidden] { display:none; }
        .schedule-timeline,.routine-library,.scheduler-form { min-height:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#c5b28e transparent; }
        .timeline-body { position:relative; height:864px; margin:0 8px; }
        .hour-line { pointer-events:none; height:36px; border-top:1px dotted #cbbda4; color:#5e6757; font:9px/1.3 system-ui; padding-top:3px; }
        .scheduler-widget .schedule-block { position:absolute; left:36px; right:2px; width:calc(100% - 38px); justify-content:flex-start; border-left:2px solid var(--event-color); border-radius:4px; color:#293d35; text-align:left; overflow:hidden; padding:1px 6px; font-size:10px; background:#dce5d6; background:color-mix(in srgb,var(--event-color) 32%,#faf3e4); }
        .resize-block { position:absolute; right:1px; bottom:0; cursor:ns-resize; font-size:9px; line-height:1; }
        .now-line { position:absolute; left:32px; right:2px; border-top:1px solid #a45d47a0; pointer-events:none; }
        .now-line::before { content:''; position:absolute; left:0; top:-3px; width:5px; height:5px; border-radius:50%; background:#a45d47; }
        .routine-library,.scheduler-form { padding:7px 9px; animation:schedule-in .2s ease-out; }
        .routine-library { background:#eee2c9; }
        .routine-library > strong { margin-right:6px; }
        .routine-card,.routine-edit { margin:5px 0; padding:5px; background:#dce5d6; border-radius:5px; }
        .routine-card small { display:block; }
        .scheduler-form-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:5px; }
        .scheduler-form-head button { padding:2px 4px; }
        .scheduler-form label { display:block; font-size:10px; margin:4px 0; }
        .scheduler-form input,.scheduler-form select { display:block; width:100%; border:1px solid #c5b28e; background:#fffaf0; color:inherit; font:inherit; border-radius:4px; padding:3px 5px; }
        .scheduler-error { position:absolute; bottom:0; left:0; right:0; margin:0; padding:4px 8px; background:#ead5c6; color:#723c30; }
        @keyframes planner-leaf { to { transform:rotate(7deg); } }
        @keyframes planner-cloud { to { transform:translateX(5px); } }
        @keyframes schedule-in { from { opacity:.55; transform:translateY(2px); } to { opacity:1; transform:translateY(0); } }
        @media (prefers-reduced-motion:reduce) { .scheduler-widget * { animation:none !important; transition:none !important; } }
      `}</style>
    </section>
  </div>;
};
