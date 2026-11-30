// npm run dev: build once and serve on http://localhost:3000 (restart after edits).
import { useMemoryRedis } from './memory-redis.mjs';
import { startServer } from './server.mjs';

await import('./build.mjs');
if (!process.env.UPSTASH_REDIS_REST_URL) {
  useMemoryRedis();
  console.log('No Redis set: using temporary memory storage (lost when you stop).');
}
process.env.ADMIN_ID ||= 'admin';
process.env.ADMIN_PASSWORD ||= 'local-admin-password';
process.env.ADMIN_SECRET ||= 'local-dev-secret-local-dev-secret-0000';
await startServer(3000);
console.log('Store: http://localhost:3000   Admin: http://localhost:3000/admin');
