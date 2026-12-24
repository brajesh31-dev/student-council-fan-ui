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
  let correct = ['Draft', 'Review', 'Print', 'File'],
    a = ['Review', 'Draft', 'File', 'Print'];
  function draw() {
    q('#sequence').replaceChildren();
    a.forEach((n, i) => {
      let c = el('div', '', 'card'),
        u = btn('Up ' + n, () => move(i, -1)),
        d = btn('Down ' + n, () => move(i, 1));
      u.disabled = i === 0;
      d.disabled = i === 3;
      c.append(el('h3', n), u, d);
      q('#sequence').append(c);
    });
  }
  function move(i, d) {
    [a[i], a[i + d]] = [a[i + d], a[i]];
    draw();
  }
  q('#check').onclick = () => {
    txt('#summary', a.every((n, i) => n === correct[i]) ? 'CORRECT' : 'TRY AGAIN');
  };
  q('#reset').onclick = () => {
    a = ['Review', 'Draft', 'File', 'Print'];
    txt('#summary', '');
    draw();
  };
  draw();
})();
