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
  let a = [
      ['300', 'School Days'],
      ['100', 'Stars'],
      ['400', 'Paper Art'],
      ['200', 'Gardens']
    ],
    h = [];
  function draw() {
    q('#shelf').replaceChildren(
      ...a.map((b, i) => el('div', i + 1 + '. ' + b[0] + ' · ' + b[1], 'card'))
    );
    txt('#summary', a.every((x, i) => !i || a[i - 1][0] <= x[0]) ? 'SORTED' : 'OUT OF ORDER');
    q('#undo').disabled = !h.length;
  }
  q('#swap').onclick = () => {
    let i = +q('#a').value - 1,
      j = +q('#b').value - 1;
    if (i === j) return;
    h.push([...a]);
    [a[i], a[j]] = [a[j], a[i]];
    draw();
  };
  q('#undo').onclick = () => {
    a = h.pop();
    draw();
  };
  draw();
})();
