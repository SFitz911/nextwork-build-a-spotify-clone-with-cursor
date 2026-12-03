// Headless walk-through of the queue UI, including persistence across a reload.
import { chromium } from "/workspace/nextwork-portfolio/tools-node/node_modules/playwright-core/index.mjs";
const url = process.argv[2], shot = process.argv[3]; let pass = 0; const ok = (c, m) => { if (!c) throw new Error("FAIL " + m); pass++; console.log("ok", m); };
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--autoplay-policy=no-user-gesture-required"] });
const p = await b.newPage({ viewport: { width: 1100, height: 650 } }); await p.goto(url); await p.waitForFunction(() => window.__ready);
const titles = () => p.$$eval("#queue li span", els => els.map(e => e.textContent));
for (const id of [1, 3, 4]) await p.click(`.track[data-id="${id}"] .add`);
ok(JSON.stringify(await titles()) === JSON.stringify(["Harbor Lights", "Night Bus", "Copper Sky"]), "add three");
await p.click(`.track[data-id="5"] .playnext`);
ok((await titles())[1] === "Slow Tide", "play next goes right after the current track");
await p.click('#queue li[data-i="3"] .up'); ok((await titles())[2] === "Copper Sky", "move up");
await p.click('#queue li[data-i="1"] .rm'); ok(!(await titles()).includes("Slow Tide"), "remove");
await p.click("#next"); ok((await p.textContent("#now")).includes("Copper Sky"), "next track");
ok((await p.$eval("#audio", a => a.src)).endsWith("audio/t4.mp3"), "audio source follows the queue");
await p.reload(); await p.waitForFunction(() => window.__ready);
ok(JSON.stringify(await titles()) === JSON.stringify(["Harbor Lights", "Copper Sky", "Night Bus"]) && (await p.textContent("#now")).includes("Copper Sky"), "queue and position survive reload");
await p.screenshot({ path: shot }); await p.click("#clear"); ok((await titles()).length === 0, "clear");
await b.close(); console.log(`UI ${pass}/8`); if (pass === 8) console.log("UI OK");
