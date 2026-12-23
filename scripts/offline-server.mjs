import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const preferredPort = Number(process.env.PORT || 3000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ogx': 'audio/ogg',
  '.ogg': 'audio/ogg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function openBrowser(url) {
  if (process.platform === 'win32') {
    exec(`start "" "${url}"`);
  } else if (process.platform === 'darwin') {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}

if (!fs.existsSync(distDir)) {
  console.error(`Missing dist directory at: ${distDir}`);
  process.exit(1);
}

const server = http.createServer((req, res) => {
  let reqPath = '/';
  try {
    const parsed = new URL(req.url || '/', 'http://127.0.0.1');
    reqPath = decodeURIComponent(parsed.pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  const relativePath = reqPath.replace(/^\/+/, '');
  let targetPath = path.resolve(distDir, relativePath || 'index.html');
  if (targetPath !== distDir && !targetPath.startsWith(distDir + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
    targetPath = path.join(targetPath, 'index.html');
  }

  if (!fs.existsSync(targetPath)) {
    if (!path.extname(targetPath)) {
      targetPath = path.join(distDir, 'index.html');
    } else {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
  }

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.setHeader('Content-Type', contentType);
  if (path.basename(targetPath) === 'sw.js') {
    res.setHeader('Cache-Control', 'no-cache');
  }

  fs.createReadStream(targetPath).pipe(res);
});

function startServer(port) {
  server.once('error', (err) => {
    if (err && err.code === 'EADDRINUSE' && port !== 0) {
      startServer(0);
      return;
    }
    console.error(err);
    process.exit(1);
  });

  server.listen(port, '127.0.0.1', () => {
    const address = server.address();
    const activePort = typeof address === 'object' && address ? address.port : port;
    const url = `http://127.0.0.1:${activePort}/`;
    console.log(`ATLYSS Save Editor (Offline) running at ${url}`);
    console.log('Press Ctrl+C to stop.');
    openBrowser(url);
  });
}

startServer(preferredPort);
