import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';

export default { themes: ['github-dark'], useStarlightTheme: false, plugins: [pluginLineNumbers()], defaultProps: { showLineNumbers: true }, styleOverrides: { codeFontFamily: '"JetBrains Mono", monospace', codeFontSize: '0.875rem' } };
