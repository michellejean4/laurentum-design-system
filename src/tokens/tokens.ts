/**
 * Laurentum — Design Tokens (TypeScript)
 *
 * Mirrors the CSS custom properties in tokens.css so documentation pages
 * can read token values as data. tokens.css remains the source of truth
 * that components actually render against.
 */

export const colors = {
  green: {
    50: '#edf3f0', 100: '#d4e3dd', 200: '#a9c7bc', 300: '#7daa9a',
    400: '#3f8b72', 500: '#2e7d52', 600: '#1c6b52', 700: '#0f4d3a', 800: '#0b3f30',
  },
  orange: {
    50: '#fdebe5', 100: '#facebe', 200: '#f4a88e', 300: '#ef8260',
    400: '#ed6b40', 500: '#ed572b', 600: '#c8461f', 700: '#9c3517', 800: '#6b2410',
  },
  neutral: {
    0: '#ffffff', 50: '#f8f9f7', 100: '#f0eee8', 200: '#e3e6e0', 300: '#cdd1cb',
    400: '#9aa09a', 500: '#6c757d', 600: '#4f5052', 900: '#212529',
  },
} as const;

export const semantic = {
  surface: { canvas: '#f8f9f7', raised: '#ffffff', sunken: '#f0eee8', brand: '#0b3f30' },
  text: { primary: '#212529', secondary: '#6c757d', disabled: '#9aa09a', onBrand: '#ffffff', link: '#ed572b' },
  border: { default: '#e3e6e0', strong: '#9aa09a', focus: '#ed572b' },
  action: { primary: '#ed572b', primaryHover: '#c8461f', secondary: '#0b3f30', disabled: '#e3e6e0' },
  feedback: { success: '#2e7d52', warning: '#e0a12a', error: '#dc3545', info: '#2c7da3' },
} as const;

export const typography = {
  families: {
    display: "'Fraunces', Georgia, serif",
    ui: "'Poppins', system-ui, sans-serif",
  },
  weights: { regular: 400, medium: 500, semibold: 600, bold: 700 },
  scale: {
    'heading-1': { face: 'Display', size: 60, line: 72, weight: 700, tracking: '+0.75', usage: 'Page titles and hero headlines' },
    'heading-2': { face: 'Display', size: 46, line: 56, weight: 700, usage: 'Section titles' },
    'heading-3': { face: 'Display', size: 34, line: 44, weight: 700, usage: 'Subsection titles and card groups' },
    'subtitle-1': { face: 'Poppins', size: 24, line: 32, weight: 600, usage: 'Lead-in copy and large labels' },
    'subtitle-2': { face: 'Poppins', size: 18, line: 28, weight: 700, tracking: '+1.2', usage: 'Eyebrows and overlines · uppercase' },
    'body-lg': { face: 'Poppins', size: 16, line: 24, weight: 400, usage: 'Default paragraph and reading text' },
    'body-md': { face: 'Poppins', size: 14, line: 20, weight: 400, usage: 'Dense UI, table cells, secondary text' },
    'caption': { face: 'Poppins', size: 12, line: 16, weight: 500, usage: 'Metadata, helper text and timestamps' },
  },
} as const;

export const spacing = {
  1: 4, 2: 8, 3: 12, 4: 16, 6: 24, 8: 32, 12: 48, 16: 64,
} as const;

export const radius = {
  xs: 4, sm: 8, md: 10, lg: 12, xl: 16, pill: 999,
} as const;

export const elevation = {
  'sh-1': '0 1px 2px rgba(11,63,48,0.06)',
  'sh-2': '0 8px 24px rgba(11,63,48,0.10)',
  'sh-3': '0 24px 64px rgba(11,63,48,0.14)',
  'sh-focus': '0 0 0 3px rgba(237,87,43,0.30)',
} as const;
