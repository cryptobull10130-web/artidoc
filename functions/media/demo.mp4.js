// Cloudflare Pages ignore les requêtes Range, dont Safari (iPhone) a besoin pour lire une vidéo.
export async function onRequest({ request, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  const file = await env.ASSETS.fetch(new Request(request.url));
  if (!file.ok) return file;
  const head = request.method === 'HEAD';
  const headers = new Headers(file.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=86400');
  const data = await file.arrayBuffer(), size = data.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
  const cond = request.headers.get('If-Range');
  if (!m || (!m[1] && !m[2]) || (cond && cond !== file.headers.get('ETag'))) {
    headers.set('Content-Length', String(size));
    return new Response(head ? null : data, { status: 200, headers });
  }
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start > end || start >= size) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}`, 'Accept-Ranges': 'bytes' } });
  }
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(head ? null : data.slice(start, end + 1), { status: 206, headers });
}
