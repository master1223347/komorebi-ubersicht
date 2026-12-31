// Desktop placement follows the perimeter widget map.
import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';

export const refreshFrequency = 60000;
export const command = 'date +%s';
export const className = `top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none;`;

const groups = [['Example rituals', ['Add a ritual']]];

function Garden() {
  return <svg className="garden" viewBox="0 0 96 64" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="#e6e8d7" d="M16 8h57v3h10v6h6v9h4v22H4V23h4V14h8z"/>
    <path fill="#f1c784" d="M68 13h9v2h3v8h-3v3h-9v-3h-3v-8h3z"/>
    <path fill="#b2c0a0" d="M4 38h8v-6h8v-5h9v4h9v5h12v-5h8v-4h11v4h9v-4h8v4h7v17H4z"/>
    <path fill="#859d81" d="M4 43h11v-5h8v5h17v-4h12v3h9v-5h17v3h15v12H4z"/>
    <path fill="#8a735b" d="M8 48h80v10H8z"/>
    <path fill="#b69a74" d="M7 48h83v3H7z M13 54h13v1H13z M34 52h12v1H34z M66 54h17v1H66z"/>
    <path fill="#dbcaa5" d="M13 38h27v10H13z M64 41h22v7H64z"/>
    <path fill="#9e805e" d="M12 37h29v2H12z M63 40h24v2H63z M16 43h11v1H16z M71 45h11v1H71z"/>
    <g className="leaves">
      <path fill="#507259" d="M17 38V28h2v10z M26 38V24h2v14z M35 38V29h2v9z M69 41V30h2v11z M78 41V32h2v9z"/>
      <path fill="#789975" d="M14 30h4v3h-4z M18 33h4v3h-4z M23 27h4v3h-4z M28 30h4v3h-4z M32 32h4v3h-4z M70 34h4v3h-4z M75 35h4v3h-4z M79 37h4v3h-4z"/>
      <path fill="#c8796e" d="M14 26h2v-2h4v2h2v3h-8z M24 22h2v-2h4v2h2v3h-8z M66 28h2v-2h4v2h2v3h-8z"/>
      <path fill="#eac68b" d="M33 28h5v3h-5z M77 30h5v3h-5z M17 26h2v2h-2z M27 22h2v2h-2z M69 28h2v2h-2z"/>
    </g>
    <path fill="#b58e75" d="M44 36h14v11h-2v2H44v-3h-3v-5h3z M44 17h4v15h-4z M51 15h4v17h-4z"/>
    <path fill="#f7e7cc" d="M45 18h2v12h-2z M52 16h2v14h-2z M43 29h13v3h3v7h-3v3H43v-2h-2v-8h2z M46 40h9v6h-9z M40 43h4v4h-4z"/>
    <path fill="#ce968a" d="M45 21h1v7h-1z M53 19h1v8h-1z M43 37h3v2h-3z M54 37h3v2h-3z"/>
    <path className="eyes" fill="#574737" d="M45 34h2v2h-2z M53 34h2v2h-2z"/>
    <path fill="#8f655a" d="M49 37h2v1h-2z"/>
    <path fill="#698888" d="M51 43h10v7H51z M60 44h4v4h-3v-1h2v-2h-3z M51 46h-3v-2h-3v-2h2v1h3v2h1z"/>
    <path fill="#9eb3a5" d="M52 44h8v2h-8z M43 44h1v2h-1z M41 46h1v2h-1z"/>
    <path fill="#D4B079" d="M9 49h4v1H9z M17 54h7v1h-7z M72 50h6v1h-6z M80 55h5v1h-5z"/>
    <path fill="#E9BD88" d="M55 45h4v1h-4z M60 28h2v2h-2z M68 25h1v1h-1z"/>
    <path fill="#D28E9B" d="M65 39h2v-2h2v2h2v2h-4v1h-2z M12 30h2v2h-2z"/>
  </svg>;
}

function readExpansion() {
  try {
    const saved = JSON.parse(localStorage.getItem('komorebi.daily.expanded'));
    return Array.isArray(saved) ? saved : [0, 1];
  } catch { return [0, 1]; }
}

const storageKey = 'komorebi.daily';

function readLocal(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey + key));
    return value ?? fallback;
  } catch { return fallback; }
}

function saveLocal(key, value) {
  try { localStorage.setItem(storageKey + key, JSON.stringify(value)); } catch {}
}

function dayKey(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
}

export const initialState = {
  expanded: [0, 1], timestamp: Date.now(), checks: {}, position: { x: 40, y: 40 }, dragging: false
};

export const init = dispatch => {
  dispatch({
    type: 'RESTORE', expanded: readExpansion(),
    checks: readLocal('.checks', {}), position: restorePosition('daily')
  });
};

