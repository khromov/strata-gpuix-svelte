import { Mochi, silenceInternalRoutes } from 'mochi-framework';

const PORT = Number(process.env.PORT) || 3333;

await Mochi.serve({
  port: PORT,
  development: process.env.NODE_ENV === 'development',
  htmlShell: './src/shell.html',
  trailingSlash: 'always',
  filters: {
    'consoleLogger:line': silenceInternalRoutes,
  },
  routes: {
    '/': Mochi.page('./src/StrataLanding.svelte'),
    '/health': Mochi.api(() => Response.json({ status: 'ok' })),
  },
});

console.log('Strata site running at http://localhost:' + PORT);
