// Drag the blue screen by its title bar, as on a real Amiga.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const back = document.querySelector('.back');
  const bar = document.querySelector('.bar');
  if (!back || !bar) return;
  const depth = bar.querySelector('.depth');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let pull = 0, lastY = null;

  const maxPull = () => Math.max(0, innerHeight - bar.offsetHeight -
    parseFloat(getComputedStyle(document.querySelector('.screen')).marginTop) + pull);
  const setPull = v => {
    pull = Math.min(Math.max(0, v), maxPull());
    root.style.setProperty('--pull', pull + 'px');
    const open = pull > 0 && pull > maxPull() - 4;
    depth.setAttribute('aria-pressed', open);
  };
  const move = dy => {
    if (dy > 0) {
      const up = Math.min(scrollY, dy);
      if (up) scrollBy({ top: -up, behavior: 'instant' });
      if (dy > up) setPull(pull + dy - up);
    } else {
      const shut = Math.min(pull, -dy);
      if (shut) setPull(pull - shut);
      if (-dy > shut) scrollBy({ top: -dy - shut, behavior: 'instant' });
    }
  };
  bar.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('button, a')) return;
    lastY = e.clientY;
    bar.setPointerCapture(e.pointerId);
    bar.classList.add('held');
  });
  bar.addEventListener('pointermove', e => {
    if (lastY === null) return;
    const dy = e.clientY - lastY;
    lastY = e.clientY;
    move(dy);
  });
  const drop = () => { lastY = null; bar.classList.remove('held'); };
  bar.addEventListener('pointerup', drop);
  bar.addEventListener('pointercancel', drop);
  depth.hidden = false;
  depth.addEventListener('click', () => {
    if (depth.getAttribute('aria-pressed') === 'true') setPull(0);
    else { scrollTo({ top: 0, behavior: 'instant' }); setPull(1e5); }
  });
  addEventListener('resize', () => setPull(pull));

  // A few extra fireworks over the picture, drawn on its own pixel grid.
  const ctx = back.querySelector('canvas').getContext('2d');
  const cols = ['#ffe08a', '#ff6078', '#5aa0ff', '#9be070', '#c890ff', '#ffffff'];
  let bits = [], tick = 0, timer = null;
  const burst = () => {
    const x = 20 + Math.random() * 264, y = 14 + Math.random() * 70;
    const c = cols[Math.random() * cols.length | 0], n = 34;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, s = .5 + Math.random() * .9;
      bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 34 + Math.random() * 22, c });
    }
  };
  const step = () => {
    if (tick++ % 38 === 0) burst();
    ctx.clearRect(0, 0, 304, 256);
    bits = bits.filter(b => b.life-- > 0);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.vy += .018; b.vx *= .98;
      if (b.life < 14 && tick % 2) continue;
      ctx.fillStyle = b.c;
      ctx.fillRect(b.x | 0, b.y | 0, 1, 1);
    }
  };
  const run = () => {
    clearInterval(timer);
    ctx.clearRect(0, 0, 304, 256);
    if (!calm.matches && !document.hidden) timer = setInterval(step, 40);
  };
  calm.addEventListener('change', run);
  document.addEventListener('visibilitychange', run);
  run();
})();
