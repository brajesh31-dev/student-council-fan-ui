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
  function clamp(s, max) {
    return Math.max(1, Math.min(max, Math.floor(+q(s).value) || 1));
  }
  function draw() {
    let c = clamp('#copies', 1000),
      p = +q('#per').value,
      b = clamp('#bundle', 200),
      s = Math.ceil(c / p);
    q('#stack').replaceChildren(
      ...Array.from({ length: Math.min(12, s) }, () => el('div', '', 'sheet'))
    );
    txt('#result', s + ' sheets · ' + Math.ceil(s / b) + ' bundles');
    txt('#summary', s * p - c + ' unused copy slots');
  }
  qa('input,select').forEach((i) => (i.oninput = draw));
  draw();
})();
