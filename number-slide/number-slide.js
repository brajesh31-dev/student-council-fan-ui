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
  let start = [1, 2, 3, 4, 5, 6, 7, 0, 8],
    a = [...start],
    n = 0;
  function draw() {
    q('#tiles').replaceChildren();
    let z = a.indexOf(0);
    a.forEach((v, i) => {
      let b = btn(v ? String(v) : '·', () => {
        [a[i], a[z]] = [a[z], a[i]];
        n++;
        draw();
      });
      b.disabled =
        !v || Math.abs(Math.floor(i / 3) - Math.floor(z / 3)) + Math.abs((i % 3) - (z % 3)) !== 1;
      b.setAttribute('aria-label', v ? 'Tile ' + v : 'Empty');
      q('#tiles').append(b);
    });
    txt('#moves', n + ' moves');
    txt('#summary', a.join() === '1,2,3,4,5,6,7,8,0' ? 'SOLVED' : 'IN PROGRESS');
  }
  q('#reset').onclick = () => {
    a = [...start];
    n = 0;
    draw();
  };
  draw();
})();
