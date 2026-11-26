// NusaData charts — small canvas helpers, no library. Every chart draws its own
// axes, labels and values, and shows the exact value under the pointer.

const INK = "#16302e";
const SOFT = "#5c7a76";
const TEAL = "#0e6b62";
const AMBER = "#e8a317";
const ROSE = "#b34a3a";
const GRID = "#e8e2d4";

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  return { ctx, width, height };
}

function axes(ctx, x0, y0, x1, y1, ticks) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = SOFT;
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (const t of ticks) {
    const y = y0 + ((y1 - y0) * (t.max - t.value)) / (t.max - t.min);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(t.label, x0 - 8, y);
  }
  ctx.strokeStyle = "#c9c2b0";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0, y1);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = Math.pow(10, Math.floor(Math.log10(span / count)));
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out = [];
  for (let v = lo; v <= hi + 1e-9; v += step) out.push(v);
  return { lo, hi, values: out };
}

function attachTip(canvas, points) {
  // points: [{x, y, label}] in CSS pixels; a small tooltip follows the pointer.
  canvas.addEventListener("mousemove", (ev) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const my = ev.clientY - rect.top;
    let best = null;
    let bestD = 28;
    for (const p of points) {
      const d = Math.hypot(p.x - mx, p.y - my);
      if (d < bestD) { best = p; bestD = d; }
    }
    let tip = canvas.parentElement.querySelector(".chart-tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "chart-tip";
      tip.style.cssText = "position:absolute;background:#16302e;color:#fff;font-size:12px;padding:4px 8px;border-radius:6px;pointer-events:none;white-space:nowrap;z-index:5";
      canvas.parentElement.style.position = "relative";
      canvas.parentElement.appendChild(tip);
    }
    if (best) {
      tip.textContent = best.label;
      tip.style.display = "block";
      tip.style.left = Math.min(best.x + 10, rect.width - 130) + "px";
      tip.style.top = Math.max(best.y - 28, 0) + "px";
    } else {
      tip.style.display = "none";
    }
  });
  canvas.addEventListener("mouseleave", () => {
    const tip = canvas.parentElement.querySelector(".chart-tip");
    if (tip) tip.style.display = "none";
  });
}

export function drawLine(canvas, series, opts) {
  const { ctx, width, height } = setup(canvas, 260);
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const x0 = padL, x1 = width - padR, y0 = padT, y1 = height - padB;
  const values = series.map((s) => s.value);
  let min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  const ticks = niceTicks(min, max, 4).values.map((v) => ({
    value: v, min, max, label: opts.format(v),
  }));
  axes(ctx, x0, y0, x1, y1, ticks);
  const px = (i) => x0 + ((x1 - x0) * i) / (series.length - 1);
  const py = (v) => y0 + ((y1 - y0) * (max - v)) / (max - min);
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((s, i) => { i === 0 ? ctx.moveTo(px(i), py(s.value)) : ctx.lineTo(px(i), py(s.value)); });
  ctx.stroke();
  const points = [];
  series.forEach((s, i) => {
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.arc(px(i), py(s.value), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = SOFT;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(s.label ?? String(s.year), px(i), y1 + 8);
    points.push({ x: px(i), y: py(s.value), label: `${s.label ?? s.year}: ${opts.format(s.value)}` });
  });
  attachTip(canvas, points);
}

export function drawBars(canvas, series, opts) {
  const { ctx, width, height } = setup(canvas, 260);
  const padL = 52, padR = 14, padT = 14, padB = 28;
  const x0 = padL, x1 = width - padR, y0 = padT, y1 = height - padB;
  const values = series.map((s) => s.value);
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const ticks = niceTicks(min, max, 4).values.map((v) => ({ value: v, min, max, label: opts.format(v) }));
  axes(ctx, x0, y0, x1, y1, ticks);
  const slot = (x1 - x0) / series.length;
  const barW = Math.min(56, slot * 0.6);
  const py = (v) => y0 + ((y1 - y0) * (max - v)) / (max - min);
  const zeroY = py(0);
  const points = [];
  series.forEach((s, i) => {
    const cx = x0 + slot * (i + 0.5);
    const y = py(s.value);
    ctx.fillStyle = s.value < 0 ? ROSE : (opts.color ? opts.color(i) : TEAL);
    ctx.fillRect(cx - barW / 2, Math.min(y, zeroY), barW, Math.abs(zeroY - y));
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    if (s.value < 0) {
      // Negative bar hangs below zero: label it just above the zero line.
      ctx.textBaseline = "bottom";
      ctx.fillText(opts.format(s.value), cx, zeroY - 5);
    } else {
      ctx.textBaseline = "bottom";
      ctx.fillText(opts.format(s.value), cx, y - 5);
    }
    ctx.fillStyle = SOFT;
    ctx.textBaseline = "top";
    ctx.fillText(s.label ?? String(s.year), cx, y1 + 8);
    points.push({ x: cx, y, label: `${s.label ?? s.year}: ${opts.format(s.value)}` });
  });
  attachTip(canvas, points);
}

export function drawHbars(canvas, rows, opts) {
  const rowH = 34;
  const { ctx, width, height } = setup(canvas, rows.length * rowH + 44);
  const padL = 190, padR = 56, padT = 10;
  const max = Math.max(...rows.map((r) => r.value));
  const x0 = padL, x1 = width - padR;
  const points = [];
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = ((x1 - x0) * r.value) / max;
    ctx.fillStyle = i === 0 ? AMBER : TEAL;
    ctx.fillRect(x0, y + 4, w, 18);
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(r.label, x0 - 10, y + 13);
    ctx.textAlign = "left";
    ctx.fillText(opts.format(r.value), x0 + w + 8, y + 13);
    points.push({ x: x0 + w / 2, y: y + 13, label: `${r.label}: ${opts.format(r.value)}` });
  });
  attachTip(canvas, points);
}
