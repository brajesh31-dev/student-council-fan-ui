'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '9015ae34cfa1eb1693ed14deaae440d4ccd7edf9';
// Baseline shared runner SHA256: 28373f93b6c92a79d6f692cc0bd93d61ca4dc8a851322dd4b56419ffa077cecc.
// The exact reviewed successor changes only acceptDownloads and the helper
// to reject downloads; native array SHA256 remains 5ea74088f5137635f12595c42ec0784a79194b6b0c4e6c27b2a9088287a300a9.
const TESTS_SHA256 = 'c54f03307fd91bcdb46f7942f086f68a47f3618e3c1bd9e6e13fa56f50f4e3f3';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/student-council-fan-ui';
const HELD = ["bulletin-agenda", "volunteer-rotation"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.COUNCIL_SOURCE
  ? path.resolve(process.env.COUNCIL_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.COUNCIL_AUDIT
  ? path.resolve(process.env.COUNCIL_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests = [\n';
  const endMarker = '\n];\n(async () => {';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests = '.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '5ea74088f5137635f12595c42ec0784a79194b6b0c4e6c27b2a9088287a300a9');
  // Static reviewed copy of only the 23 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
  {
    name: 'committee-board',
    run: async (page, downloadFile) => {
      await page.getByRole('button', { name: 'Mark done' }).first().click();
      assert.equal(await page.locator('#summary').textContent(), '0 URGENT LEFT');
      await page.locator('#priority').selectOption('Urgent');
      await page.locator('#add').click();
      assert.equal(await page.locator('#summary').textContent(), '1 URGENT LEFT');
    }
  },
  {
    name: 'point-ledger',
    run: async (page, downloadFile) => {
      await page.locator('#spend').click();
      assert.equal(await page.locator('#balance').textContent(), '85 points left');
      await page.locator('#amount').fill('90');
      await page.locator('#spend').click();
      assert.match(await page.locator('#status').textContent(), /insufficient/);
      await page.locator('#undo').click();
      assert.equal(await page.locator('#balance').textContent(), '100 points left');
    }
  },
  {
    name: 'meeting-clock',
    run: async (page, downloadFile) => {
      await page.locator('#total').fill('30');
      assert.equal(await page.locator('#result').textContent(), '10 min overrun');
      await page.locator('#total').fill('60');
      assert.equal(await page.locator('#result').textContent(), '20 min spare');
    }
  },
  {
    name: 'paper-estimator',
    run: async (page, downloadFile) => {
      await page.locator('#per').selectOption('4');
      assert.equal(await page.locator('#result').textContent(), '13 sheets · 1 bundles');
      assert.equal(await page.locator('#summary').textContent(), '1 unused copy slots');
    }
  },
  {
    name: 'notice-proof',
    run: async (page, downloadFile) => {
      await page.locator('#text').fill('One two three');
      assert.equal(await page.locator('#metrics').textContent(), '3 words · 13 characters');
      await page.locator('#title').fill('');
      assert.equal(await page.locator('#summary').textContent(), 'TITLE MISSING');
    }
  },
  {
    name: 'notebook-sort',
    run: async (page, downloadFile) => {
      await page.locator('#low').check();
      assert.equal(await page.locator('#summary').textContent(), '2 SUPPLIES');
      await page.locator('#sort').selectOption('quantity');
      assert.match(await page.locator('#stock .card').first().textContent(), /Graph/);
    }
  },
  {
    name: 'rubber-stamp',
    run: async (page, downloadFile) => {
      await page.locator('#label').fill('APPROVED');
      await page.locator('#rotate').fill('12');
      assert.equal(await page.locator('#stamp').textContent(), 'APPROVED');
      assert.equal(
        await page.locator('#stamp').evaluate((e) => e.style.transform),
        'rotate(12deg)'
      );
    }
  },
  {
    name: 'newsletter-grid',
    run: async (page, downloadFile) => {
      await page.locator('#section').selectOption('Library');
      await page.locator('#move').click();
      assert.equal(await page.locator('#newsletter h3').first().textContent(), 'Library');
      await page.locator('#columns').selectOption('3');
      assert.equal(await page.locator('#summary').textContent(), '3 COLUMNS');
    }
  },
  {
    name: 'booth-map',
    run: async (page, downloadFile) => {
      await page.getByRole('button', { name: 'Square 1: Empty' }).click();
      await page.getByRole('button', { name: 'Square 2: Empty' }).click();
      assert.match(await page.locator('#status').textContent(), /already placed/);
      await page.locator('#booth').selectOption('Art');
      await page.getByRole('button', { name: 'Square 2: Empty' }).click();
      assert.equal(await page.locator('#summary').textContent(), '2/6 SPACES');
    }
  },
  {
    name: 'table-capacity',
    run: async (page, downloadFile) => {
      await page.locator('#guests').fill('22');
      assert.equal(await page.locator('#missing').textContent(), '7 unassigned');
      await page.locator('#count').fill('5');
      assert.equal(await page.locator('#missing').textContent(), '0 unassigned');
    }
  },
  {
    name: 'event-slots',
    run: async (page, downloadFile) => {
      await page.locator('#reserve').click();
      await page.locator('#reserve').click();
      assert.match(await page.locator('#status').textContent(), /already reserved/);
      await page.getByRole('button', { name: 'Remove Book exchange' }).click();
      assert.equal(await page.locator('#summary').textContent(), '0 EVENTS');
    }
  },
  {
    name: 'print-sign',
    run: async (page, downloadFile) => {
      await page.locator('#direction').selectOption('←');
      await page.locator('#orientation').selectOption('Portrait');
      assert.equal(await page.locator('#arrow').textContent(), '←');
      assert.equal(await page.locator('#sign').getAttribute('data-orientation'), 'Portrait');
    }
  },
  {
    name: 'equipment-list',
    run: async (page, downloadFile) => {
      await page.locator('#received').fill('5');
      await page.locator('#apply').click();
      assert.equal(await page.locator('#shortage').textContent(), '3 missing items');
      await page.locator('#item').selectOption('Markers');
      await page.locator('#received').fill('8');
      await page.locator('#apply').click();
      assert.equal(await page.locator('#shortage').textContent(), '0 missing items');
    }
  },
  {
    name: 'shelf-order',
    run: async (page, downloadFile) => {
      await page.locator('#swap').click();
      assert.match(await page.locator('#shelf .card').first().textContent(), /100/);
      await page.locator('#undo').click();
      assert.match(await page.locator('#shelf .card').first().textContent(), /300/);
    }
  },
  {
    name: 'checkout-queue',
    run: async (page, downloadFile) => {
      await page.locator('#process').click();
      assert.equal(await page.locator('#last').textContent(), 'Last processed: Space Almanac');
      await page.locator('#add').click();
      await page.locator('#undo').click();
      assert.equal(await page.locator('#queue .card').first().textContent(), '1. Space Almanac');
      assert.equal(await page.locator('#summary').textContent(), '3 WAITING');
    }
  },
  {
    name: 'genre-index',
    run: async (page, downloadFile) => {
      await page.locator('#genre').selectOption('Art');
      assert.equal(await page.locator('#summary').textContent(), '2 MATCHES');
      await page.locator('#query').fill('Ink');
      assert.equal(await page.locator('#summary').textContent(), '1 MATCHES');
    }
  },
  {
    name: 'library-map',
    run: async (page, downloadFile) => {
      await page.locator('#section').selectOption('2');
      await page.locator('#shelf').selectOption('1');
      assert.equal(await page.locator('#coordinate').textContent(), 'B3 · Art');
      assert.equal(await page.locator('#floor [data-active=true]').textContent(), 'B3');
    }
  },
  {
    name: 'reading-pace',
    run: async (page, downloadFile) => {
      await page.locator('#read').fill('90');
      assert.equal(await page.locator('#result').textContent(), '2 sessions remaining');
      await page.locator('#pace').fill('30');
      assert.equal(await page.locator('#result').textContent(), '1 sessions remaining');
    }
  },
  {
    name: 'number-slide',
    run: async (page, downloadFile) => {
      await page.getByRole('button', { name: 'Tile 8' }).click();
      assert.equal(await page.locator('#summary').textContent(), 'SOLVED');
      assert.equal(await page.locator('#moves').textContent(), '1 moves');
      await page.locator('#reset').click();
      assert.equal(await page.locator('#moves').textContent(), '0 moves');
    }
  },
  {
    name: 'color-cross',
    run: async (page, downloadFile) => {
      await page.getByRole('button', { name: 'Square 5' }).click();
      assert.equal(await page.locator('#summary').textContent(), 'SOLVED');
      await page.locator('#undo').click();
      assert.equal(await page.locator('#summary').textContent(), '5 BLUE');
    }
  },
  {
    name: 'desk-layout',
    run: async (page, downloadFile) => {
      await page.locator('#rows').fill('4');
      assert.equal(await page.locator('#summary').textContent(), '16 DESKS');
      await page.locator('#aisle').check();
      assert.equal(await page.locator('#summary').textContent(), '12 DESKS');
    }
  },
  {
    name: 'sequence-cards',
    run: async (page, downloadFile) => {
      await page.locator('#check').click();
      assert.equal(await page.locator('#summary').textContent(), 'TRY AGAIN');
      await page.getByRole('button', { name: 'Up Draft' }).click();
      await page.getByRole('button', { name: 'Up Print' }).click();
      await page.locator('#check').click();
      assert.equal(await page.locator('#summary').textContent(), 'CORRECT');
    }
  },
  {
    name: 'pair-papers',
    run: async (page, downloadFile) => {
      await page.getByRole('button', { name: 'Paper 1', exact: true }).click();
      await page.getByRole('button', { name: 'Paper 6', exact: true }).click();
      assert.equal(await page.locator('#summary').textContent(), '1/4 PAIRS');
      await page.locator('#reset').click();
      assert.equal(await page.locator('#summary').textContent(), '0/4 PAIRS');
    }
  }
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split(/\n(?=  \{\n    name:)/);
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^  \{\n    name: '([^']+)',\n    run: (async \(page, downloadFile\) => \{[\s\S]*?\n    \})\n  \},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,23);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    assert.equal(t.run.toString(),reviewed.get(t.name),'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), libraryManifest = readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/student-council-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/council-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'student-council-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,23);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'council-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-council-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.COUNCIL_MODE, archiveRoot = process.env.COUNCIL_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set COUNCIL_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set COUNCIL_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'council-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async()=>{assert.fail('Exports are outside this installed behavioral gate');};
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

