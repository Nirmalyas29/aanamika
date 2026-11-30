// Temporary in-memory stand-in for Redis, for local development and tests only.
export function useMemoryRedis() {
  const db = new Map();
  const hash = (key) => db.get(key) ?? db.set(key, new Map()).get(key);
  const commands = {
    GET: (k) => db.get(k) ?? null,
    SET: (k, v) => (db.set(k, v), 'OK'),
    DEL: (k) => Number(db.delete(k)),
    INCR: (k) => db.set(k, (db.get(k) || 0) + 1).get(k),
    EXPIRE: () => 1,
    HSET: (k, f, v) => (hash(k).set(f, v), 1),
    HGET: (k, f) => db.get(k)?.get(f) ?? null,
    HVALS: (k) => [...(db.get(k)?.values() ?? [])],
    HDEL: (k, f) => Number(db.get(k)?.delete(f) ?? false)
  };
  process.env.UPSTASH_REDIS_REST_URL = 'https://memory.redis';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'memory';
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    if (url !== 'https://memory.redis') return realFetch(url, options);
    const [command, ...args] = JSON.parse(options.body);
    return { ok: true, json: async () => ({ result: commands[command](...args) }) };
  };
  return db;
}
