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
  let a = ['▤', '✎', '●', '★', '✎', '▤', '★', '●'],
    shown = [],
    done = [];
  function draw() {
    q('#pairs').replaceChildren();
    a.forEach((v, i) => {
      let open = shown.includes(i) || done.includes(i);
      let b = btn(open ? v : '?', () => {
        shown.push(i);
        if (shown.length === 2 && a[shown[0]] === a[shown[1]]) {
          done.push(...shown);
          shown = [];
        }
        draw();
      });
      b.disabled = open || shown.length === 2;
      b.setAttribute('aria-label', 'Paper ' + (i + 1) + (open ? ' ' + v : ''));
      q('#pairs').append(b);
    });
    txt('#summary', done.length / 2 + '/4 PAIRS');
    q('#hide').disabled = !shown.length;
  }
  q('#hide').onclick = () => {
    shown = [];
    draw();
  };
  q('#reset').onclick = () => {
    shown = [];
    done = [];
    draw();
  };
  draw();
})();