export const updateState = (event, previous) => {
  if (event.type === 'RESTORE') return {
    ...previous, expanded: event.expanded, checks: event.checks, position: event.position
  };
  if (event.type === 'POSITION') return { ...previous, position: event.position, dragging: event.dragging };
  if (event.type === 'CHECK') return { ...previous, checks: event.checks };
  if (event.type === 'TOGGLE') {
    const expanded = previous.expanded.includes(event.index)
      ? previous.expanded.filter(item => item !== event.index)
      : [...previous.expanded, event.index];
    return { ...previous, expanded };
  }
  if (event.output) return { ...previous, timestamp: Number(event.output.trim()) * 1000 || Date.now() };
  return previous;
};

export const render = ({ expanded, timestamp, checks, position, dragging }, dispatch) => {
  const now = new Date(timestamp);
  function toggle(index) {
    const next = expanded.includes(index) ? expanded.filter(item => item !== index) : [...expanded, index];
    try { localStorage.setItem('komorebi.daily.expanded', JSON.stringify(next)); } catch {}
    dispatch({ type: 'TOGGLE', index });
  }
  const today = dayKey(now);
  const checked = checks[today] || {};
  const allTasks = groups.flatMap(([, tasks]) => tasks);
  const completed = allTasks.filter(task => checked[task]).length;
  function check(task) {
    const next = { ...checks, [today]: { ...checked, [task]: !checked[task] } };
    saveLocal('.checks', next);
    dispatch({ type: 'CHECK', checks: next });
  }
  function drag(event) {
    const panel = event.currentTarget.closest('.daily-rituals');
    beginDrag(event, position, panel, (next, active) => {
      if (!active) saveLocal('.position', next);
      dispatch({ type: 'POSITION', position: next, dragging: active });
    });
  }
  return <section className="daily-rituals" data-layout-id="daily" style={{ left: position.x, top: position.y }}>
    {widgetDraggingEnabled && <button className="drag-handle" onMouseDown={drag} title="Drag to move" aria-label="Drag widget">⠿</button>}
    <header>
      <div>
        <div className="eyebrow"><span lang="ja">日課</span> Daily Rituals</div>
        <h1>{now.toLocaleDateString('en-US', { weekday: 'long' })}</h1>
        <time>{now.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</time>
      </div>
      <Garden />
    </header>
    <div className="plot" role="region" aria-label="Daily ritual groups" tabIndex={0}>
      {groups.map(([name, tasks], index) => {
        const open = expanded.includes(index);
        const count = tasks.filter(task => checked[task]).length;
        return <div className={'group' + (open ? ' is-open' : '')} key={name}>
          <button className="group-title" onClick={() => toggle(index)} aria-expanded={open}>
            <span className="chevron" aria-hidden="true" />
            <strong>{name}</strong>
            <span className="count">{count}/{tasks.length}</span>
          </button>
          {open && <div className="tasks">
            {tasks.map(task => <label key={task}>
              <input type="checkbox" checked={Boolean(checked[task])} onChange={() => check(task)} />
              <span>{task}</span>
            </label>)}
          </div>}
        </div>;
      })}
    </div>
    <footer title="Local progress · sync disconnected">
      <div className="progress">
        <span aria-live="polite">{completed} of {allTasks.length} complete</span>
        <meter aria-label="Rituals complete" min={0} max={allTasks.length} value={completed} />
      </div>
      <div className="seedbed" aria-hidden="true">
        {allTasks.map((task,index) => <svg key={task} className={index < completed ? 'flowered' : ''} viewBox="0 0 9 13" shapeRendering="crispEdges">
          <path fill="#b79574" d="M1 11h7v2H1z" />
          <path className="seed" fill="#927a60" d="M3 9h3v2H3z" />
          <g className="bloom">
            <path fill="#57745d" d="M4 6h1v5H4z M2 8h2v2H2z M5 7h2v2H5z" />
            <path fill={['#b96465','#bd863f','#8b7299'][index%3]} d="M3 2h3v1h1v3H6v1H3V6H2V3h1z" />
            <path fill="#f8d58f" d="M4 4h1v1H4z" />
          </g>
        </svg>)}
      </div>
    </footer>
    <style>{`
        .daily-rituals *{box-sizing:border-box}
        .daily-rituals .drag-handle{position:absolute;right:5px;top:2px;padding:0 3px;background:transparent;border:0;color:#556854;cursor:grab;opacity:.65;z-index:1}
        .daily-rituals .plot:focus-visible,.daily-rituals .drag-handle:focus-visible{outline:2px solid #a45d62;outline-offset:1px}

        .daily-rituals{box-sizing:border-box; color:#344538;font:11px system-ui,sans-serif;position:absolute;pointer-events:auto;max-width:100vw;max-height:100vh;width:256px;height:320px;padding:12px;display:grid;grid-template-rows:66px minmax(0,1fr) 42px;gap:8px;border-radius:12px;background:#f4eddf;box-shadow:0 8px 24px #20251f70;border:1px solid #fffaee;overflow:hidden}
        .daily-rituals header{display:flex;align-items:center;justify-content:space-between;gap:3px}
        .daily-rituals .eyebrow{font-size:8px;letter-spacing:.115em;text-transform:uppercase;font-weight:750;color:#556854}
        .daily-rituals .eyebrow span{margin-right:3px}
        .daily-rituals h1{font:normal 27px/1.05 Georgia,serif;margin:3px 0}
        .daily-rituals header time{color:#655b4e;font-size:10px}
        .daily-rituals .garden{width:96px;height:64px;flex:none}
        .daily-rituals .plot{overflow:auto;min-height:0;scrollbar-width:thin;scrollbar-color:#b49a80 transparent;overscroll-behavior:contain;padding:1px 2px 2px}
        .daily-rituals .group{margin-bottom:3px;border-radius:6px;background:#ebe6d5}
        .daily-rituals .group.is-open{background:#e3e9d9}
        .daily-rituals .group-title{appearance:none;border:0;width:100%;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:25px;display:flex;align-items:center;gap:7px;padding:4px 8px;border-radius:6px;box-shadow:0 1px 0 #a58a6b55;transition:background .18s,transform .18s cubic-bezier(.25,1.55,.55,1)}
        .daily-rituals .group-title:hover{background:#dce5d2}
        .daily-rituals .group-title:active{transform:translateY(1px)}
        .daily-rituals .group-title strong{flex:1;font-size:10.5px}
        .daily-rituals .count{color:#566752;font-size:9px;font-variant-numeric:tabular-nums}
        .daily-rituals .chevron{width:5px;height:5px;border-bottom:1.5px solid;border-right:1.5px solid;transform:rotate(-45deg);transition:transform .18s;margin-right:2px}
        .daily-rituals .group.is-open .chevron{transform:rotate(45deg)}
        .daily-rituals .tasks{padding:3px 6px 4px 15px;animation:ritual-unfold .19s ease-out}
        .daily-rituals .tasks label{display:flex;align-items:center;gap:6px;min-height:22px;cursor:pointer;padding:1px 2px;line-height:1.15}
        .daily-rituals .tasks label:hover{background:#f4eddf80;border-radius:3px}
        .daily-rituals input{appearance:none;width:12px;height:12px;flex:none;margin:0;border:1px solid #82947c;border-radius:3px;background:#fbf5e8;box-shadow:0 1px 1px #6f5b3d22;display:grid;place-items:center}
        .daily-rituals input:checked{background:#57745d;border-color:#57745d}
        .daily-rituals input:checked:after{content:'';width:5px;height:3px;border:solid #fff6e6;border-width:0 0 1.5px 1.5px;transform:translateY(-1px) rotate(-45deg)}
        .daily-rituals input:checked+span{color:#536550}
        .daily-rituals input:focus-visible,.daily-rituals .group-title:focus-visible{outline:2px solid #a45d62;outline-offset:1px}
        .daily-rituals footer{border-top:1px solid #d8c6ad;padding-top:5px}
        .daily-rituals .progress{display:flex;align-items:center;justify-content:space-between;font-size:9px;color:#535e50}
        .daily-rituals meter{width:83px;height:9px;accent-color:#57745d}
        .daily-rituals meter::-webkit-meter-bar{background:#e4d5bd;border:0}
        .daily-rituals meter::-webkit-meter-optimum-value{background:#57745d}
        .daily-rituals .seedbed{margin-top:3px;display:grid;grid-template-columns:repeat(18,1fr);gap:2px}
        .daily-rituals .seedbed svg{width:100%;height:15px}
        .daily-rituals .bloom{opacity:0;transform:translateY(2px);transition:opacity .24s,transform .24s}
        .daily-rituals .flowered .bloom{opacity:1;transform:none}
        .daily-rituals .flowered .seed{opacity:0}
        .daily-rituals .leaves{transform-origin:45px 44px;animation:ritual-sway 6s steps(2,end) infinite alternate}
        .daily-rituals .eyes{transform-origin:49px 35px;animation:ritual-blink 7s steps(1,end) infinite}
        @keyframes ritual-sway{to{transform:rotate(2deg)}}@keyframes ritual-blink{0%,96%,100%{transform:scaleY(1)}98%{transform:scaleY(.25)}}@keyframes ritual-unfold{from{opacity:.6;transform:translateY(-2px)}}@media(prefers-reduced-motion:reduce){.daily-rituals *{animation:none!important;transition:none!important}}

    `}</style>
  </section>;
};
