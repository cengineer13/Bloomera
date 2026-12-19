console.log("Bloomera main frontend javascript file");

document.addEventListener("DOMContentLoaded", () => {
  // Home page keeps its own dark emerald-gold floral hero & canvas
  if (document.getElementById("bloomeraFloralCanvas")) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Center watermark flower behind content
  const bgBloom = document.createElement("div");
  bgBloom.className = "bloomera-bg-bloom";
  bgBloom.setAttribute("aria-hidden", "true");
  bgBloom.innerHTML = `
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(150,150)">
        <ellipse cx="0" cy="-65" rx="34" ry="62" fill="#E395A5"/>
        <ellipse cx="62" cy="-20" rx="34" ry="62" transform="rotate(72 62 -20)" fill="#EBACB9"/>
        <ellipse cx="38" cy="52" rx="34" ry="62" transform="rotate(144 38 52)" fill="#E395A5"/>
        <ellipse cx="-38" cy="52" rx="34" ry="62" transform="rotate(216 -38 52)" fill="#EBACB9"/>
        <ellipse cx="-62" cy="-20" rx="34" ry="62" transform="rotate(288 -62 -20)" fill="#E395A5"/>
        <circle cx="0" cy="0" r="28" fill="#E5BA63"/>
        <circle cx="0" cy="0" r="14" fill="#FFF2CA"/>
      </g>
    </svg>
  `;
  document.body.appendChild(bgBloom);

  // Left & Right botanical flower garlands
  const leftFlower = document.createElement("div");
  leftFlower.className = "bloomera-side-flower bloomera-side-flower--left";
  leftFlower.setAttribute("aria-hidden", "true");
  leftFlower.innerHTML = `
    <svg viewBox="0 0 240 420" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 390C46 280 42 175 112 42" stroke="#5A8F6B" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M44 265C14 240 16 206 48 214C66 218 64 252 44 265Z" fill="#77A886" fill-opacity="0.72"/>
      <path d="M74 176C106 164 118 190 92 212C76 226 62 198 74 176Z" fill="#5A8F6B" fill-opacity="0.7"/>
      <path d="M62 110C30 92 34 60 66 68C86 74 84 102 62 110Z" fill="#88B696" fill-opacity="0.75"/>

      <!-- Large Rose Bloom -->
      <g transform="translate(88, 134)">
        <circle cx="0" cy="-24" r="22" fill="#DF788E"/>
        <circle cx="23" cy="-8" r="22" fill="#EB9BAE"/>
        <circle cx="14" cy="19" r="22" fill="#D5667F"/>
        <circle cx="-14" cy="19" r="22" fill="#EB9BAE"/>
        <circle cx="-23" cy="-8" r="22" fill="#DF788E"/>
        <circle cx="0" cy="0" r="15" fill="#C44D67"/>
        <circle cx="0" cy="0" r="7" fill="#FCE7A2"/>
      </g>

      <!-- Upper Peach Blossom -->
      <g transform="translate(114, 48) scale(0.75)">
        <circle cx="0" cy="-20" r="18" fill="#F4B7B0"/>
        <circle cx="19" cy="-6" r="18" fill="#F9D1CB"/>
        <circle cx="12" cy="16" r="18" fill="#F4B7B0"/>
        <circle cx="-12" cy="16" r="18" fill="#F9D1CB"/>
        <circle cx="-19" cy="-6" r="18" fill="#F4B7B0"/>
        <circle cx="0" cy="0" r="9" fill="#D4AF37"/>
      </g>

      <!-- Lower Ivory Flower -->
      <g transform="translate(46, 304) scale(0.85)">
        <circle cx="0" cy="-18" r="16" fill="#FCEAE8"/>
        <circle cx="17" cy="-5" r="16" fill="#F5CED5"/>
        <circle cx="11" cy="14" r="16" fill="#FCEAE8"/>
        <circle cx="-11" cy="14" r="16" fill="#F5CED5"/>
        <circle cx="-17" cy="-5" r="16" fill="#FCEAE8"/>
        <circle cx="0" cy="0" r="8" fill="#DFAD46"/>
      </g>
    </svg>
  `;

  const rightFlower = document.createElement("div");
  rightFlower.className = "bloomera-side-flower bloomera-side-flower--right";
  rightFlower.setAttribute("aria-hidden", "true");
  rightFlower.innerHTML = `
    <svg viewBox="0 0 240 420" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M222 30C194 140 198 245 128 378" stroke="#5A8F6B" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M196 155C226 180 224 214 192 206C174 202 176 168 196 155Z" fill="#77A886" fill-opacity="0.72"/>
      <path d="M166 244C134 256 122 230 148 208C164 194 178 222 166 244Z" fill="#5A8F6B" fill-opacity="0.7"/>
      <path d="M178 310C210 328 206 360 174 352C154 346 156 318 178 310Z" fill="#88B696" fill-opacity="0.75"/>

      <!-- Large Peony Bloom -->
      <g transform="translate(152, 286)">
        <circle cx="0" cy="-24" r="22" fill="#E37C92"/>
        <circle cx="23" cy="-8" r="22" fill="#F0A5B5"/>
        <circle cx="14" cy="19" r="22" fill="#D4667E"/>
        <circle cx="-14" cy="19" r="22" fill="#F0A5B5"/>
        <circle cx="-23" cy="-8" r="22" fill="#E37C92"/>
        <circle cx="0" cy="0" r="14" fill="#C44D67"/>
        <circle cx="0" cy="0" r="7" fill="#FCE7A2"/>
      </g>

      <!-- Upper Cream Blossom -->
      <g transform="translate(192, 116) scale(0.85)">
        <circle cx="0" cy="-18" r="16" fill="#FCEAE8"/>
        <circle cx="17" cy="-5" r="16" fill="#F5CED5"/>
        <circle cx="11" cy="14" r="16" fill="#FCEAE8"/>
        <circle cx="-11" cy="14" r="16" fill="#F5CED5"/>
        <circle cx="-17" cy="-5" r="16" fill="#FCEAE8"/>
        <circle cx="0" cy="0" r="8" fill="#DFAD46"/>
      </g>

      <!-- Lower Blush Bud -->
      <g transform="translate(126, 372) scale(0.72)">
        <circle cx="0" cy="-20" r="18" fill="#F4B7B0"/>
        <circle cx="19" cy="-6" r="18" fill="#F9D1CB"/>
        <circle cx="12" cy="16" r="18" fill="#F4B7B0"/>
        <circle cx="-12" cy="16" r="18" fill="#F9D1CB"/>
        <circle cx="-19" cy="-6" r="18" fill="#F4B7B0"/>
        <circle cx="0" cy="0" r="9" fill="#D4AF37"/>
      </g>
    </svg>
  `;

  document.body.appendChild(leftFlower);
  document.body.appendChild(rightFlower);

  // Floating Pastel Petals & Little Flowers on Light Canvas
  const canvas = document.createElement("canvas");
  canvas.className = "bloomera-ambient-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  resize();

  const colors = [
    "rgba(219, 112, 136, 0.45)",
    "rgba(238, 158, 174, 0.42)",
    "rgba(212, 165, 72, 0.34)",
    "rgba(112, 164, 128, 0.34)"
  ];

  const blooms = Array.from({ length: 26 }, (_, idx) => ({
    x: Math.random(),
    y: Math.random(),
    size: 5 + Math.random() * 7.5,
    vy: 0.00022 + Math.random() * 0.00032,
    vx: (Math.random() - 0.5) * 0.00018,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.015,
    sway: Math.random() * Math.PI * 2,
    isFlower: idx % 3 === 0,
    color: colors[idx % colors.length]
  }));

  function drawItem(item, now) {
    const px = item.x * width + Math.sin(now * 0.001 + item.sway) * 16;
    const py = item.y * height;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(item.angle);
    ctx.fillStyle = item.color;

    if (item.isFlower) {
      for (let i = 0; i < 5; i += 1) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(
          Math.cos(a) * item.size * 0.55,
          Math.sin(a) * item.size * 0.55,
          item.size * 0.48,
          item.size * 0.34,
          a,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, item.size * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(212, 175, 55, 0.72)";
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -item.size);
      ctx.bezierCurveTo(item.size * 0.8, -item.size * 0.45, item.size * 0.7, item.size * 0.65, 0, item.size);
      ctx.bezierCurveTo(-item.size * 0.7, item.size * 0.65, -item.size * 0.8, -item.size * 0.45, 0, -item.size);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  function frame(now) {
    ctx.clearRect(0, 0, width, height);

    blooms.forEach((item) => {
      if (!prefersReducedMotion) {
        item.x += item.vx;
        item.y += item.vy;
        item.angle += item.spin;
        if (item.y > 1.08) {
          item.y = -0.06;
          item.x = Math.random();
        }
      }
      drawItem(item, now);
    });

    if (!prefersReducedMotion) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
});
