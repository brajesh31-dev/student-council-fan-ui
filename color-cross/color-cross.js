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
  let start = [0, 1, 0, 1, 1, 1, 0, 1, 0],
    a = [...start],
    h = [];
  function draw() {
    q('#cross').replaceChildren();
    a.forEach((v, i) => {
      let b = btn(v ? '●' : '○', () => {
        h.push([...a]);
        let x = i % 3,
          y = Math.floor(i / 3);
        [
          [0, 0],
          [0, 1],
          [0, -1],
          [1, 0],
          [-1, 0]
        ].forEach(([dx, dy]) => {
          let nx = x + dx,
            ny = y + dy;
          if (nx >= 0 && nx < 3 && ny >= 0 && ny < 3) a[ny * 3 + nx] ^= 1;
        });
        draw();
      });
      b.setAttribute('aria-label', 'Square ' + (i + 1));
      b.setAttribute('aria-pressed', !!v);
      q('#cross').append(b);
    });
    txt('#summary', a.every((x) => !x) ? 'SOLVED' : a.filter(Boolean).length + ' BLUE');
    q('#undo').disabled = !h.length;
  }
  q('#undo').onclick = () => {
    a = h.pop();
    draw();
  };
  q('#reset').onclick = () => {
    a = [...start];
    h = [];
    draw();
  };
  draw();
})();
