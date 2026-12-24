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
    q('#events').replaceChildren();
    [...a]
      .sort((x, y) => x.time.localeCompare(y.time))
      .forEach((x) => {
        let c = el('div', '', 'card');
        c.append(
          el('h3', x.name),
          el('p', x.room + ' · ' + x.time),
          btn('Remove ' + x.name, () => {
            a = a.filter((y) => y !== x);
            draw();
          })
        );
        q('#events').append(c);
      });
    txt('#summary', a.length + ' EVENTS');
  }
  q('#reserve').onclick = () => {
    let name = q('#name').value.trim(),
      room = q('#room').value,
      time = q('#time').value;
    if (!name) return;
    if (a.some((x) => x.room === room && x.time === time)) {
      status('Room already reserved');
      return;
    }
    a.push({ name, room, time });
    status('Local reservation added');
    draw();
  };
  draw();
})();
