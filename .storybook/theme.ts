import { create } from 'storybook/theming';

/**
 * Laurentum light theme for the Storybook UI (sidebar, toolbar, docs).
 * Colours pulled from the Laurentum design tokens.
 */
export const laurentumTheme = create({
  base: 'light',

  brandTitle: 'Laurentum — Design System',
  brandUrl: 'https://github.com/michellejean4/laurentum-design-system',
  brandTarget: '_self',

  // Brand accent
  colorPrimary: '#ed572b',
  colorSecondary: '#0b3f30',

  // UI surfaces
  appBg: '#f8f9f7',
  appContentBg: '#ffffff',
  appPreviewBg: '#f8f9f7',
  appBorderColor: '#e3e6e0',
  appBorderRadius: 12,

  // Text
  textColor: '#212529',
  textInverseColor: '#ffffff',
  textMutedColor: '#6c757d',

  // Toolbar
  barTextColor: '#6c757d',
  barSelectedColor: '#ed572b',
  barHoverColor: '#c8461f',
  barBg: '#ffffff',

  // Fonts
  fontBase: "'Poppins', system-ui, sans-serif",
  fontCode: "'Poppins', ui-monospace, monospace",

  // Form inputs
  inputBg: '#ffffff',
  inputBorder: '#e3e6e0',
  inputTextColor: '#212529',
  inputBorderRadius: 10,
});
