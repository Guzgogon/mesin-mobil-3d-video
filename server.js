const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = process.env.PORT || 8080;
const MAX_VIDEO = 120 * 1024 * 1024;

// video disimpan di memori; hilang kalau server restart
const videos = new Map();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function send(res, code, headers, body) {
  res.writeHead(code, headers);
  res.end(body);
}

function sendJson(res, code, obj) {
  send(res, code, { 'content-type': 'application/json; charset=utf-8' }, JSON.stringify(obj));
}

function serveVideo(req, res, url, id) {
  const v = videos.get(id);
  if (!v) {
    send(res, 404, { 'content-type': 'text/html; charset=utf-8' },
      '<meta charset="utf-8"><p>Video sudah tidak ada (server sempat restart). Silakan rekam ulang.</p>');
    return;
  }
  const dl = url.searchParams.has('dl');
  const name = `mesin-mobil.${v.ext}`;
  const total = v.data.length;
  const base = {
    'content-type': v.type,
    'accept-ranges': 'bytes',
    'cache-control': 'no-store',
    'content-disposition': `${dl ? 'attachment' : 'inline'}; filename="${name}"`,
  };

  const range = req.headers.range;
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (m) {
      let start = m[1] === '' ? null : parseInt(m[1], 10);
      let end = m[2] === '' ? null : parseInt(m[2], 10);
      if (start === null && end !== null) {
        start = Math.max(0, total - end);
        end = total - 1;
      } else if (start !== null && end === null) {
        end = total - 1;
      }
      if (start === null) start = 0;
      if (end === null || end >= total) end = total - 1;
      if (start > end || start >= total) {
        res.writeHead(416, { 'content-range': `bytes */${total}` });
        res.end();
        return;
      }
      const chunk = v.data.subarray(start, end + 1);
      res.writeHead(206, {
        ...base,
        'content-range': `bytes ${start}-${end}/${total}`,
        'content-length': chunk.length,
      });
      res.end(req.method === 'HEAD' ? undefined : chunk);
      return;
    }
  }

  res.writeHead(200, { ...base, 'content-length': total });
  res.end(req.method === 'HEAD' ? undefined : v.data);
}

function serveStatic(req, res, url) {
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  const file = path.join(ROOT, path.normalize(p).replace(/^(\.\.[/\\])+/, ''));
  if (!file.startsWith(ROOT)) {
    send(res, 403, { 'content-type': 'text/plain; charset=utf-8' }, 'forbidden');
    return;
  }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) {
      send(res, 404, { 'content-type': 'text/plain; charset=utf-8' }, 'not found');
      return;
    }
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'content-type': type,
      'content-length': stat.size,
      'cache-control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;

  if (p === '/healthz') {
    sendJson(res, 200, { ok: true, videos: videos.size });
    return;
  }

  if (req.method === 'POST' && p === '/api/video') {
    const chunks = [];
    let size = 0;
    let big = false;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_VIDEO) {
        big = true;
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('error', () => {});
    req.on('end', () => {
      if (big) {
        sendJson(res, 413, { error: 'Video terlalu besar (maks 120 MB).' });
        return;
      }
      const data = Buffer.concat(chunks);
      if (!data.length) {
        sendJson(res, 400, { error: 'Data video kosong.' });
        return;
      }
      const type = (req.headers['content-type'] || 'video/mp4').split(';')[0].trim();
      const ext = type.includes('webm') ? 'webm' : 'mp4';
      const id = crypto.randomBytes(9).toString('base64url');
      videos.set(id, { data, type, ext });
      sendJson(res, 200, {
        url: `/v/${id}/mesin-mobil.${ext}`,
        dl: `/v/${id}/mesin-mobil.${ext}?dl=1`,
        bytes: data.length,
      });
    });
    return;
  }

  if (p.startsWith('/v/')) {
    const m = /^\/v\/([A-Za-z0-9_-]+)\//.exec(p);
    if (!m) {
      send(res, 404, { 'content-type': 'text/plain; charset=utf-8' }, 'not found');
      return;
    }
    serveVideo(req, res, url, m[1]);
    return;
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    serveStatic(req, res, url);
    return;
  }

  send(res, 405, { 'content-type': 'text/plain; charset=utf-8' }, 'method not allowed');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`server jalan di 0.0.0.0:${PORT}`);
});
