import { getStore } from '@netlify/blobs';

const ttlMs = 120_000;
const headers = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' };
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers });

export default async function presence(request) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return json({ error: 'origin' }, 403);
  let token;
  try {
    ({ token } = await request.json());
  } catch {
    return json({ error: 'invalid' }, 400);
  }
  if (typeof token !== 'string' || !/^[a-f0-9-]{36}$/.test(token)) return json({ error: 'invalid' }, 400);
  const store = getStore('questionnaire-presence', { consistency: 'strong' });
  const now = Date.now();
  // Conditional writes prevent simultaneous visits from losing each other's presence.
  for (let attempt = 0; attempt < 4; attempt++) {
    const snapshot = await store.getWithMetadata('active', { type: 'json' });
    const sessions = Object.fromEntries(Object.entries(snapshot?.data ?? {}).filter(([, seen]) => typeof seen === 'number' && now - seen < ttlMs));
    sessions[token] = now;
    const result = await store.setJSON('active', sessions, snapshot?.etag ? { onlyIfMatch: snapshot.etag } : { onlyIfNew: true });
    if (result.modified) return json({ active: Object.keys(sessions).length, windowSeconds: 120 });
  }
  return json({ error: 'retry' }, 503);
}
