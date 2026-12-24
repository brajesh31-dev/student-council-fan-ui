(() => {
  const chapters = [
      [
        'bulletin-agenda',
        'Bulletin Agenda',
        'Council',
        'Reorder illustrated agenda slips, tally fictional sample votes and switch the print layout. Undo each change.',
        'bulletin-agenda.webp',
        'Council'
      ],
      [
        'committee-board',
        'Committee Board',
        'Council',
        'Allocate fictional committee tasks by urgency and mark them done; show remaining priorities.',
        'committee-board.webp',
        'Council'
      ],
      [
        'point-ledger',
        'Point Ledger',
        'Council',
        'Track a fictional 100-point stationery budget, reject spending above balance and reverse a transaction.',
        'point-ledger.webp',
        'Council'
      ],
      [
        'volunteer-rotation',
        'Volunteer Rotation',
        'Council',
        'Generate a rotating fictional duty schedule for four classmates without duplicate assignments on one day.',
        'volunteer-rotation.webp',
        'Council'
      ],
      [
        'meeting-clock',
        'Meeting Clock',
        'Council',
        'Allocate fictional meeting minutes to discussion categories and show spare time or overrun.',
        'meeting-clock.webp',
        'Council'
      ],
      [
        'paper-estimator',
        'Paper Estimator',
        'Stationery',
        'Calculate required sheets, leftovers and bundles from print count and copies per sheet.',
        'paper-estimator.webp',
        'Stationery'
      ],
      [
        'notice-proof',
        'Notice Proof',
        'Stationery',
        'Compose a fictional notice, count words and characters and flag empty title or text over a chosen limit.',
        'notice-proof.webp',
        'Stationery'
      ],
      [
        'notebook-sort',
        'Notebook Sort',
        'Stationery',
        'Sort fictional notebook supplies by quantity or name and filter low stock.',
        'notebook-sort.webp',
        'Stationery'
      ],
      [
        'rubber-stamp',
        'Rubber Stamp',
        'Stationery',
        'Design a reversible decorative fictional office stamp with editable label, ink and rotation.',
        'rubber-stamp.webp',
        'Stationery'
      ],
      [
        'newsletter-grid',
        'Newsletter Grid',
        'Stationery',
        'Arrange a fictional newsletter into one, two or three columns and reorder each section.',
        'newsletter-grid.webp',
        'Stationery'
      ],
      [
        'booth-map',
        'Booth Map',
        'Festival',
        'Assign a fictional festival booth to one of six map squares, reject duplicate booth placement and clear any square.',
        'booth-map.webp',
        'Festival'
      ],
      [
        'table-capacity',
        'Table Capacity',
        'Festival',
        'Allocate fictional guests across tables with a seat limit and calculate unassigned guests.',
        'table-capacity.webp',
        'Festival'
      ],
      [
        'event-slots',
        'Event Slots',
        'Festival',
        'Reserve a fictional room and time for an event, prevent overlaps, and remove entries.',
        'event-slots.webp',
        'Festival'
      ],
      [
        'print-sign',
        'Print Sign',
        'Festival',
        'Create a printable fictional event sign with a directional arrow and orientation preview.',
        'print-sign.webp',
        'Festival'
      ],
      [
        'equipment-list',
        'Equipment List',
        'Festival',
        'Check fictional equipment quantities against requested quantities, calculate deficits and mark fulfilled.',
        'equipment-list.webp',
        'Festival'
      ],
      [
        'shelf-order',
        'Shelf Order',
        'Library',
        'Sort fictional books by call number, compare the current shelf order and undo individual swaps.',
        'shelf-order.webp',
        'Library'
      ],
      [
        'checkout-queue',
        'Checkout Queue',
        'Library',
        'Process fictional library return cards in first-in first-out order, add requests and undo the latest processed item.',
        'checkout-queue.webp',
        'Library'
      ],
      [
        'genre-index',
        'Genre Index',
        'Library',
        'Search the fictional school library by title and genre, with a count of matching books.',
        'genre-index.webp',
        'Library'
      ],
      [
        'library-map',
        'Library Map',
        'Library',
        'Choose a fictional shelf location and display its highlighted zone and row coordinate on a floor plan.',
        'library-map.webp',
        'Library'
      ],
      [
        'reading-pace',
        'Reading Pace',
        'Library',
        'Estimate remaining fictional book-reading sessions from pages read and pages per session.',
        'reading-pace.webp',
        'Library'
      ],
      [
        'number-slide',
        'Number Slide',
        'Puzzles',
        'Slide adjacent numbers into an empty slot to solve a deterministic 3-by-3 puzzle; count moves and reset.',
        'number-slide.webp',
        'Puzzles'
      ],
      [
        'color-cross',
        'Color Cross',
        'Puzzles',
        'Toggle a tile and its orthogonal neighbors in a deterministic color puzzle; undo individual moves.',
        'color-cross.webp',
        'Puzzles'
      ],
      [
        'desk-layout',
        'Desk Layout',
        'Puzzles',
        'Adjust a schematic fictional classroom desk arrangement and count empty positions using row, column and aisle toggles.',
        'desk-layout.webp',
        'Puzzles'
      ],
      [
        'sequence-cards',
        'Sequence Cards',
        'Puzzles',
        'Reorder mixed-up fictional club procedures with reversible up/down controls and test the result.',
        'sequence-cards.webp',
        'Puzzles'
      ],
      [
        'pair-papers',
        'Pair Papers',
        'Puzzles',
        'Find matching pairs of printed stationery symbols, hide unmatched cards and track the matched total.',
        'pair-papers.webp',
        'Puzzles'
      ]
    ],
    q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    group = '',
    observer;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original fan-inspired ' + ch[1] + ' illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try chapter';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  function filter() {
    const term = search.value.toLowerCase().trim();
    let n = 0;
    nodes.forEach(({ ch, c }) => {
      const show = (!group || ch[5] === group) && ch.join(' ').toLowerCase().includes(term);
      c.hidden = !show;
      if (show) n++;
    });
    q('#count').textContent =
      n + ' ' + (n === 1 ? 'chapter' : 'chapters') + (term || group ? ' found' : '');
  }
  for (const name of ['All', ...new Set(chapters.map((x) => x[5]))]) {
    let b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(name === 'All'));
    b.addEventListener('click', () => {
      group = name === 'All' ? '' : name;
      for (const btn of q('#filters').children) btn.setAttribute('aria-pressed', String(btn === b));
      filter();
    });
    q('#filters').append(b);
  }
  search.addEventListener('input', filter);
  function fit() {
    try {
      const doc = iframe.contentDocument,
        m = doc?.querySelector('main');
      if (!m) return;
      m.style.minHeight = '0';
      const h = Math.ceil(m.getBoundingClientRect().height);
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2)
        iframe.style.height = Math.max(450, h) + iframe.offsetHeight - iframe.clientHeight + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const m = iframe.contentDocument?.querySelector('main');
      if (!m) return;
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(m);
    } catch {}
  });
  window.addEventListener('resize', fit);
  select(chapters[0]);
  filter();
})();
