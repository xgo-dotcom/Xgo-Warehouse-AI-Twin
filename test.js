"use strict";
/* Xgo Warehouse AI Twin v1000.0 — test suite (node test.js)
   Simulated/demo project: checks files, honest limits, features,
   accessibility hooks, and that no fake claims creep in. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
let passed = 0, failed = 0;
const failures = [];
function check(name, cond) {
  if (cond) { passed++; }
  else { failed++; failures.push(name); console.log("FAIL: " + name); }
}
function read(name) {
  const p = path.join(dir, name);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}
function has(hay, needle) { return hay.indexOf(needle) !== -1; }
function count(hay, needle) { return hay.split(needle).length - 1; }

/* ---- 1. Exactly the 9 expected files, all present and non-empty ---- */
const expectedFiles = [
  "index.html", "README.md", "LICENSE", "CODEOWNERS",
  "CONTRIBUTING.md", "BRANCH-PROTECTION.md", "CODE_OF_CONDUCT.md", "test.js", "icon.webp"
];
const actualFiles = fs.readdirSync(dir).filter(f => fs.statSync(path.join(dir, f)).isFile()).sort();
check("exactly 9 files in project", actualFiles.length === 9);
check("file list matches expected 9", JSON.stringify(actualFiles) === JSON.stringify(expectedFiles.slice().sort()));
expectedFiles.forEach(f => {
  check("exists: " + f, fs.existsSync(path.join(dir, f)));
  check("non-empty: " + f, fs.statSync(path.join(dir, f)).size > 50);
});

const html = read("index.html");
const readme = read("README.md");
const license = read("LICENSE");
const codeowners = read("CODEOWNERS");
const contributing = read("CONTRIBUTING.md");
const branch = read("BRANCH-PROTECTION.md");
const conduct = read("CODE_OF_CONDUCT.md");

/* ---- 2. Identity + version ---- */
["Xgo Warehouse AI Twin", "v1000.0", "1000.0"].forEach(s => {
  check("index.html mentions " + s, has(html, s));
  check("README mentions " + s, has(readme, s));
});
check("title tag present", has(html, "<title>Xgo Warehouse AI Twin v1000.0"));
check("footer credits Joel Garland / Xgo", has(html, "Joel Garland / Xgo"));
check("footer All Rights Reserved", has(html, "All Rights Reserved"));
check("local preview before live stated", has(html, "Local preview before live") && has(readme, "Local preview before live"));

/* ---- 3. Honest limits / no fake claims ---- */
[
  "SIMULATED / DEMO DATA",
  "not connected",
  "real warehouse",
  "real forklifts",
  "No live tracking",
  "No AI prediction claim",
  "Not for operations or safety",
  "invented",
  "Simulated/demo data only"
].forEach(s => check("honest limit in index.html: " + s, has(html, s)));
[
  "Simulated / demo data only",
  "Not connected",
  "No live tracking or control",
  "No AI prediction claim",
  "Not for operations or safety"
].forEach(s => check("honest limit in README: " + s, has(readme, s)));

const forbiddenClaims = [
  "real-time tracking of your",
  "live GPS tracking",
  "guaranteed savings",
  "100% accurate",
  "military-grade",
  "connects to your warehouse",
  "controls your forklifts",
  "AI-powered forecasting",
  "predicts stock-outs",
  "industry-leading",
  "best warehouse software"
];
forbiddenClaims.forEach(s => {
  check("no fake claim in index.html: " + s, !has(html.toLowerCase(), s.toLowerCase()));
  check("no fake claim in README: " + s, !has(readme.toLowerCase(), s.toLowerCase()));
});
check("no external http assets in index.html (except Stripe/PayPal subscription)", !/src="https?:|href="https?:/.test(html.split('https://buy.stripe.com/').join('')));
check("no fetch/XHR network calls", !has(html, "fetch(") && !has(html, "XMLHttpRequest"));
check("export stays local wording", has(html, "Nothing is uploaded"));

