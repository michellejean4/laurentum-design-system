import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';

/**
 * This project is a component library; the real experience lives in
 * Storybook (`npm run storybook`). This tiny page just points there.
 */
function App() {
  return (
    <div
      className="lr-root"
      style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}
    >
      <div>
        <p className="lr-eyebrow">Laurentum</p>
        <h1 className="lr-display" style={{ color: 'var(--lr-surface-brand)', fontWeight: 700, fontSize: 48, margin: '8px 0' }}>
          Design System
        </h1>
        <p style={{ color: 'var(--lr-text-secondary)' }}>
          Run <code>npm run storybook</code> to browse the components.
        </p>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
