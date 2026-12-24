const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const tests = [
  {
    name: 'bulletin-agenda',
    run: async (page, downloadFile) => {
      await page.getByRole('button', { name: 'Move Minutes down' }).press('Enter');
      assert.equal(await page.locator('.slip h3').first().textContent(), 'Festival');
      assert.equal(
        await page.evaluate(() => document.activeElement.getAttribute('aria-label')),
        'Move Minutes down'
      );
      await page.locator('#yes').click();
      assert.equal(await page.locator('#votes').textContent(), '5 YES / 2 NO');
      await page.locator('#format').selectOption('cards');
      assert.equal(await page.locator('#agenda').getAttribute('data-format'), 'cards');
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('.controls').isVisible(), false);
      assert.equal(await page.locator('#agenda').isVisible(), true);
      await page.emulateMedia({ media: 'screen' });
      await page.locator('#undo').click();
      assert.equal(await page.locator('#agenda').getAttribute('data-format'), 'list');
      await page.locator('#undo').click();
      assert.equal(await page.locator('#votes').textContent(), '4 YES / 2 NO');
    }
  },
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
    name: 'volunteer-rotation',
    run: async (page, downloadFile) => {
      await page.locator('#next').click();
      assert.equal(await page.locator('#duties .card').first().textContent(), 'Mon · Hisako');
      await page.locator('#day').selectOption('2');
      assert.equal(await page.locator('#duties .card').first().textContent(), 'Wed · Hisako');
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
(async () => {
  const browser = await chromium.launch({ headless: true });
  let failures = [];
  try {
    for (const { name, run } of tests) {
      if (process.env.TEST_ONLY && !process.env.TEST_ONLY.split(',').includes(name)) continue;
      for (const width of [930, 390, 320]) {
        let page;
        try {
          page = await browser.newPage({
            viewport: { width, height: 900 },
            reducedMotion: width === 320 ? 'reduce' : 'no-preference',
            acceptDownloads: true
          });
          const errors = [];
          page.on('pageerror', (e) => errors.push(e.message));
          await page.goto(
            pathToFileURL(path.resolve(__dirname, '../' + name + '/index.html')).href
          );
          assert.equal(
            await page.locator('img').evaluate(async (i) => {
              await i.decode();
              return i.naturalWidth > 0;
            }),
            true
          );
          assert.equal(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
            true,
            'horizontal overflow at ' + width
          );
          const downloadFile = async (button, filename) => {
            const [dl] = await Promise.all([
              page.waitForEvent('download'),
              page.getByRole('button', { name: button }).click()
            ]);
            assert.equal(dl.suggestedFilename(), filename);
            return fs.readFile(await dl.path(), 'utf8');
          };
          await run(page, downloadFile);
          assert.deepEqual(errors, []);
          await page.screenshot({
            path: '/tmp/council-' + name + '-' + width + '.png',
            fullPage: true
          });
          console.log(name, 'PASS', width);
        } catch (e) {
          console.error(name, width, e);
          failures.push(name + ' ' + width);
        } finally {
          await page?.close();
        }
      }
    }
  } finally {
    await browser.close();
  }
  if (failures.length) {
    console.error('FAILED:', failures.join(', '));
    process.exitCode = 1;
  } else console.log('Every requested component passed.');
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