/* ---- 4. Layout: left scrolling icon rail, phone-first, dark terminal ---- */
[
  'class="rail"',
  "overflow-y:auto",
  "position:fixed",
  "--rail:64px",
  "margin-left:var(--rail)",
  'name="viewport"',
  "width=device-width",
  "prefers-reduced-motion",
  ":focus-visible",
  "ui-monospace",
  "--bg:#070b0f"
].forEach(s => check("layout hook: " + s, has(html, s)));
["overview", "zones", "heatmap", "forklifts", "inventory", "alerts", "export", "limits"].forEach(id => {
  check("rail targets section: " + id, has(html, 'data-target="' + id + '"'));
  check("section exists: " + id, has(html, 'id="' + id + '"'));
});
check("at least 8 rail buttons", count(html, "rail-btn") >= 8);

/* ---- 5. Feature sections + controls ---- */
[
  "Warehouse zones",
  "Stock heatmap",
  "Forklift routes",
  "Inventory",
  "Alerts (demo thresholds)",
  "Export JSON",
  "Honest limits",
  "Run one tick",
  "Pause simulation",
  "Reset demo data",
  "Download demo JSON",
  "Copy JSON to clipboard",
  "Preview JSON"
].forEach(s => check("feature label: " + s, has(html, s)));

const ids = [
  "statUnits", "statCapacity", "statForklifts", "statAlerts",
  "zoneGrid", "zoneSearch", "zoneSort", "zoneDetail",
  "heatmapGrid", "heatmapModeBtn", "shuffleHeatBtn",
  "alertList", "forkliftTable", "skuTable", "skuSearch", "skuZone", "skuStock", "skuSummary",
  "exportBtn", "exportBtnTop", "copyBtn", "previewBtn", "jsonPreview", "exportStatus",
  "tickBtn", "pauseBtn", "resetBtn", "railPause", "clockBadge",
  "route1", "route2", "route3", "fork1", "fork2", "fork3"
];
ids.forEach(id => check("element id present: " + id, has(html, 'id="' + id + '"')));

/* ---- 6. Demo data shape ---- */
["Zone A", "Zone B", "Zone C", "Zone D", "Zone E", "Zone F"].forEach(z =>
  check("demo zone present: " + z, has(html, z)));
check("6 zones defined", count(html, 'name:"Zone ') === 6);
check("3 forklifts defined", count(html, 'route:"') === 3);
["F1", "F2", "F3"].forEach(f => check("forklift present: " + f, has(html, 'id:"' + f + '"')));
check("10 demo SKUs defined", count(html, 'sku:"XGO-') === 10);
check("48 heatmap bays seeded", has(html, "i<48"));
check("heatmap colour bands", ["#7f1d1d", "#713f12", "#14532d", "#123524"].every(c => has(html, c)));
check("SVG route map present", has(html, "<svg") && has(html, 'viewBox="0 0 640 360"'));
check("alert filters present", ["all", "critical", "warning", "info"].every(f => has(html, 'data-alert-filter="' + f + '"')));

/* ---- 7. JS functions + behaviour hooks ---- */
[
  "function initialState", "function seedBays", "function totals",
  "function deriveAlerts", "function heatColor", "function demoClock",
  "function renderStats", "function renderZones", "function renderHeatmap",
  "function renderAlerts", "function renderForklifts", "function renderSkus",
  "function renderAll", "function tick", "function setPaused",
  "function exportPayload", "function downloadJSON", "function setupAnimation",
  "function init", "requestAnimationFrame", "getPointAtLength",
  "createObjectURL", "navigator.clipboard", "addEventListener",
  "DOMContentLoaded", '"use strict"'
].forEach(s => check("JS hook: " + s, has(html, s)));
check("export filename includes version", has(html, "xgo-warehouse-ai-twin-demo-v"));
check("export payload carries demo notice", has(html, "notice:DEMO_NOTICE"));
check("auto-tick interval present", has(html, "setInterval"));
check("values clamped in tick", count(html, "clamp(") >= 4);

/* ---- 8. Inline script parses as valid JS ---- */
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
check("inline script found", !!scriptMatch);
let scriptParses = false;
try { new vm.Script(scriptMatch ? scriptMatch[1] : ""); scriptParses = true; } catch (e) { scriptParses = false; }
check("inline script syntax valid (vm.Script)", scriptParses);
check("test.js itself parses", (() => { try { new vm.Script(read("test.js")); return true; } catch (e) { return false; } })());

/* ---- 9. Accessibility ---- */
check("html lang set", has(html, '<html lang="en">'));
check("nav aria-label", has(html, 'aria-label="Warehouse twin sections"'));
check("aria-live regions present", count(html, "aria-live") >= 3);
check("aria-pressed toggles present", count(html, "aria-pressed") >= 4);
check("svg role img + label", has(html, 'role="img"') && has(html, "simulated forklift routes"));
check("search inputs labelled", has(html, 'aria-label="Search zones"') && has(html, 'aria-label="Search inventory"'));

