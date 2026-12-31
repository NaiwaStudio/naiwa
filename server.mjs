import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express from 'express';
import compression from 'compression';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');

// Express 的 express.static 负责静态文件服务的全部细节：MIME、HEAD、ETag、
// 条件请求、Range（音频拖动进度必须的 206 响应）以及目录穿越防护。
export const app = express();
app.disable('x-powered-by');
// compression：对 HTML / JS / JSON 等做 gzip / br 协商压缩，移动网络下本地预览也更接近线上。
app.use(compression());
app.use(express.static(root, {
  setHeaders(res) {
    res.setHeader('Cache-Control', 'no-cache');
  }
}));
app.use((req, res) => {
  res.status(404).type('text/plain').send('Not found');
});

export function startServer(port = 4173, host = '127.0.0.1') {
  return new Promise((resolve, reject) => {
    const server = app.listen(port, host, () => resolve(server));
    server.once('error', reject);
  });
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const port = Number(process.env.PORT) || 4173;
  startServer(port).then(() => console.log(`Local: http://127.0.0.1:${port}`));
}
