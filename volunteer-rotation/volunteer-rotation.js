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
  let names = ['Ume', 'Hisako', 'Komaro', 'Arisu'],
    days = ['Mon', 'Tue', 'Wed', 'Thu'],
    offset = 0;
  function draw() {
    let start = +q('#day').value;
    q('#duties').replaceChildren(
      ...days.map((d, i) =>
        el('div', days[(i + start) % 4] + ' · ' + names[(i + offset) % 4], 'card')
      )
    );
    txt('#summary', 'ROTATION ' + (offset + 1));
  }
  q('#day').onchange = draw;
  q('#next').onclick = () => {
    offset = (offset + 1) % 4;
    draw();
  };
  q('#reset').onclick = () => {
    offset = 0;
    q('#day').value = '0';
    draw();
  };
  draw();
})();