/* ---- 10. Governance files ---- */
check("LICENSE All Rights Reserved", has(license, "All Rights Reserved"));
check("LICENSE Joel Garland / Xgo", has(license, "Joel Garland / Xgo"));
check("LICENSE no licence granted", has(license, "No licence"));
check("LICENSE demo note", has(license, "simulated demo"));
check("CODEOWNERS has owner rule", has(codeowners, "*") && has(codeowners, "@"));
check("CODEOWNERS covers index.html", has(codeowners, "/index.html"));
check("CONTRIBUTING ask-first", has(contributing, "without asking first"));
check("CONTRIBUTING PR-only", has(contributing, "Pull request only"));
check("CONTRIBUTING moelzy merges", has(contributing, "moelzy merges himself"));
check("CONTRIBUTING one approval from moelzy", has(contributing, "one approval from moelzy"));
check("CONTRIBUTING honest limits section", has(contributing, "Honest limits are non-negotiable"));
check("CONTRIBUTING run tests instruction", has(contributing, "node test.js"));
check("BRANCH-PROTECTION PR required", has(branch, "Require a pull request"));
check("BRANCH-PROTECTION moelzy approval", has(branch, "approval must be from"));
check("BRANCH-PROTECTION no force pushes", has(branch, "Block force pushes"));
check("BRANCH-PROTECTION status checks", has(branch, "node test.js"));
check("CODE_OF_CONDUCT respectful standard", has(conduct, "Be kind, be honest"));
check("CODE_OF_CONDUCT enforcement by moelzy", has(conduct, "moelzy"));
check("README lists all 9 files", expectedFiles.every(f => has(readme, f)));
check("README test instructions", has(readme, "node test.js") && has(readme, "node --check test.js"));


