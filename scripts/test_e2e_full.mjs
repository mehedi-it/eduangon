import http from 'http';

const routes = [
  '/',
  '/setup',
  '/dashboard',
  '/super-admin',
  '/admission',
  '/lottery',
  '/attendance',
  '/hifz',
  '/exam-result',
  '/id-cards',
  '/admit-cards',
  '/class-routine',
  '/seat-plan',
  '/fee-collection',
  '/lillah-fund',
  '/hr-payroll',
  '/residential',
  '/out-pass',
  '/coaching',
  '/library',
  '/guardian-app',
  '/settings',
  '/api/students',
  '/api/attendance',
  '/api/fees'
];

async function checkRoute(port, route) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}${route}`, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        const hasMehediIT = data.includes('mehediit.com') || data.includes('Mehedi IT') || route.startsWith('/api/');
        const hasWhatsApp = data.includes('01788326333') || route.startsWith('/api/');
        resolve({
          route,
          statusCode: res.statusCode,
          ok: res.statusCode >= 200 && res.statusCode < 400,
          hasMehediIT,
          hasWhatsApp,
          contentLength: data.length
        });
      });
    });
    req.on('error', (err) => {
      resolve({ route, statusCode: 500, ok: false, error: err.message });
    });
  });
}

async function run() {
  const port = process.env.PORT || 3000;
  console.log(`Starting automated E2E verification on port ${port}...`);
  let passed = 0;
  let failed = 0;

  for (const r of routes) {
    const res = await checkRoute(port, r);
    if (res.ok) {
      passed++;
      console.log(`[PASS] ${res.route.padEnd(20)} HTTP ${res.statusCode} (${res.contentLength} bytes)`);
    } else {
      failed++;
      console.error(`[FAIL] ${res.route.padEnd(20)} HTTP ${res.statusCode} error: ${res.error || 'bad status'}`);
    }
  }

  console.log(`\n========================================`);
  console.log(`E2E Summary: ${passed} Passed, ${failed} Failed out of ${routes.length} routes`);
  console.log(`========================================`);
  if (failed > 0) process.exit(1);
}

run();
