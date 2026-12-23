import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { ensureSuperAdmin } from './config/bootstrap.js';
import { getSettings } from './controllers/settingController.js';

async function start() {
  await connectDB();
  await ensureSuperAdmin();
  await getSettings();
  app.listen(env.port, () => {
    const clientUrl = env.clientUrls[0] || 'http://localhost:5173';
    console.log('Server started successfully. MongoDB connected and Ecoplate is ready.');
    console.log(`Ecoplate API listening at ${env.publicUrl}`);
    console.log(`API health check: ${env.publicUrl}/api/health`);
    console.log(`Staff sign-in page: ${clientUrl.replace(/\/+$/, '')}/${env.adminLoginPath}`);
  });
}

start().catch((err) => {
  console.error('Could not start the server:', err.message);
  process.exit(1);
});
