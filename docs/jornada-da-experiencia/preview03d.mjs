import handler from "../../.output/server/index.mjs";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://127.0.0.1:4215");
      const file = path.join(".output/public", url.pathname);
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        res.setHeader(
          "content-type",
          {
            ".js": "application/javascript",
            ".css": "text/css",
            ".svg": "image/svg+xml",
            ".woff2": "font/woff2",
          }[path.extname(file)] || "application/octet-stream",
        );
        return fs.createReadStream(file).pipe(res);
      }
      if (url.pathname != "/jornada-da-experiencia") {
        res.writeHead(404);
        return res.end();
      }
      const r = await handler.fetch(
        new Request(url, { headers: req.headers }),
        {},
        { waitUntil() {} },
      );
      res.writeHead(r.status, { "content-type": "text/html; charset=utf-8" });
      res.end(await r.text());
    } catch (e) {
      console.error(e);
      res.writeHead(500);
      res.end();
    }
  })
  .listen(4215, "127.0.0.1");
