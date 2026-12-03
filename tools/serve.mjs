import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("../app", import.meta.url)));

const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".txt": "text/plain; charset=utf-8"
};

function resolvePath(requestUrl) {
    const pathname = decodeURIComponent(new URL(requestUrl, "http://localhost").pathname);
    const relative = pathname.replace(/^\/+/, "");
    let target = resolve(ROOT, relative);

    if (pathname.endsWith("/")) target = join(target, "index.html");

    if (target !== ROOT && !target.startsWith(ROOT + sep)) return null;
    return target;
}

export function startServer({ port = 4173, host = "127.0.0.1" } = {}) {
    const server = createServer(async (req, res) => {
        if (req.method !== "GET" && req.method !== "HEAD") {
            res.writeHead(405, { Allow: "GET, HEAD" });
            res.end("Method Not Allowed");
            return;
        }

        let file = resolvePath(req.url || "/");
        if (!file) {
            res.writeHead(403);
            res.end("Forbidden");
            return;
        }

        try {
            let info = await stat(file);
            if (info.isDirectory()) {
                file = join(file, "index.html");
                info = await stat(file);
            }

            res.writeHead(200, {
                "Content-Type": TYPES[extname(file).toLowerCase()] || "application/octet-stream",
                "Content-Length": info.size,
                "Cache-Control": "no-store"
            });

            if (req.method === "HEAD") {
                res.end();
                return;
            }

            createReadStream(file).pipe(res);
        } catch {
            res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
            res.end("<!doctype html><title>404</title><h1>404 — Not Found</h1>");
        }
    });

    return new Promise((resolvePromise, reject) => {
        server.once("error", reject);
        server.listen(port, host, () => {
            resolvePromise({
                server,
                url: `http://${host}:${port}`,
                close: () => new Promise((done) => server.close(done))
            });
        });
    });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const port = Number(process.env.PORT || 4173);
    startServer({ port }).then(({ url }) => {
        console.log(`Static preview: ${url}`);
    });
}
