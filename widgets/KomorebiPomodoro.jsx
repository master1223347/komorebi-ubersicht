// Desktop placement follows the perimeter widget map.
import { run } from 'uebersicht';
import { beginDrag, restorePosition, widgetDraggingEnabled } from '/Users/abhi/Library/Application Support/Komorebi/foundation/shared/layout.cjs';

export const className = `top:0; left:0; width:100vw; height:100vh; pointer-events:none;`;
export const command = '';
export const refreshFrequency = false;
const storage = 'komorebi.pomodoro.v1';
const defaults = { duration: 25 * 60000, remaining: 25 * 60000, deadline: null, position: { x: 1120, y: 40 } };
export const initialState = { timer: defaults, now: Date.now(), settings: false, custom: '', pending: null, dragging: false, error: '' };

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    return saved && Number.isFinite(saved.duration) && saved.duration > 0 ? { ...defaults, ...saved } : defaults;
  } catch { return defaults; }
}
function persist(timer) {
  localStorage.setItem(storage, JSON.stringify(timer));
}
function remaining(timer, now) {
  return timer.deadline == null ? timer.remaining : Math.max(0, timer.deadline - now);
}
function completeIfDue(timer, dispatch) {
  if (timer.deadline == null || timer.deadline > Date.now()) return timer;
  const completed = { ...timer, deadline: null, remaining: 0 };
  try {
    persist(completed);
    run("afplay /System/Library/Sounds/Glass.aiff >/dev/null 2>&1 & osascript -e 'display notification \"Focus time complete.\" with title \"Komorebi\"'").catch(() => {});
  } catch {
    dispatch({ type: 'PATCH', patch: { error: 'Could not save timer completion.' } });
  }
  return completed;
}
export const init = dispatch => {
  let timer = read();
  timer = completeIfDue(timer, dispatch);
  timer = { ...timer, position: restorePosition('focus') };
  try { persist(timer); } catch {}
  dispatch({ type: 'PATCH', patch: { timer, now: Date.now() } });
  setInterval(() => {
    if (timer.deadline == null) return;
    timer = completeIfDue(read(), dispatch);
    dispatch({ type: 'PATCH', patch: { timer, now: Date.now() } });
  }, 1000);
  // Read the latest timer on every tick, including after it has been started again.
  window.addEventListener('komorebi-timer-updated', () => { timer = read(); });
};
export const updateState = (event, previous) =>
  event.type === 'PATCH' ? { ...previous, ...event.patch } : previous;

