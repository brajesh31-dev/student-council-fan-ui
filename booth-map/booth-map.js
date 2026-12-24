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
  let a = Array(6).fill('');
  function draw() {
    q('#booths').replaceChildren();
    a.forEach((v, i) => {
      let b = btn(v || 'Empty', () => {
        if (v) a[i] = '';
        else {
          let n = q('#booth').value;
          if (a.includes(n)) {
            status('Booth already placed');
            return;
          }
          a[i] = n;
        }
        draw();
      });
      b.setAttribute('aria-label', 'Square ' + (i + 1) + ': ' + (v || 'Empty'));
      b.setAttribute('aria-pressed', !!v);
      q('#booths').append(b);
    });
    txt('#summary', a.filter(Boolean).length + '/6 SPACES');
  }
  q('#reset').onclick = () => {
    a.fill('');
    draw();
  };
  draw();
})();
