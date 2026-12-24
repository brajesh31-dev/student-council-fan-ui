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
  let a = [];
  function draw() {
    let rem = 100 - a.reduce((s, x) => s + x.points, 0);
    txt('#balance', rem + ' points left');
    q('#ledger').replaceChildren(
      ...a.map((x) => el('div', x.name + ' · ' + x.points + ' points', 'card'))
    );
    q('#undo').disabled = !a.length;
  }
  q('#spend').onclick = () => {
    let name = q('#item').value.trim(),
      points = Number(q('#amount').value),
      rem = 100 - a.reduce((s, x) => s + x.points, 0);
    if (!name || !Number.isInteger(points) || points < 1 || points > rem) {
      status('Invalid item or insufficient points');
      return;
    }
    a.push({ name, points });
    status('Recorded fictionally');
    draw();
  };
  q('#undo').onclick = () => {
    a.pop();
    draw();
  };
  draw();
})();