function TeaCounter() {
  return <svg className="tea-art" viewBox="0 0 194 68" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#305450" d="M0 0h194v68H0z"/>
    <path fill="#52716A" d="M17 4h54v41H17z"/>
    <path fill="#CEBE91" d="M20 7h48v34H20z"/>
    <path fill="#E7D3A6" d="M22 9h44v14H22z"/>
    <path fill="#B6BB8C" d="M22 29h7v-4h9v-5h8v4h8v4h12v13H22z"/>
    <path fill="#879E80" d="M22 34h10v-4h14v3h10v-3h10v11H22z"/>
    <path fill="#6A8272" d="M42 8h2v33h-2z M21 24h46v2H21z"/>
    <path fill="#244540" d="M0 51h194v17H0z"/>
    <path fill="#95694E" d="M0 51h194v12H0z"/>
    <path fill="#B98960" d="M0 51h194v3H0z M10 58h30v1H10z M137 57h42v1h-42z M61 61h30v1H61z"/>
    <path fill="#694E3D" d="M57 55h76v5H57z M62 53h65v3H62z"/>
    <path fill="#274C4C" d="M62 36h58v8h-4v6h-5v5H73v-4h-5v-6h-4v-4h-2z"/>
    <path fill="#7CA09A" d="M64 39h54v5h-4v5h-6v3H76v-4h-5v-5h-7z"/>
    <path fill="#9EB7A5" d="M72 44h7v3h7v3H76v-3h-4z M87 48h7v2h-7z"/>
    <path fill="#587F7B" d="M111 40h6v4h-4v6h-6v2h-8v-3h7v-4h5z"/>
    <path fill="#D2C8A3" d="M65 34h7v-3h39v3h7v3h-5v3H71v-2h-6z"/>
    <path fill="#73904D" d="M72 34h39v4H72z M77 32h29v3H77z"/>
    <path fill="#B9C879" d="M79 34h12v1H79z M88 36h13v1H88z M101 33h6v1h-6z M75 36h5v1h-5z"/>
    <path fill="#604839" d="M138 51h21v4h-21z"/>
    <path fill="#CF9D5D" d="M142 25h4v-6h7v6h4v5h4v17h-4v5h-17v-5h-4V31h3v-4h3z"/>
    <path fill="#E9BE7A" d="M147 20h4v8h-4z M140 33h2v15h-2z M145 30h2v20h-2z M151 30h2v20h-2z M156 33h2v15h-2z"/>
    <path fill="#8D6647" d="M144 26h10v3h-10z M143 48h12v2h-12z"/>
    <path fill="#CDAD7B" d="M12 52h36v4H12z"/>
    <path fill="#E6C991" d="M13 48h7v-3h13v3h6v4H13z"/>
    <path fill="#B58055" d="M18 48h7v2h-7z M28 47h5v2h-5z"/>
    <path fill="#BD875D" d="M170 19h9v16h-9z M166 18h17v3h-17z"/>
    <path fill="#F4D59B" d="M171 22h7v8h-7z"/>
    <g className="steam" fill="#DADDCF">
      <path d="M82 27h3v-4h-2v-4h2v-4h-2v-5h-2v6h2v3h-2v5h1z"/>
      <path d="M95 28h3v-4h-2v-5h2v-4h-2V8h-2v8h2v3h-2v6h1z"/>
      <path d="M104 25h2v-4h-2v-4h2v-5h-2v4h-2v6h2z"/>
    </g>
    <path fill="#C9C77E" opacity=".76" d="M48 56h18v1H48z M119 56h26v1h-26z M154 59h13v1h-13z"/>
    <path fill="#F3DEA6" d="M172 23h3v1h-3z M174 28h2v1h-2z M179 35h4v1h-4z"/>
    <path fill="#CED9A0" opacity=".54" d="M27 26h9v1h-9z M37 23h6v1h-6z M125 20h2v2h-2z"/>
  </svg>;
}

function TimerIcon({name}) {
  const paths={play:'m6 3 7 5-7 5z',pause:'M6 4v8m4-8v8',reset:'M4 6a5 5 0 1 1-.2 5M4 3v4h4',settings:'M3 5h10M3 11h10M6 3v4m4 2v4'};
  return <svg className="timer-icon" viewBox="0 0 16 16" aria-hidden="true"><path d={paths[name]}/></svg>;
}

