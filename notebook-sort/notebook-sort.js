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
    ['Blue', 7],
    ['Red', 3],
    ['Cream', 12],
    ['Graph', 2]
  ];
  function draw() {
    let l = a
      .filter((x) => !q('#low').checked || x[1] < 5)
      .sort((x, y) => (q('#sort').value === 'name' ? x[0].localeCompare(y[0]) : x[1] - y[1]));
    q('#stock').replaceChildren(
      ...l.map((x) => {
        let c = el('div', '', 'card');
        c.append(el('strong', x[0] + ' · ' + x[1]), el('div', '▮'.repeat(x[1])));
        return c;
      })
    );
    txt('#summary', l.length + ' SUPPLIES');
  }
  qa('input,select').forEach((i) => (i.oninput = draw));
  draw();
})();
