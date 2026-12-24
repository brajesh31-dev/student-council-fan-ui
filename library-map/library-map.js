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
  function draw() {
    let x = +q('#section').value,
      y = +q('#shelf').value;
    q('#floor').replaceChildren(
      ...Array.from({ length: 9 }, (_, i) => {
        let b = el('span', ['A', 'B', 'C'][Math.floor(i / 3)] + ((i % 3) + 1));
        b.dataset.active = String(i === y * 3 + x);
        return b;
      })
    );
    txt(
      '#coordinate',
      ['A', 'B', 'C'][y] + (x + 1) + ' · ' + q('#section').selectedOptions[0].text
    );
  }
  qa('select').forEach((i) => (i.onchange = draw));
  draw();
})();
