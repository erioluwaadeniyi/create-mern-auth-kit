import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDB();
  const server = app.listen(env.port, () => {
    console.log(`API ready on http://localhost:${env.port}/api/v1`);
  });
  server.on('error', (error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  });
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exit(1);
}