export const render = (state, dispatch) => {
  const { timer, now, settings, custom, pending, dragging, error } = state;
  function patch(value) { dispatch({ type: 'PATCH', patch: value }); }
  function save(next, extra = {}) {
    try {
      persist(next);
      window.dispatchEvent(new Event('komorebi-timer-updated'));
      patch({ timer: next, now: Date.now(), error: '', ...extra });
    } catch { patch({ error: 'Could not save timer.' }); }
  }
  function choose(duration) {
    if (timer.deadline != null) {
      patch({ pending: duration, settings: false });
    } else {
      save({ ...timer, duration, remaining: duration, deadline: null }, { pending: null, settings: false });
    }
  }
  function toggle() {
    const current = remaining(timer, Date.now());
    if (timer.deadline != null) save({ ...timer, deadline: null, remaining: current });
    else {
      const amount = current > 0 ? current : timer.duration;
      save({ ...timer, remaining: amount, deadline: Date.now() + amount });
    }
  }
  function drag(event) {
    beginDrag(event, timer.position, event.currentTarget.closest('.focus-timer'), (position, active) => {
      if (active) patch({ timer: { ...timer, position }, dragging: true });
      else save({ ...read(), position }, { dragging: false });
    });
  }
  const seconds = Math.ceil(remaining(timer, now) / 1000);
  const display = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
  const running = timer.deadline != null;
  const minutes = Number(custom);
  const valid = Number.isSafeInteger(minutes) && minutes > 0 && Number.isSafeInteger(minutes * 60000 + Date.now());
  return <div onKeyDown={event => { if (event.key === 'Escape') patch({ settings: false, pending: null }); }}>
    <section className={'focus-timer' + (running ? ' is-running' : '')} data-layout-id="focus" style={{ left: timer.position.x, top: timer.position.y }}>
      {widgetDraggingEnabled && <button className="focus-drag" onMouseDown={drag} title="Drag to move" aria-label="Move Pomodoro">⠿</button>}
      <header><div className="eyebrow"><span lang="ja">抹茶</span> Pomodoro</div>
        <button className="settings" aria-expanded={settings} onClick={() => patch({ settings: !settings, pending: null })} title="Custom duration" aria-label="Custom duration"><TimerIcon name="settings" /></button>
      </header>
      <TeaCounter />
      <div className="timeface">
        <div className="timer-digits" role="timer">{display}</div>
        <div className="timer-caption">{running ? 'Focus in progress' : seconds === 0 ? 'Session complete' : seconds * 1000 === timer.duration ? 'Ready to focus' : 'Paused'}</div>
        <div className="track"><div style={{ width: Math.min(100, remaining(timer, now) / timer.duration * 100) + '%' }} /></div>
      </div>
      <div className="timer-buttons">
        <button className="reset" onClick={() => save({ ...timer, deadline: null, remaining: timer.duration }, { pending: null, settings: false })} aria-label="Reset timer"><TimerIcon name="reset" /></button>
        <button className="play primary" onClick={toggle} aria-label={running ? 'Pause timer' : 'Start timer'}><TimerIcon name={running ? 'pause' : 'play'} /></button>
      </div>
      <div className="presets" aria-label="Timer presets">
        {[5, 25, 50].map(value => <button key={value} aria-pressed={timer.duration === value * 60000}
          onClick={() => choose(value * 60000)}>{value} min</button>)}
      </div>
      {settings && <div className="duration-sheet" role="region" aria-label="Custom duration">
        <strong>Custom duration</strong>
        <label>Minutes <input type="number" min="1" step="1" value={custom} onChange={event => patch({ custom: event.target.value })}
          onKeyDown={event => { if (valid && event.key === 'Enter') choose(minutes * 60000); }} /></label>
        <button className="primary" disabled={!valid} onClick={() => choose(minutes * 60000)}>Set duration</button>
      </div>}
      {pending != null && <div className="duration-sheet" role="region" aria-label="Confirm duration change">
        <strong>Reset the running timer to {pending / 60000} minutes?</strong>
        <div className="confirm-actions">
          <button className="primary" onClick={() => save({ ...timer, duration: pending, remaining: pending, deadline: null }, { pending: null, settings: false })}>Reset</button>
          <button onClick={() => patch({ pending: null })}>Keep running</button>
        </div>
      </div>}
      {error && <p className="focus-error" role="alert">{error}</p>}
      <style>{`

        .focus-timer{position:absolute;pointer-events:auto;max-width:100vw;max-height:100vh;box-sizing:border-box;color:#293e3a;font:11px system-ui,sans-serif;width:224px;height:248px;padding:10px;display:grid;grid-template-rows:18px 68px 56px 36px 24px;gap:6px;border:1px solid #fff2dc;border-radius:12px;background:#efe0c7;box-shadow:0 8px 24px #17262180;overflow:hidden}

        .focus-timer header{display:flex;align-items:center;justify-content:space-between}
        .focus-timer .eyebrow{font-size:8px;font-weight:750;letter-spacing:.15em;text-transform:uppercase}
        .focus-timer .eyebrow span{color:#724e39;margin-right:4px}
        .focus-timer .tea-art{width:100%;height:68px;display:block;border-radius:6px;background:#305450}

        .focus-timer .steam{opacity:0}
        .focus-timer.is-running .steam{animation:pomodoro-steam-rise 3.1s steps(7,end) infinite}
        @keyframes pomodoro-steam-rise{
        0%{opacity:.12;transform:translateY(4px)}
        45%{opacity:.67}
        100%{opacity:0;transform:translateY(-6px)}}

        .focus-timer .timeface{text-align:center;display:grid;align-content:center;gap:3px}
        .focus-timer .timer-digits{font:38px/.9 Georgia,serif;font-variant-numeric:lining-nums tabular-nums;color:#293e3a;letter-spacing:.015em}
        .focus-timer .timer-caption{font-size:9px;color:#55645b}
        .focus-timer .track{height:3px;border-radius:4px;overflow:hidden;background:#d0b99a;margin:1px 12px 0}
        .focus-timer .track div{height:100%;width:100%;background:#687f60;transition:width .25s linear}

        .focus-timer button{appearance:none;border:0;border-radius:6px;background:#e4cfaf;color:inherit;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font:650 10px system-ui;padding:3px 7px;box-shadow:0 2px 0 #b99574;transition:transform .22s cubic-bezier(.25,1.55,.55,1),box-shadow .15s,filter .15s}
        .focus-timer button:hover{filter:brightness(1.05)}
        .focus-timer button:active{transform:translateY(2px);box-shadow:none;transition-duration:.08s}
        .focus-timer button:focus-visible,.focus-timer input:focus-visible{outline:2px solid #905735;outline-offset:2px}
        .focus-timer .timer-icon{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
        .focus-timer .settings{height:18px;padding:1px 4px;background:transparent;box-shadow:none}
        .focus-timer .timer-buttons{position:relative;display:flex;align-items:center;justify-content:center}
        .focus-timer .timer-buttons button{border-radius:50%;padding:0}
        .focus-timer .timer-buttons .reset{position:absolute;left:45px;width:25px;height:25px}
        .focus-timer .timer-buttons .play{width:35px;height:35px}
        .focus-timer .primary{background:#305450;color:#fff1d7;box-shadow:0 2px 0 #25423d}
        .focus-timer .primary .timer-icon{width:16px;height:16px}
        .focus-timer .presets{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding-bottom:2px}
        .focus-timer .presets button[aria-pressed=true]{background:#cddbb9;box-shadow:0 2px 0 #869a73}

        .focus-timer .duration-sheet{position:absolute;bottom:10px;left:10px;right:10px;max-height:126px;overflow:auto;background:#f4e8d2;border:1px solid #c3a57f;border-radius:7px;padding:8px;box-shadow:0 3px 8px #39281944;animation:pomodoro-sheet-in .2s ease-out}
        .focus-timer .duration-sheet label{display:block;margin:5px 0}
        .focus-timer .duration-sheet input{width:62px;padding:3px 5px;border:1px solid #b99574;border-radius:4px;background:#fff5e4;color:inherit;font:inherit}
        @keyframes pomodoro-sheet-in{
        from{opacity:.6;transform:translateY(3px)}}
        @media(prefers-reduced-motion:reduce){.focus-timer *{animation:none!important;transition:none!important}
        .focus-timer.is-running .steam{opacity:.5}}

        .focus-timer *{box-sizing:border-box}
        .focus-timer .focus-drag{position:absolute;right:33px;top:3px;padding:1px 3px;background:transparent;box-shadow:none;opacity:.65;cursor:grab}
        .focus-timer .duration-sheet{z-index:1}
        .focus-timer .confirm-actions{display:flex;gap:6px;margin-top:6px}
        .focus-timer button:disabled{opacity:.5;cursor:default}
        .focus-timer .focus-error{position:absolute;left:10px;right:10px;bottom:6px;z-index:2;margin:0;padding:4px 6px;border-radius:5px;background:#f4e8d2;color:#803f2e}
      `}</style>
    </section>
  </div>;
};