/* ---- 11. Xgo 3D spec v1000.0 ---- */
check("3D rail perspective", has(html, ".rail{perspective:700px}"));
check("3D rail preserve-3d + gradient face", has(html, "transform-style:preserve-3d") && has(html, "linear-gradient(145deg,#164e63"));
check("3D rail layered shadows + glow", has(html, "0 6px 0 rgba(0,0,0,.65)") && has(html, "inset 0 1px 0"));
check("3D rail staggered pop-in", has(html, "@keyframes xgoPop") && has(html, "animation-delay:") && has(html, "cubic-bezier(.2,1.6,.4,1)"));
check("3D rail icon translateZ", has(html, ".rail-btn .ico{transform:translateZ(16px)"));
check("3D rail hover/focus lift+tilt fine pointers", has(html, "@media(hover:hover) and (pointer:fine)") && has(html, ".rail-btn:hover") && has(html, "rotateX(-9deg) rotateY(11deg)"));
check("3D rail selected stays raised", has(html, ".rail-btn.active{transform:translateY(-3px) translateZ(12px)"));
check("3D rail press compress", has(html, ".rail-btn:active{transform:translateY(3px)") && has(html, "scale(.95)"));
check("3D rail tap target >=48px", has(html, "min-width:48px;min-height:52px"));
check("hero canvas + figure present", has(html, 'class="hero3d"') && has(html, 'id="heroCanvas"'));
check("hero labelled stylised simulation, no live tracking", has(html, "Stylised 3D simulation") && has(html, "not live tracking"));
check("hero forklift + aisles depth drawing", has(html, "forklift moving in depth") && has(html, "racking both sides"));
check("hero reduced-motion CSS kills transforms", has(html, "@media(prefers-reduced-motion:reduce){.rail-btn,.hero3d canvas"));
check("hero reduced-motion JS static frame", has(html, 'matchMedia("(prefers-reduced-motion: reduce)")') && has(html, "if(reduced){draw(2.4);return;}"));
check("hero pause when hidden", has(html, "visibilitychange") && has(html, "document.hidden"));
check("hero DPR cap + ~30fps cap", has(html, "Math.min(window.devicePixelRatio||1,2)") && has(html, "ts-last<33"));
check("hero canvas phone height (zoomable)", has(html, ".hero3d canvas{display:block;width:100%;height:212px}"));
check("no external assets (3D) (except Stripe/PayPal subscription)", !/<script[^>]+src=|<link[^>]+href="(?!data:)|<img[^>]+src="(?!data:)/i.test(html) && !/https?:\/\//.test(html.split('https://buy.stripe.com/').join('')));
check("all inline scripts parse", [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].every(m => { try { new vm.Script(m[1]); return true; } catch (e) { return false; } }));


/* ---- 12. Zoom: pinch / wheel / buttons / drag pan / reset / smooth ---- */
check("zoom hero buttons +/−/reset + label", has(html,'data-hero-zoom="in"')&&has(html,'data-hero-zoom="out"')&&has(html,'data-hero-zoom="reset"')&&has(html,"data-hero-zoom-label"));
check("zoom controls aria labels", has(html,'aria-label="Zoom hero in"')&&has(html,'aria-label="Reset hero zoom"'));
check("zoom wheel handler anchored at pointer", has(html,'addEventListener("wheel"')&&has(html,"Math.exp(-e.deltaY*0.0015)"));
check("zoom pinch two-pointer", has(html,"pointers=new Map()")&&has(html,"pinchDist")&&has(html,"dist/pinchDist"));
check("zoom drag pan one-pointer", has(html,"target.tx+=e.clientX-prev.x")&&has(html,"setPointerCapture"));
check("zoom reset + double-click", has(html,"function resetZoom()")&&has(html,'addEventListener("dblclick",resetZoom)'));
check("zoom smooth lerp toward target", has(html,"function smoothZoom()")&&has(html,"(target.s-view.s)*0.18")&&has(html,"smoothZoom();draw"));
check("zoom clamped 1x-3.5x + pan clamped", has(html,"Math.min(3.5,target.s")&&has(html,"clampView"));
check("zoom transform applied in draw", has(html,"ctx.scale(view.s,view.s)")&&has(html,"zoom/pan transform"));
check("zoom keyboard +/-/0/arrows, canvas focusable", has(html,'id="heroCanvas" tabindex="0"')&&has(html,'k==="0"')&&has(html,"ArrowLeft"));
check("zoom touch-action none + grab cursor", has(html,".hero3d canvas{pointer-events:auto;touch-action:none;cursor:grab}"));
check("zoom buttons >=48px tap targets", has(html,".zoomctl button{min-width:48px;min-height:48px"));
check("zoom reduced-motion instant (no smooth)", has(html,"reduced-motion: instant")&&has(html,"view={s:target.s,tx:target.tx,ty:target.ty};draw(2.4)"));
check("zoom hint in caption", has(html,"Pinch, scroll, drag"));
check("zoom map buttons + label", has(html,'data-map-zoom="in"')&&has(html,'data-map-zoom="reset"')&&has(html,"data-map-zoom-label")&&has(html,'id="routeMap" tabindex="0"'));
check("zoom map wheel/pinch/drag/reset/smooth", has(html,"route map: pinch")&&has(html,"svg.style.transform")&&count(html,"pinchDist")>=4);
check("zoom no external assets", !/<script[^>]+src=|<link[^>]+href="(?!data:)|<img[^>]+src="(?!data:)/i.test(html));


/* Xgo style + picture guide */
check("style: watermark", html.includes("xgo-watermark"));
check("style: embedded icon data URI", html.includes("data:image/webp;base64,"));
check("style: favicon embedded", html.includes('rel="icon"'));
check("style: AI-generated illustration label", html.includes("AI-generated illustration"));
check("style: diagram", html.includes("xgo-diagram"));
check("style: picture guide", html.includes("How it works — picture guide"));
check("style: diagram steps", html.includes("Map zones") && html.includes("Export plan"));
check("style: smaller clearer font 15.5px", html.includes("font-size:15.5px"));
check("style: icon.webp in package", require("fs").existsSync(__dirname + "/icon.webp"));

/* ---- Summary ---- */
console.log("");
console.log("Xgo Warehouse AI Twin v1000.0 — tests: " + passed + " passed, " + failed + " failed, " + (passed + failed) + " total");
if (failed) { console.log("Failures:\n- " + failures.join("\n- ")); process.exit(1); }
if (passed + failed < 100) { console.log("ERROR: fewer than 100 tests"); process.exit(1); }
console.log("All tests passed (100+ checks). Simulated/demo project — not connected to a real warehouse or forklifts.");
