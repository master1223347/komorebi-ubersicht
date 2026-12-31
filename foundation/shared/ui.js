// Pass the widget's React instance so shared code uses Übersicht's renderer.
export function createUI(React) {
  const h = React.createElement;
  return {
    Panel({ title, children, scale = 1 }) {
      const safeScale = Number.isFinite(scale) && scale >= 0.5 && scale <= 2 ? scale : 1;
      return h('section', {
        className: 'k-panel',
        style: { '--k-scale': safeScale }
      }, title && h('h2', { className: 'k-heading' }, title), children);
    },
    Button({ children, ...props }) {
      return h('button', { type: 'button', ...props, className: 'k-button' }, children);
    },
    Status({ children }) {
      return h('p', { className: 'k-status', role: 'status' }, children);
    }
  };
}
