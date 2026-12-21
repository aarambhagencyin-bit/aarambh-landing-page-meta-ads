// Local static preview with the same /api/lead route used on Vercel.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const leadHandler = require('./api/lead');
const pageViewHandler = require('./api/meta-pageview');

const ROOT = __dirname;
const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

const server = http.createServer(async (req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { return sendJson(res, 400, { error: 'Invalid URL' }); }

  if (pathname === '/api/lead' || pathname === '/api/meta-pageview') {
    let body = '';
    try {
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 65536) return sendJson(res, 413, { error: 'Request too large' });
      }
      req.body = body;
      res.status = (code) => { res.statusCode = code; return res; };
      res.json = (value) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(value));
        return res;
      };
      return await (pathname === '/api/lead' ? leadHandler : pageViewHandler)(req, res);
    } catch {
      if (!res.writableEnded) sendJson(res, 500, { error: 'Local server error' });
      return;
    }
  }

  const parts = pathname.split('/');
  if (parts.some((part) => part.startsWith('.')) ||
      ['api', 'node_modules', 'tests'].some((part) => parts.includes(part))) {
    return sendJson(res, 404, { error: 'Not found' });
  }
  const file = path.resolve(ROOT, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (!file.startsWith(ROOT + path.sep)) return sendJson(res, 404, { error: 'Not found' });
  const extension = path.extname(file).toLowerCase();
  const type = MIME[extension];
  if (!type || req.method !== 'GET') return sendJson(res, 404, { error: 'Not found' });

  try {
    const stat = await fs.promises.stat(file);
    if (!stat.isFile()) return sendJson(res, 404, { error: 'Not found' });
    const contentType = ['.html', '.css', '.js', '.json', '.svg'].includes(extension)
      ? `${type}; charset=utf-8` : type;
    res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': stat.size });
    fs.createReadStream(file).pipe(res);
  } catch {
    sendJson(res, 404, { error: 'Not found' });
  }
});

const port = Number(process.env.PORT || 3000);
server.listen(port, '127.0.0.1', () => {
  console.log(`Local preview: http://127.0.0.1:${server.address().port}`);
});

module.exports = server;
