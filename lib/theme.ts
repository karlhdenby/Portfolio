import { createTheme, type MantineColorsTuple } from '@mantine/core';

const evergreen: MantineColorsTuple = [
  '#e9f7f1',
  '#d6ece2',
  '#a9d8c3',
  '#79c3a2',
  '#52b186',
  '#3aa674',
  '#2c9f6a',
  '#1e8b59',
  '#127c4d',
  '#006b3f',
];

export const theme = createTheme({
  primaryColor: 'evergreen',
  primaryShade: { light: 8, dark: 7 },
  colors: { evergreen },
  fontFamily: 'var(--font-body), system-ui, sans-serif',
  headings: {
    fontFamily: 'var(--font-heading), Georgia, serif',
    fontWeight: '500',
  },
  defaultRadius: 'md',
  components: {
    Button: { defaultProps: { radius: 'xl' } },
    Badge: { defaultProps: { radius: 'sm', variant: 'light', tt: 'none' } },
  },
});
