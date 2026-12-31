import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDB();
  app.listen(env.port, (error) => {
    if (error) throw error;
    console.log(`API ready on http://localhost:${env.port}/api/v1`);
  });
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exit(1);
}
