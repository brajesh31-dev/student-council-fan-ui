(() => {
  const q = (s) => document.querySelector(s),
    qa = (s) => [...document.querySelectorAll(s)],
    status = (s) => (q('#status').textContent = s),
    txt = (s, v) => (q(s).textContent = v),
    on = (id, event, fn) => q(id).addEventListener(event, fn),
    download = (filename, content, type = 'application/json') => {
      const u = URL.createObjectURL(
          new Blob(
            [typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n'],
            { type }
          )
        ),
        a = document.createElement('a');
      a.href = u;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function btn(label, fn) {
    const b = el('button', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  const titles = ['Minutes', 'Festival', 'Supplies', 'Budget'],
    people = ['Ume', 'Hisako', 'Komaro', 'Arisu'];
  let order = [0, 1, 2, 3],
    v = [
      [1, 0],
      [2, 1],
      [0, 0],
      [1, 1]
    ],
    format = 'list',
    h = [];
  function snapshot() {
    h.push({ order: [...order], v: v.map((x) => [...x]), format });
  }
  function draw(focus = '') {
    q('#agenda').replaceChildren();
    q('#agenda').dataset.format = format;
    q('#format').value = format;
    order.forEach((n, i) => {
      let row = el('article', '', 'slip'),
        portrait = el('div', '', 'portrait');
      portrait.style.backgroundPosition = [3, 37, 70, 100][n] + '% center';
      let t = el('div', '', 'slip-copy');
      t.append(
        el('small', 'NO. ' + (i + 1) + ' · ' + people[n]),
        el('h3', titles[n]),
        el('p', v[n][0] + ' YES / ' + v[n][1] + ' NO')
      );
      let up = btn('↑ ' + titles[n], () => move(i, -1)),
        down = btn('↓ ' + titles[n], () => move(i, 1));
      up.setAttribute('aria-label', 'Move ' + titles[n] + ' up');
      down.setAttribute('aria-label', 'Move ' + titles[n] + ' down');
      up.disabled = i === 0;
      down.disabled = i === 3;
      t.append(up, down);
      row.append(portrait, t);
      q('#agenda').append(row);
    });
    let y = v.reduce((a, x) => a + x[0], 0),
      n = v.reduce((a, x) => a + x[1], 0);
    txt('#votes', y + ' YES / ' + n + ' NO');
    txt('#summary', format === 'list' ? 'MINUTES LIST' : 'BULLETIN CARDS');
    q('#undo').disabled = !h.length;
    if (focus) {
      let b = qa('#agenda button').find((x) => x.getAttribute('aria-label') === focus);
      if (b) {
        if (b.disabled) b = b.parentElement.querySelector('button:not(:disabled)');
        if (b) b.focus();
      }
    }
  }
  function move(i, d) {
    snapshot();
    let title = titles[order[i]];
    [order[i], order[i + d]] = [order[i + d], order[i]];
    draw('Move ' + title + (d < 0 ? ' up' : ' down'));
  }
  q('#format').onchange = () => {
    snapshot();
    format = q('#format').value;
    draw();
  };
  [
    ['#yes', 0],
    ['#no', 1]
  ].forEach(
    ([s, k]) =>
      (q(s).onclick = () => {
        snapshot();
        v[+q('#item').value][k]++;
        draw();
      })
  );
  q('#undo').onclick = () => {
    let x = h.pop();
    order = x.order;
    v = x.v;
    format = x.format;
    draw();
  };
  q('#reset').onclick = () => {
    order = [0, 1, 2, 3];
    v = [
      [1, 0],
      [2, 1],
      [0, 0],
      [1, 1]
    ];
    format = 'list';
    h = [];
    draw();
  };
  draw();
})();
