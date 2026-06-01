import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, semantic, typography, spacing, radius, elevation } from '../tokens/tokens';

const meta: Meta = {
  title: 'Foundations',
  parameters: {
    layout: 'fullscreen',
    options: { showPanel: false },
  },
};
export default meta;
type Story = StoryObj;

const wrap: React.CSSProperties = {
  padding: 40,
  fontFamily: "'Poppins', system-ui, sans-serif",
  color: '#212529',
  background: '#f8f9f7',
  minHeight: '100vh',
};
const h2: React.CSSProperties = {
  fontFamily: "'Fraunces', Georgia, serif",
  color: '#0b3f30', fontWeight: 700, fontSize: 34, margin: '0 0 8px',
};
const eyebrow: React.CSSProperties = {
  fontSize: 12, fontWeight: 700, letterSpacing: '0.12em',
  textTransform: 'uppercase', color: '#ed572b', margin: '0 0 4px',
};
const sub: React.CSSProperties = { color: '#6c757d', marginTop: 0, marginBottom: 28, maxWidth: 620 };

function Swatch({ name, value, dark }: { name: string; value: string; dark?: boolean }) {
  return (
    <div style={{ width: 132 }}>
      <div style={{ height: 60, borderRadius: 10, background: value, border: '1px solid rgba(0,0,0,0.08)' }} />
      <div style={{ marginTop: 8, fontSize: 12, color: '#212529', fontWeight: 600 }}>{name}</div>
      <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#6c757d' }}>{value}</div>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>{children}</div>;
}

export const Colour: Story = {
  render: () => (
    <div style={wrap}>
      <p style={eyebrow}>02 · Foundations</p>
      <h2 style={h2}>Colour</h2>
      <p style={sub}>A warm, human palette: deep forest green for trust and brand moments, burnt orange for action, and a soft neutral ramp for surfaces and text.</p>

      <p style={eyebrow}>Green · brand</p>
      <Row>{Object.entries(colors.green).map(([k, v]) => <Swatch key={k} name={`green/${k}`} value={v} />)}</Row>

      <p style={eyebrow}>Orange · action</p>
      <Row>{Object.entries(colors.orange).map(([k, v]) => <Swatch key={k} name={`orange/${k}`} value={v} />)}</Row>

      <p style={eyebrow}>Neutral</p>
      <Row>{Object.entries(colors.neutral).map(([k, v]) => <Swatch key={k} name={`neutral/${k}`} value={v} />)}</Row>

      <p style={eyebrow}>Semantic · action &amp; feedback</p>
      <Row>
        {Object.entries(semantic.action).map(([k, v]) => <Swatch key={k} name={`action/${k}`} value={v} />)}
        {Object.entries(semantic.feedback).map(([k, v]) => <Swatch key={k} name={`feedback/${k}`} value={v} />)}
      </Row>
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div style={wrap}>
      <p style={eyebrow}>05 · Foundations</p>
      <h2 style={h2}>Typography</h2>
      <p style={sub}>A display serif (Fraunces) for headings and hero moments, paired with Poppins for all UI, labels, and body copy.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {Object.entries(typography.scale).map(([key, t]) => {
          const isDisplay = t.face === 'Display';
          return (
            <div key={key} style={{ display: 'flex', gap: 24, alignItems: 'baseline', borderTop: '1px solid #e3e6e0', padding: '18px 0' }}>
              <div style={{ width: 200, flexShrink: 0 }}>
                <div style={{ color: '#212529', fontSize: 13, fontWeight: 600 }}>type/{key}</div>
                <div style={{ color: '#6c757d', fontSize: 11 }}>{t.face} · {t.size}/{t.line} · {t.weight}{'tracking' in t ? ` · ${t.tracking}` : ''}</div>
              </div>
              <div
                style={{
                  color: isDisplay ? '#0b3f30' : '#212529',
                  fontFamily: isDisplay ? "'Fraunces', Georgia, serif" : "'Poppins', sans-serif",
                  fontSize: Math.min(t.size, 48),
                  lineHeight: 1.2,
                  fontWeight: t.weight,
                  letterSpacing: key === 'subtitle-2' ? '0.06em' : undefined,
                  textTransform: key === 'subtitle-2' ? 'uppercase' : undefined,
                }}
              >
                {key === 'caption' ? 'Helper text and metadata' : 'Grow through community'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  ),
};

export const Spacing: Story = {
  render: () => (
    <div style={wrap}>
      <p style={eyebrow}>04 · Foundations</p>
      <h2 style={h2}>Spacing</h2>
      <p style={sub}>A 4-pt base scale keeps rhythm consistent across every layout.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {Object.entries(spacing).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 120, color: '#6c757d', fontSize: 13 }}>space/{k} · {v}px</div>
            <div style={{ height: 16, width: v, background: '#ed572b', borderRadius: 4 }} />
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={wrap}>
      <p style={eyebrow}>04 · Foundations</p>
      <h2 style={h2}>Radius</h2>
      <p style={sub}>Corner rounding from crisp tags to fully-round pills. Buttons and inputs use <code>lg</code>.</p>
      <Row>
        {Object.entries(radius).map(([k, v]) => (
          <div key={k} style={{ textAlign: 'center' }}>
            <div style={{ width: 96, height: 68, background: '#ffffff', border: '1.5px solid #cdd1cb', borderRadius: v === 999 ? 999 : v }} />
            <div style={{ marginTop: 8, color: '#212529', fontSize: 12, fontWeight: 600 }}>radius/{k}</div>
            <div style={{ color: '#6c757d', fontSize: 11 }}>{v === 999 ? '999px' : `${v}px`}</div>
          </div>
        ))}
      </Row>
    </div>
  ),
};

export const Elevation: Story = {
  render: () => (
    <div style={wrap}>
      <p style={eyebrow}>04 · Foundations</p>
      <h2 style={h2}>Elevation</h2>
      <p style={sub}>Soft, green-tinted shadows lift surfaces off the canvas. The focus ring is its own elevation token.</p>
      <Row>
        {Object.entries(elevation).map(([k, v]) => (
          <div key={k} style={{ textAlign: 'center' }}>
            <div style={{ width: 150, height: 92, background: '#ffffff', borderRadius: 12, boxShadow: v, border: '1px solid #f0eee8', display: 'grid', placeItems: 'center', color: '#6c757d', fontSize: 12 }}>
              {k}
            </div>
          </div>
        ))}
      </Row>
    </div>
  ),
};
