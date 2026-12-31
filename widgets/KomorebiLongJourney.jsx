// Desktop placement follows the perimeter widget map.
import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const seed = [{ id:'example-goal', title:'Add a goal', category:'academic', notes:'' }];
const categories = [
  { id: 'academic', name: 'Academic & Technical Mastery', icon: '◇' },
  { id: 'career', name: 'Career & Business', icon: '▤' },
  { id: 'health', name: 'Physical Development', icon: '♧' },
  { id: 'creative', name: 'Creative & Craft', icon: '▧' },
  { id: 'character', name: 'Personal Growth', icon: '♢' }
];
const storage = 'komorebi.journey.v1';
export const initialState = {
  goals: seed, categories, expanded: ['academic'], position: { x: 780, y: 40 },
  editing: false, form: null, menu: null, dragging: false, error: ''
};
export const init = dispatch => {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    if (saved && Array.isArray(saved.goals) && Array.isArray(saved.categories)) {
      dispatch({ type: 'RESTORE', saved });
    }
  } catch {
    dispatch({ type: 'PATCH', patch: { error: 'Saved manifesto could not be read.' } });
  }
  dispatch({ type: 'PATCH', patch: { position: restorePosition('journey') } });
};
export const updateState = (event, previous) => {
  if (event.type === 'RESTORE') return { ...previous, ...event.saved };
  if (event.type === 'PATCH') return { ...previous, ...event.patch };
  return previous;
};

function newId() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }

function MountainPass() {
  return <svg className="mountain-pass" viewBox="0 0 246 83" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#394D64" d="M0 0h246v83H0z"/>
    <path fill="#53647A" d="M0 23h246v25H0z"/>
    <path fill="#667687" d="M0 37h246v17H0z"/>
    <path fill="#E2B980" d="M169 11h11v3h5v5h3v9h-3v5h-5v3h-11v-3h-5v-5h-3v-9h3v-5h5z"/>
    <path fill="#EFD29D" d="M169 14h10v3h5v5h-19v-4h4z"/>
    <path fill="#B5B5AE" d="M36 14h2v2h-2z M70 9h1v2h-1z M133 13h2v2h-2z M214 17h2v2h-2z M22 24h2v1h-2z M107 23h1v2h-1z"/>
    <path className="mist" fill="#8F99A1" d="M7 30h29v2H7z M31 28h25v2H31z M187 33h32v2h-32z M209 31h25v2h-25z"/>
    <path fill="#75889A" d="M0 55h13v-5h10v-5h9v-5h10v-5h10v-5h10v-5h9v-4h8v5h8v5h9v5h8v5h9v4h13v6h11v-6h12v-5h10v-5h10v-4h8v5h9v5h12v5h12v6h13v5h23v26H0z"/>
    <path fill="#ACAFAD" d="M62 25h9v-4h8v5h8v5h9v5h-8v-3h-9v-3h-8v4h-8v3H52v-2h10z"/>
    <path fill="#62798A" d="M0 57h22v-4h13v-4h12v-5h10v-6h10v3h10v5h11v6h15v7h20v24H0z M125 58h17v-4h12v-6h12v-5h12v3h13v5h15v4h17v4h23v24H125z"/>
    <path fill="#425B68" d="M0 64h29v-3h23v-3h30v4h24v5h22v-3h27v-5h30v3h26v3h35v18H0z"/>
    <path fill="#344B53" d="M0 71h31v-4h28v4h27v5h43v-4h31v-5h32v4h29v4h25v8H0z"/>
    <path fill="#B79D73" d="M101 83v-4h10v-3h12v-3h10v-3h8v-2h10v-2h10v2h-8v3h-9v3h-8v4h-8v5z"/>
    <path fill="#D5B68B" d="M108 83v-3h8v-3h12v-3h9v-2h8v2h-7v4h-7v5z"/>
    <g fill="#2F454D">
      <path d="M18 70h3V49h-3z M12 60h15v-3h-3v-4h-3v-4h-3v4h-3v4h-3z M9 65h21v-4H9z M6 69h27v-4H6z"/>
      <path d="M219 76h3V47h-3z M215 54h11v4h-11z M212 58h17v5h-17z M208 63h24v5h-24z M205 68h30v5h-30z M217 53h7v-4h-7z"/>
      <path d="M198 76h2V59h-2z M195 61h8v4h-8z M192 65h14v4h-14z M189 69h20v4h-20z"/>
    </g>
    <path fill="#443E43" d="M149 59h34v3h-34z M153 55h26v4h-26z M157 51h18v4h-18z M153 62h26v12h-26z"/>
    <path fill="#9A7360" d="M155 62h22v10h-22z M153 73h26v2h-26z"/>
    <path fill="#684E48" d="M164 62h5v10h-5z M155 68h9v2h-9z M169 68h8v2h-8z"/>
    <path className="lanterns" fill="#F0C783" d="M157 64h5v4h-5z M171 64h4v4h-4z M144 68h3v4h-3z"/>
    <path fill="#738379" d="M1 77h19v1H1z M35 79h13v1H35z M80 76h8v1h-8z M180 79h14v1h-14z M229 79h10v1h-10z"/>
    <path fill="#D0CBDF" opacity=".78" d="M26 15h1v1h-1z M56 8h2v1h-2z M117 12h1v2h-1z M205 19h2v1h-2z M228 10h1v1h-1z"/>
    <path fill="#ADBDD4" opacity=".7" d="M17 43h15v1H17z M61 39h19v1H61z M186 40h23v1h-23z"/>
    <path fill="#F4D6A7" d="M158 66h1v2h-1z M173 65h1v2h-1z M147 74h7v1h-7z"/>
  </svg>;
}

