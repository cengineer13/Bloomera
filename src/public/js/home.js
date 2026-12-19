console.log("Bloomera floral home frontend javascript file");

(() => {
  const canvas = document.getElementById('bloomeraFloralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;

  const petalColors = [
    'rgba(225, 118, 138, 0.55)',
    'rgba(244, 194, 200, 0.52)',
    'rgba(252, 240, 224, 0.45)',
    'rgba(212, 175, 55, 0.42)'
  ];

  const petals = Array.from({ length: 34 }, () => createPetal(true));
  const pollen = Array.from({ length: 46 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.8,
    vy: 0.00012 + Math.random() * 0.00024,
    alpha: 0.25 + Math.random() * 0.55
  }));

  function createPetal(randomY) {
    return {
      x: Math.random(),
      y: randomY ? Math.random() : -0.05,
      size: 6 + Math.random() * 9,
      vy: 0.00035 + Math.random() * 0.00045,
      vx: (Math.random() - 0.5) * 0.00025,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayOffset: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)]
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);
  resize();

  function drawPetal(p, time) {
    const px = p.x * width + Math.sin(time * 0.0012 + p.swayOffset) * 18;
    const py = p.y * height;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;

    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.5, p.size * 0.75, p.size * 0.65, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.65, -p.size * 0.85, -p.size * 0.5, 0, -p.size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animate(now) {
    ctx.clearRect(0, 0, width, height);

    // Golden pollen dust
    pollen.forEach((dot) => {
      if (!prefersReducedMotion) {
        dot.y += dot.vy;
        if (dot.y > 1.02) {
          dot.y = -0.02;
          dot.x = Math.random();
        }
      }
      ctx.beginPath();
      ctx.arc(dot.x * width, dot.y * height, dot.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(252, 231, 162, ${dot.alpha})`;
      ctx.fill();
    });

    // Drifting rose & blossom petals
    petals.forEach((p, idx) => {
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > 1.08) {
          petals[idx] = createPetal(false);
        }
      }
      drawPetal(p, now);
    });

    if (!prefersReducedMotion) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
})();
