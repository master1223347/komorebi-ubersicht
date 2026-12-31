// Shared desktop placement. All dimensions and positions use CSS pixels.
const KEY = 'komorebi.desktop.layout.v6';
const widgetDraggingEnabled = false;
const defaults = {
  "daily": {
    "x": 20,
    "y": 20,
    "width": 240,
    "height": 360
  },
  "weekly": {
    "x": 280,
    "y": 20,
    "width": 260,
    "height": 340
  },
  "journey": {
    "x": 20,
    "y": 520,
    "width": 260,
    "height": 400
  },
  "focus": {
    "x": 300,
    "y": 660,
    "width": 220,
    "height": 260
  },
  "kanban": {
    "x": 980,
    "y": 620,
    "width": 460,
    "height": 300
  },
  "calendar": {
    "x": 1160,
    "y": 20,
    "width": 280,
    "height": 400
  },
  "scheduler": {
    "x": 760,
    "y": 660,
    "width": 180,
    "height": 240
  },
  "notes": {
    "x": 960,
    "y": 20,
    "width": 180,
    "height": 160
  },
  "study": {
    "x": 700,
    "y": 20,
    "width": 200,
    "height": 180
  },
  "gmail": {
    "x": 920,
    "y": 200,
    "width": 200,
    "height": 160
  },
  "cabinet": {
    "x": 660,
    "y": 220,
    "width": 180,
    "height": 160
  },
  "bookmarks": {
    "x": 1260,
    "y": 440,
    "width": 180,
    "height": 160
  },
  "music": {
    "x": 540,
    "y": 600,
    "width": 200,
    "height": 140
  },
  "weather": {
    "x": 540,
    "y": 760,
    "width": 180,
    "height": 160
  },
  "clock": {
    "x": 20,
    "y": 420,
    "width": 160,
    "height": 80
  },
  "companion": {
    "x": 560,
    "y": 40,
    "width": 120,
    "height": 120
  },
  "cinema": {
    "x": 340,
    "y": 520,
    "width": 180,
    "height": 120
  },
  "arcade": {
    "x": 1080,
    "y": 480,
    "width": 160,
    "height": 120
  }
};

function readLayout() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    const layout = { ...defaults, ...saved };
    if (localStorage.getItem('komorebi.village.enabled') !== 'true') delete layout.village;
    return layout;
  } catch { return { ...defaults }; }
}

function writeLayout(layout) {
  try { localStorage.setItem(KEY, JSON.stringify(layout)); } catch {}
}

function restorePosition(id) {
  const layout = readLayout();
  if (id === 'village' && !layout.village) {
    const position = availablePosition(id, { x: 0, y: 0 }, 240, 180);
    if (!position) throw new Error('No room for Village on this desktop.');
    layout.village = { ...position, width: 240, height: 180 };
    try { localStorage.setItem('komorebi.village.enabled', 'true'); } catch {}
  }
  // Apply this one-time adjustment to Little Station's saved position.
  if (id === 'bookmarks') {
    const migration = 'komorebi.layout.little-station-left.v1';
    try {
      if (!localStorage.getItem(migration)) {
        layout[id] = { ...layout[id], x: Math.max(0, layout[id].x - 40) };
        writeLayout(layout);
        localStorage.setItem(migration, 'applied');
      }
    } catch {}
  }
  if (id === 'bookmarks') {
    const migration = 'komorebi.layout.little-station-left.v2';
    try {
      if (!localStorage.getItem(migration)) {
        layout[id] = { ...layout[id], x: Math.max(0, layout[id].x - 40) };
        writeLayout(layout);
        localStorage.setItem(migration, 'applied');
      }
    } catch {}
  }
  writeLayout(layout);
  return { x: layout[id].x, y: layout[id].y };
}

// Free placement. Keep the panel on screen without snapping or gutters.
function availablePosition(id, wanted, width, height) {
  return {
    x: Math.max(0, Math.min(wanted.x, Math.max(0, window.innerWidth - width))),
    y: Math.max(0, Math.min(wanted.y, Math.max(0, window.innerHeight - height)))
  };
}

function beginDrag(event, position, panel, onPosition) {
  if (!widgetDraggingEnabled || event.button !== 0) return;
  event.preventDefault();
  const id = panel.dataset.layoutId;
  const start = { x: event.clientX, y: event.clientY };
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  let next = position;
  onPosition(next, true);
  function move(moveEvent) {
    const candidate = availablePosition(id, {
      x: position.x + moveEvent.clientX - start.x,
      y: position.y + moveEvent.clientY - start.y
    }, width, height);
    if (!candidate || candidate.x === next.x && candidate.y === next.y) return;
    next = candidate;
    onPosition(next, true);
  }
  function finish() {
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', finish);
    window.removeEventListener('blur', finish);
    const layout = readLayout();
    if (id) {
      layout[id] = { ...next, width, height };
      writeLayout(layout);
    }
    onPosition(next, false);
  }
  window.addEventListener('mousemove', move);
  window.addEventListener('mouseup', finish);
  window.addEventListener('blur', finish);
}

module.exports = { beginDrag, restorePosition, widgetDraggingEnabled };