function Crest({kind}) {
  const paths = {
    academic:'M3 4h5l2 2 2-2h5v11h-5l-2 2-2-2H3z M10 6v11',
    career:'M3 7h14v10H3z M7 7V4h6v3 M3 11h14 M9 11v2h2v-2',
    health:'M10 17V9m0 3C4 12 3 8 3 5c4 0 7 2 7 7Zm0-2c0-5 3-7 7-7 0 4-2 7-7 7Z',
    creative:'m10 2 2.4 5.6L18 10l-5.6 2.4L10 18l-2.4-5.6L2 10l5.6-2.4z',
    character:'M10 2C7 6 4 9 4 12a6 6 0 0 0 12 0c0-3-3-6-6-10Z M10 15c-2 0-3-1-3-3'
  };
  return <svg className="crest" viewBox="0 0 20 20" aria-hidden="true"><path d={paths[kind]}/></svg>;
}

export const render = (state, dispatch) => {
  const { goals, categories, expanded, position, editing, form, menu, dragging, error } = state;
  function patch(value) { dispatch({ type: 'PATCH', patch: value }); }
  function save(value) {
    const next = { ...state, ...value };
    try {
      localStorage.setItem(storage, JSON.stringify({
        goals: next.goals, categories: next.categories, expanded: next.expanded, position: next.position
      }));
      patch({ form: null, menu: null, error: '', ...value });
    } catch { patch({ error: 'Could not save the manifesto.' }); }
  }
  function toggleCategory(id) {
    save({ expanded: expanded.includes(id) ? expanded.filter(item => item !== id) : [...expanded, id] });
  }
  function drag(event) {
    beginDrag(event, position, event.currentTarget.closest('.long-journey'), (next, active) => {
      patch({ position: next, dragging: active });
      if (!active) save({ position: next });
    });
  }
  function editGoal(goal, category) {
    patch({ form: { kind: 'goal', id: goal?.id || '', title: goal?.title || '',
      notes: goal?.notes || '', category: goal?.category || category }, menu: null });
  }
  function submit() {
    if (!form) return;
    if (form.kind === 'goal' && form.title.trim()) {
      const goal = { id: form.id || newId(), title: form.title.trim(), notes: form.notes, category: form.category };
      save({ goals: form.id ? goals.map(item => item.id === form.id ? goal : item) : [...goals, goal],
        expanded: [...new Set([...expanded, form.category])] });
    }
    if (form.kind === 'category' && form.title.trim()) {
      const category = { id: form.id || newId(), name: form.title.trim(), icon: '♢' };
      save({ categories: form.id ? categories.map(item => item.id === form.id ? category : item) : [...categories, category] });
    }
  }
  function reorder(id, direction) {
    const goal = goals.find(item => item.id === id);
    const siblings = goals.filter(item => item.category === goal.category);
    const target = siblings[siblings.findIndex(item => item.id === id) + direction];
    if (!target) return;
    const next = [...goals];
    const from = next.indexOf(goal);
    const to = next.indexOf(target);
    [next[from], next[to]] = [next[to], next[from]];
    save({ goals: next });
  }
  return <div onKeyDown={event => { if (event.key === 'Escape') patch({ form: null, menu: null }); }}>
    <section className="long-journey" data-layout-id="journey" style={{ left: position.x, top: position.y }}>
      <div className="ambitions-content">
      {widgetDraggingEnabled && <button className="journey-drag" onMouseDown={drag} title="Drag to move" aria-label="Move manifesto">⠿</button>}
      <header>
        <MountainPass />
        <div className="ambitions-title">
          <div className="journey-eyebrow"><span lang="ja">志</span> Life Ambitions</div>
          <h1>The long journey</h1>
          <span className="journey-total">{goals.length} goals</span>
        </div>
      </header>
      <div className="ambitions-scroll" role="region" aria-label="Ambition goals and options" tabIndex={0}
        ref={node => {
          if (!node) return;
          const editor = form?.kind || '';
          if (editor && node.dataset.editor !== editor) node.scrollTop = 0;
          node.dataset.editor = editor;
        }}>
      {form && <div className="journey-form">
        <div className="form-head">
          <strong>{form.kind === 'delete' ? 'Delete goal?' : form.kind === 'category' ? 'Category' : form.id ? 'Edit goal' : 'New goal'}</strong>
          <button onClick={() => patch({ form: null })} aria-label="Close editor">×</button>
        </div>
        {form.kind === 'delete' ? <button onClick={() => save({ goals: goals.filter(goal => goal.id !== form.id) })}>Confirm delete</button> : <div>
          <label>{form.kind === 'category' ? 'Name' : 'Goal text'}
            <textarea value={form.title} onChange={event => patch({ form: { ...form, title: event.target.value } })} />
          </label>
          {form.kind === 'goal' && <div>
            <label>Category<select value={form.category} onChange={event => patch({ form: { ...form, category: event.target.value } })}>
              {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select></label>
            <label>Notes<textarea value={form.notes} onChange={event => patch({ form: { ...form, notes: event.target.value } })} /></label>
          </div>}
          <button className="journey-save" disabled={!form.title.trim()} onClick={submit}>Save</button>
        </div>}
      </div>}
      {error && <p role="alert">{error}</p>}
      <div className="journey-list">
        {categories.map(category => {
          const items = goals.filter(goal => goal.category === category.id);
          const open = expanded.includes(category.id);
          return <section className={'journey-category' + (open ? ' is-open' : '')} key={category.id}>
            <button className="category-toggle" onClick={() => toggleCategory(category.id)} aria-expanded={open}>
              <span className="category-icon">{['academic','career','health','creative','character'].includes(category.id) ? <Crest kind={category.id} /> : category.icon}</span>
              <span className="category-title">{category.name}</span>
              <span className="goal-count">{items.length}</span>
              <span className="journey-chevron" aria-hidden="true" />
            </button>
            {open && <div className="goal-list">
              {items.map((goal, index) => <div className="goal-entry" key={goal.id}>
                <div className="goal-line">
                  <span className="goal-title">{goal.title}</span>
                  {editing && <button className="goal-more" onClick={() => patch({ menu: menu === goal.id ? null : goal.id })}
                    aria-expanded={menu === goal.id} aria-label={'Actions for ' + goal.title}>⋯</button>}
                </div>
                {goal.notes && <details className="goal-notes"><summary>Notes</summary><p>{goal.notes}</p></details>}
                {menu === goal.id && editing && <div className="goal-menu">
                  <button onClick={() => editGoal(goal, category.id)}>Edit</button>
                  <button disabled={index === 0} onClick={() => reorder(goal.id, -1)}>↑</button>
                  <button disabled={index === items.length - 1} onClick={() => reorder(goal.id, 1)}>↓</button>
                  <button onClick={() => patch({ form: { kind: 'delete', id: goal.id }, menu: null })}>Delete</button>
                </div>}
              </div>)}
              {editing && <button className="add-goal" onClick={() => editGoal(null, category.id)}>+ Add goal</button>}
            </div>}
          </section>;
        })}
      </div>
      {editing && <div className="journey-tools">
        <button onClick={() => patch({ form: { kind: 'category', title: '' } })}>+ Category</button>
        {categories.map(category => <button key={category.id} onClick={() =>
          patch({ form: { kind: 'category', id: category.id, title: category.name } })}>Rename {category.name}</button>)}
      </div>}
      </div>
      <footer title="Local copy of app seed · sync disconnected">
        <button className="edit-mode" aria-expanded={editing} onClick={() => patch({ editing: !editing, form: null, menu: null })}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 10 7-7 3 3-7 7-4 1z M9 4l3 3" /></svg>
          {editing ? 'Done editing' : 'Edit goals'}
        </button>
      </footer>
      </div>
      <style>{`
        .long-journey { position:absolute; pointer-events:auto; box-sizing:border-box; width:272px; height:344px; max-width:100vw; max-height:100vh; overflow:hidden; background:#ede5d5; color:#283e53; border:1px solid #fff5e3; border-radius:12px; box-shadow:0 8px 24px #15222c55; font:11px/1.35 system-ui,sans-serif; }
        .long-journey * { box-sizing:border-box; }
        .long-journey .ambitions-content { height:100%; display:grid; grid-template-rows:128px minmax(0,1fr) 23px; gap:6px; padding:12px; }
        .long-journey header { position:relative; border-radius:7px; overflow:hidden; background:#394d64; color:#fff0d2; }
        .long-journey .mountain-pass { width:100%; height:83px; display:block; }
        .long-journey .mist { animation:ambition-mist 15s steps(9,end) infinite alternate; }
        .long-journey .lanterns { animation:ambition-light 6s steps(2,end) infinite alternate; }
        .long-journey .ambitions-title { position:relative; padding:4px 9px 5px; }
        .long-journey .journey-eyebrow { font-size:8px; letter-spacing:.12em; text-transform:uppercase; color:#f1d6aa; font-weight:650; }
        .long-journey .journey-eyebrow span { margin-right:3px; }
        .long-journey h1 { font:normal 21px/1.05 Georgia,serif; margin:1px 0 0; }
        .long-journey .journey-total { position:absolute; bottom:7px; right:9px; font-size:9px; color:#f1d6aa; }
        .long-journey .ambitions-scroll { min-height:0; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#a49a84 transparent; padding:1px 2px; }
        .long-journey button { appearance:none; border:0; border-radius:5px; background:#d9e1e3; color:inherit; font:650 10px system-ui; cursor:pointer; padding:3px 7px; box-shadow:0 1px 0 #91a3ad; transition:transform .22s cubic-bezier(.25,1.55,.55,1),background .15s; }
        .long-journey button:hover { background:#c7d5dc; }
        .long-journey button:active { transform:translateY(1px); box-shadow:none; }
        .long-journey button:disabled { opacity:.45; cursor:default; }
        .long-journey :focus-visible { outline:2px solid #8b6840; outline-offset:1px; }
        .long-journey .journey-drag { position:absolute; z-index:1; right:3px; top:1px; padding:0 3px; background:transparent; box-shadow:none; opacity:.65; cursor:grab; }
        .long-journey .journey-category { margin-bottom:4px; border-radius:6px; background:#f7efdf; }
        .long-journey .journey-category.is-open { background:#dfe5e6; }
        .long-journey .category-toggle { width:100%; display:grid; grid-template-columns:21px minmax(0,1fr) 22px 7px; align-items:center; gap:6px; padding:3px 7px; min-height:27px; background:transparent; text-align:left; border-radius:6px; box-shadow:0 1px 0 #aa997c76; }
        .long-journey .category-toggle:hover { background:#e1e8e8; }
        .long-journey .category-icon { display:grid; place-items:center; width:20px; height:20px; background:#dce3e4; border-radius:4px; color:#344f66; }
        .long-journey .crest,.long-journey .edit-mode svg { width:13px; height:13px; fill:none; stroke:currentColor; stroke-width:1.45; stroke-linecap:round; stroke-linejoin:round; }
        .long-journey .category-title,.long-journey .goal-title { min-width:0; overflow-wrap:anywhere; }
        .long-journey .goal-count { font-size:9px; text-align:right; color:#536679; font-variant-numeric:tabular-nums; }
        .long-journey .journey-chevron { width:5px; height:5px; border:solid #526a7d; border-width:0 1.4px 1.4px 0; transform:rotate(-45deg); transition:transform .17s; }
        .long-journey .is-open .journey-chevron { transform:rotate(45deg); }
        .long-journey .goal-list { padding:3px 8px 4px 22px; animation:ambition-open .18s ease-out; }
        .long-journey .goal-entry { padding:4px 0; border-bottom:1px dotted #9aabba; line-height:1.25; }
        .long-journey .goal-entry:last-child { border-bottom:0; }
        .long-journey .goal-line { display:flex; align-items:flex-start; gap:5px; }
        .long-journey .goal-line::before { content:'•'; color:#8b6840; }
        .long-journey .goal-title { flex:1; }
        .long-journey .goal-more { padding:0 5px; box-shadow:none; background:transparent; }
        .long-journey .goal-menu,.long-journey .journey-tools { display:flex; flex-wrap:wrap; gap:4px; margin:5px 0; }
        .long-journey .goal-notes { margin:3px 0 0 8px; }
        .long-journey .goal-notes summary { cursor:pointer; }
        .long-journey .goal-notes p { white-space:pre-wrap; overflow-wrap:anywhere; }
        .long-journey .journey-form { padding:6px; margin-bottom:5px; border-radius:6px; background:#dfe5e6; animation:ambition-open .18s ease-out; }
        .long-journey .form-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:4px; }
        .long-journey .journey-form textarea,.long-journey .journey-form select { display:block; width:100%; margin:3px 0 5px; padding:4px; border:1px solid #91a3ad; border-radius:4px; background:#f7efdf; color:inherit; font:inherit; }
        .long-journey .journey-save { background:#394d64; color:#fff0d2; }
        .long-journey footer { display:flex; justify-content:flex-end; align-items:end; border-top:1px solid #cfbea2; }
        .long-journey .edit-mode { display:inline-flex; align-items:center; gap:4px; padding:2px 7px; font-size:9px; }
        .long-journey .edit-mode svg { width:11px; height:11px; }
        @keyframes ambition-mist { to { transform:translateX(7px); } }
        @keyframes ambition-light { to { opacity:.7; } }
        @keyframes ambition-open { from { opacity:.6; transform:translateY(-2px); } }
        @media(prefers-reduced-motion:reduce) { .long-journey * { animation:none!important; transition:none!important; } }
      `}</style>
    </section>
  </div>;
};
