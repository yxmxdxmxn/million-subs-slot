const KEY = 'plays:million-subs-slot';

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequestGet({ env }) {
  if (!env || !env.PLAYS) {
    return jsonResponse({ count: null, error: 'KV_NOT_BOUND' }, 503);
  }
  const raw = await env.PLAYS.get(KEY);
  const count = raw ? parseInt(raw, 10) || 0 : 0;
  return jsonResponse({ count });
}

export async function onRequestPost({ env }) {
  if (!env || !env.PLAYS) {
    return jsonResponse({ count: null, error: 'KV_NOT_BOUND' }, 503);
  }
  const raw = await env.PLAYS.get(KEY);
  const next = (raw ? parseInt(raw, 10) || 0 : 0) + 1;
  await env.PLAYS.put(KEY, String(next));
  return jsonResponse({ count: next });
}
