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
    { name: 'Print agenda', p: 'Urgent', done: false },
    { name: 'Sort folders', p: 'Routine', done: false }
  ];
  function draw() {
    q('#board').replaceChildren();
    [...a]
      .sort((x, y) => Number(y.p === 'Urgent') - Number(x.p === 'Urgent'))
      .forEach((t) => {
        let c = el('div', '', 'card'),
          b = btn(t.done ? 'Reopen' : 'Mark done', () => {
            t.done = !t.done;
            draw();
          });
        c.append(el('small', t.p + (t.done ? ' · DONE' : '')), el('h3', t.name), b);
        q('#board').append(c);
      });
    txt('#summary', a.filter((x) => !x.done && x.p === 'Urgent').length + ' URGENT LEFT');
  }
  q('#add').onclick = () => {
    let name = q('#task').value.trim();
    if (!name) return;
    a.push({ name, p: q('#priority').value, done: false });
    draw();
  };
  q('#clear').onclick = () => {
    a = a.filter((x) => !x.done);
    draw();
  };
  draw();
})();
