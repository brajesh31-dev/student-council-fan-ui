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
  let req = { Clipboards: 5, Markers: 8, Folders: 6 },
    a = { Clipboards: 2, Markers: 5, Folders: 6 };
  function draw() {
    let deficit = 0;
    q('#equipment').replaceChildren();
    for (let n of Object.keys(req)) {
      let d = Math.max(0, req[n] - a[n]);
      deficit += d;
      let c = el('div', '', 'card');
      c.append(
        el('strong', n + ' · ' + a[n] + '/' + req[n]),
        el('p', d ? d + ' missing' : 'FULFILLED')
      );
      q('#equipment').append(c);
    }
    txt('#shortage', deficit + ' missing items');
  }
  q('#apply').onclick = () => {
    let n = +q('#received').value;
    if (!Number.isInteger(n) || n < 0 || n > 30) return;
    a[q('#item').value] = n;
    draw();
  };
  q('#reset').onclick = () => {
    a = { Clipboards: 2, Markers: 5, Folders: 6 };
    draw();
  };
  draw();
})();
