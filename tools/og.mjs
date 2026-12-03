import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputDir = resolve(root, "app");

const variants = [
    {
        file: "og-test-area-1200x630.jpg",
        width: 1200,
        height: 630,
        pad: 68,
        title: 82,
        lede: 17,
        panel: 424,
        gap: 52
    },
    {
        file: "og-test-area-1024x512.jpg",
        width: 1024,
        height: 512,
        pad: 52,
        title: 64,
        lede: 14,
        panel: 344,
        gap: 34
    }
];

function html({ width, height, pad, title, lede, panel, gap }) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
<style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: ${width}px; height: ${height}px; overflow: hidden; }
    body {
        font-family: "Montserrat", system-ui, sans-serif;
        background: #101a24;
        color: #eaeaea;
    }
    .card {
        position: relative;
        width: 100%;
        height: 100%;
        padding: ${pad}px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background:
            radial-gradient(720px 480px at 88% -10%, rgba(234, 67, 53, 0.30), transparent 64%),
            radial-gradient(620px 480px at -8% 110%, rgba(64, 92, 118, 0.34), transparent 66%),
            #101a24;
        overflow: hidden;
    }
    .card::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image:
            linear-gradient(rgba(234, 234, 234, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(234, 234, 234, 0.05) 1px, transparent 1px);
        background-size: 62px 62px;
        mask-image: linear-gradient(to bottom, transparent, #000 20%, #000 76%, transparent);
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 20%, #000 76%, transparent);
        pointer-events: none;
    }
    .top, .main, .bottom { position: relative; z-index: 1; }
    .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
    }
    .brand {
        display: flex;
        align-items: center;
        gap: 12px;
        white-space: nowrap;
    }
    .brand-word {
        font-family: "Manrope", system-ui, sans-serif;
        font-size: 21px;
        font-weight: 800;
        letter-spacing: -0.04em;
        color: #fff;
    }
    .brand-dot { color: #ea4335; }
    .brand-divider {
        width: 1px;
        height: 22px;
        background: rgba(234, 234, 234, 0.2);
    }
    .kicker {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: rgba(234, 234, 234, 0.48);
    }
    .status {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: rgba(234, 234, 234, 0.6);
    }
    .status i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #7ddba3;
        box-shadow: 0 0 0 4px rgba(125, 219, 163, 0.12);
    }
    .main {
        display: grid;
        grid-template-columns: minmax(0, 1fr) ${panel}px;
        align-items: center;
        gap: ${gap}px;
        flex: 1;
        min-height: 0;
        padding-block: ${Math.round(height * 0.03)}px;
    }
    .eyebrow {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: rgba(234, 234, 234, 0.46);
    }
    .eyebrow::before {
        content: "";
        width: 26px;
        height: 1px;
        background: #ea4335;
    }
    .eyebrow span { color: #ea4335; }
    h1 {
        margin-top: 16px;
        font-family: "Manrope", system-ui, sans-serif;
        font-size: ${title}px;
        font-weight: 800;
        line-height: 0.99;
        letter-spacing: -0.05em;
        color: #fff;
    }
    h1 em {
        font-style: normal;
        color: #ea4335;
    }
    .lede {
        max-width: 32ch;
        margin-top: 18px;
        font-size: ${lede}px;
        line-height: 1.55;
        color: rgba(234, 234, 234, 0.7);
    }
    .panel {
        overflow: hidden;
        background: linear-gradient(180deg, #1a2b3a 0%, #121f2b 100%);
        border: 1px solid rgba(234, 234, 234, 0.2);
        border-radius: 18px;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.45);
        position: relative;
    }
    .panel::before {
        content: "";
        position: absolute;
        inset: 0 0 auto;
        height: 2px;
        background: linear-gradient(90deg, transparent, #ea4335, transparent);
    }
    .panel-top {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 11px 14px;
        border-bottom: 1px solid rgba(234, 234, 234, 0.08);
    }
    .dots { display: inline-flex; gap: 4px; }
    .dots i {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(234, 234, 234, 0.16);
    }
    .dots i:first-child { background: #ea4335; }
    .panel-url {
        flex: 1;
        font-family: "Cascadia Mono", Consolas, monospace;
        font-size: 9px;
        color: rgba(234, 234, 234, 0.48);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .panel-live {
        font-size: 8px;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #7ddba3;
    }
    .panel-body { padding: 15px; }
    .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
    }
    .panel-label {
        font-size: 8px;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: rgba(234, 234, 234, 0.44);
    }
    .panel-id {
        font-family: "Cascadia Mono", Consolas, monospace;
        font-size: 8px;
        color: rgba(234, 234, 234, 0.44);
        border: 1px solid rgba(234, 234, 234, 0.11);
        border-radius: 5px;
        padding: 3px 6px;
    }
    .rows { display: grid; gap: 6px; }
    .row {
        display: grid;
        grid-template-columns: 28px minmax(0, 1fr) auto;
        align-items: center;
        gap: 9px;
        padding: 8px 10px;
        background: rgba(234, 234, 234, 0.04);
        border: 1px solid rgba(234, 234, 234, 0.07);
        border-radius: 9px;
    }
    .row-icon {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 7px;
        background: rgba(234, 67, 53, 0.09);
        border: 1px solid rgba(234, 67, 53, 0.18);
        color: #ff7a6e;
    }
    .row-icon svg { width: 14px; height: 14px; }
    .row-copy { display: flex; flex-direction: column; min-width: 0; }
    .row-name {
        font-family: "Manrope", system-ui, sans-serif;
        font-size: 11.5px;
        font-weight: 700;
        line-height: 1.3;
        color: #fff;
    }
    .row-meta {
        font-size: 8.5px;
        color: rgba(234, 234, 234, 0.44);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .badge {
        padding: 3px 6px;
        border-radius: 999px;
        font-family: "Cascadia Mono", Consolas, monospace;
        font-size: 7.5px;
        white-space: nowrap;
    }
    .ok { background: rgba(125, 219, 163, 0.11); color: #7ddba3; }
    .warn { background: rgba(242, 196, 107, 0.11); color: #f2c46b; }
    .panel-foot {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 14px;
        border-top: 1px solid rgba(234, 234, 234, 0.08);
        font-size: 7.5px;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: rgba(234, 234, 234, 0.4);
    }
    .bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        font-size: 9px;
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: rgba(234, 234, 234, 0.42);
    }
    .bottom .url {
        font-family: "Cascadia Mono", Consolas, monospace;
        letter-spacing: 0;
        text-transform: none;
        color: rgba(234, 234, 234, 0.56);
    }
</style>
</head>
<body>
<div class="card">
    <div class="top">
        <div class="brand">
            <span class="brand-word">GLOBUS<span class="brand-dot">.</span>studio</span>
            <span class="brand-divider"></span>
            <span class="kicker">Customer test area</span>
        </div>
        <span class="status"><i></i>Invite-only workspace</span>
    </div>

    <div class="main">
        <div class="copy">
            <p class="eyebrow"><span>Built for review</span></p>
            <h1>Every build,<br><em>staged</em> before<br>it ships.</h1>
            <p class="lede">Staging mirrors, preview links and QA evidence in one private place.</p>
        </div>

        <div class="panel">
            <div class="panel-top">
                <span class="dots"><i></i><i></i><i></i></span>
                <span class="panel-url">test.globus.studio</span>
                <span class="panel-live">private</span>
            </div>
            <div class="panel-body">
                <div class="panel-head">
                    <span class="panel-label">Project workspace</span>
                    <span class="panel-id">GS-2026-••••</span>
                </div>
                <div class="rows">
                    <div class="row">
                        <span class="row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg></span>
                        <span class="row-copy"><span class="row-name">Preview</span><span class="row-meta">build #248</span></span>
                        <span class="badge ok">passing</span>
                    </div>
                    <div class="row">
                        <span class="row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/></svg></span>
                        <span class="row-copy"><span class="row-name">Staging</span><span class="row-meta">mirror of production</span></span>
                        <span class="badge warn">in review</span>
                    </div>
                    <div class="row">
                        <span class="row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg></span>
                        <span class="row-copy"><span class="row-name">QA report</span><span class="row-meta">96 automated checks</span></span>
                        <span class="badge ok">ready</span>
                    </div>
                </div>
            </div>
            <div class="panel-foot">
                <span>Invite-only</span>
                <span>Links expire</span>
            </div>
        </div>
    </div>

    <div class="bottom">
        <span>Private staging · Previews · QA · Sign-off</span>
        <span class="url">our-clients-are.top</span>
    </div>
</div>
</body>
</html>`;
}

const browser = await chromium.launch();

try {
    await mkdir(outputDir, { recursive: true });

    for (const variant of variants) {
        const page = await browser.newPage({
            viewport: { width: variant.width, height: variant.height },
            deviceScaleFactor: 1
        });

        await page.setContent(html(variant), { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);

        const output = resolve(outputDir, variant.file);
        await page.screenshot({
            path: output,
            type: "jpeg",
            quality: 92
        });

        console.log(`Saved ${output}`);
        await page.close();
    }
} finally {
    await browser.close();
}
