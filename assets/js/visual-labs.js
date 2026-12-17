window.ApexVisualLabs = {
  init(labType, container) {
    if (!container) return;
    const configs = {
      quadratic: {
        title: "Parabola & Location of Roots Lab",
        sliders: [
          { id: "a", label: "a (x² coeff)", min: -3, max: 3, step: 0.25, val: 1 },
          { id: "b", label: "b (x coeff)", min: -8, max: 8, step: 0.5, val: -4 },
          { id: "c", label: "c (constant)", min: -8, max: 8, step: 0.5, val: 3 },
          { id: "k", label: "Reference point k", min: -5, max: 5, step: 0.5, val: 0 }
        ],
        draw(ctx, w, h, v, readout) {
          const a = v.a === 0 ? 0.01 : v.a, b = v.b, c = v.c, k = v.k;
          const scale = 28, cx = w / 2, cy = h / 2;
          drawAxes(ctx, w, h, cx, cy, scale);
          // Plot parabola
          ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 2.5; ctx.beginPath();
          for (let px = 0; px <= w; px += 2) {
            const x = (px - cx) / scale;
            const y = a * x * x + b * x + c;
            const py = cy - y * scale;
            if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Reference line x = k
          const kx = cx + k * scale;
          ctx.strokeStyle = "#d97706"; ctx.setLineDash([5, 5]); ctx.beginPath();
          ctx.moveTo(kx, 0); ctx.lineTo(kx, h); ctx.stroke(); ctx.setLineDash([]);
          const D = b * b - 4 * a * c;
          const vx = -b / (2 * a), fk = a * k * k + b * k + c;
          readout.innerHTML = `<strong>f(x) = ${a}x² + (${b})x + (${c})</strong><br>
            Discriminant D = ${D.toFixed(2)} | Vertex x = ${vx.toFixed(2)} | a·f(k) = ${(a * fk).toFixed(2)}`;
        }
      },
      "straight-lines": {
        title: "Two-Line Intersection & Angle Lab",
        sliders: [
          { id: "m1", label: "Slope m₁", min: -4, max: 4, step: 0.25, val: 1 },
          { id: "c1", label: "Intercept c₁", min: -5, max: 5, step: 0.5, val: 0 },
          { id: "m2", label: "Slope m₂", min: -4, max: 4, step: 0.25, val: -0.5 },
          { id: "c2", label: "Intercept c₂", min: -5, max: 5, step: 0.5, val: 2 }
        ],
        draw(ctx, w, h, v, readout) {
          const scale = 30, cx = w / 2, cy = h / 2;
          drawAxes(ctx, w, h, cx, cy, scale);
          const plotLine = (m, c, color) => {
            ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
            const x1 = -cx / scale, x2 = (w - cx) / scale;
            ctx.moveTo(0, cy - (m * x1 + c) * scale);
            ctx.lineTo(w, cy - (m * x2 + c) * scale);
            ctx.stroke();
          };
          plotLine(v.m1, v.c1, "#4f46e5");
          plotLine(v.m2, v.c2, "#16a34a");
          const denom = 1 + v.m1 * v.m2;
          const angle = Math.abs(denom) < 1e-6 ? 90 : (Math.atan(Math.abs((v.m1 - v.m2) / denom)) * 180 / Math.PI);
          readout.innerHTML = `<strong>L₁: y = ${v.m1}x + ${v.c1}</strong> | <strong>L₂: y = ${v.m2}x + ${v.c2}</strong><br>
            Acute angle θ = ${angle.toFixed(1)}° ${Math.abs(v.m1 * v.m2 + 1) < 0.05 ? "(Perpendicular!)" : ""}`;
        }
      },
      circles: {
        title: "Circle & Line Tangency Lab",
        sliders: [
          { id: "r", label: "Radius r", min: 1, max: 5, step: 0.25, val: 3 },
          { id: "m", label: "Line slope m", min: -3, max: 3, step: 0.25, val: 1 },
          { id: "c", label: "Line intercept c", min: -6, max: 6, step: 0.25, val: 4.25 }
        ],
        draw(ctx, w, h, v, readout) {
          const scale = 30, cx = w / 2, cy = h / 2;
          drawAxes(ctx, w, h, cx, cy, scale);
          ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(cx, cy, v.r * scale, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2; ctx.beginPath();
          const x1 = -cx / scale, x2 = (w - cx) / scale;
          ctx.moveTo(0, cy - (v.m * x1 + v.c) * scale);
          ctx.lineTo(w, cy - (v.m * x2 + v.c) * scale);
          ctx.stroke();
          const p = Math.abs(v.c) / Math.sqrt(1 + v.m * v.m);
          const status = Math.abs(p - v.r) < 0.12 ? "TANGENT (p ≈ r)" : (p < v.r ? "SECANT (p < r)" : "EXTERNAL (p > r)");
          readout.innerHTML = `<strong>x² + y² = ${(v.r*v.r).toFixed(2)}</strong> | <strong>y = ${v.m}x + ${v.c}</strong><br>
            Perpendicular distance p = ${p.toFixed(2)} vs r = ${v.r.toFixed(2)} → <strong>${status}</strong>`;
        }
      },
      parabola: {
        title: "Parabola y² = 4ax & Parametric Tangent Lab",
        sliders: [
          { id: "a", label: "Focus a", min: 0.5, max: 3, step: 0.25, val: 1.5 },
          { id: "t", label: "Parameter t", min: -2.5, max: 2.5, step: 0.1, val: 1 }
        ],
        draw(ctx, w, h, v, readout) {
          const scale = 28, cx = w / 2 - 40, cy = h / 2;
          drawAxes(ctx, w, h, cx, cy, scale);
          ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 2.5; ctx.beginPath();
          for (let py = 0; py <= h; py += 2) {
            const y = (cy - py) / scale;
            const x = (y * y) / (4 * v.a);
            const px = cx + x * scale;
            if (py === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Focus
          ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(cx + v.a * scale, cy, 4, 0, Math.PI * 2); ctx.fill();
          // Point P(at^2, 2at) & Tangent ty = x + at^2
          const px0 = v.a * v.t * v.t, py0 = 2 * v.a * v.t;
          ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(cx + px0 * scale, cy - py0 * scale, 5, 0, Math.PI * 2); ctx.fill();
          if (Math.abs(v.t) > 0.05) {
            ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2; ctx.beginPath();
            const x1 = -cx / scale, x2 = (w - cx) / scale;
            ctx.moveTo(0, cy - ((x1 + v.a * v.t * v.t) / v.t) * scale);
            ctx.lineTo(w, cy - ((x2 + v.a * v.t * v.t) / v.t) * scale);
            ctx.stroke();
          }
          readout.innerHTML = `<strong>Focus S(${v.a}, 0)</strong> | <strong>P(${px0.toFixed(2)}, ${py0.toFixed(2)})</strong><br>
            Tangent: ${v.t}y = x + ${(v.a * v.t * v.t).toFixed(2)}`;
        }
      },
      ellipse: {
        title: "Ellipse & Auxiliary Circle Lab",
        sliders: [
          { id: "a", label: "Semi-major a", min: 2, max: 5, step: 0.25, val: 4 },
          { id: "b", label: "Semi-minor b", min: 1, max: 4.5, step: 0.25, val: 2.5 }
        ],
        draw(ctx, w, h, v, readout) {
          const scale = 30, cx = w / 2, cy = h / 2;
          const a = Math.max(v.a, v.b), b = Math.min(v.a, v.b);
          drawAxes(ctx, w, h, cx, cy, scale);
          // Auxiliary circle
          ctx.strokeStyle = "#cbd5e1"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(cx, cy, a * scale, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          // Ellipse
          ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(cx, cy, a * scale, b * scale, 0, 0, Math.PI * 2); ctx.stroke();
          const e = Math.sqrt(1 - (b * b) / (a * a));
          const c = a * e;
          ctx.fillStyle = "#dc2626";
          ctx.beginPath(); ctx.arc(cx + c * scale, cy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(cx - c * scale, cy, 4, 0, Math.PI * 2); ctx.fill();
          readout.innerHTML = `<strong>a = ${a}, b = ${b}</strong> | Eccentricity e = ${e.toFixed(3)}<br>
            Foci: (±${c.toFixed(2)}, 0) | Latus Rectum = ${(2 * b * b / a).toFixed(2)}`;
        }
      },
      hyperbola: {
        title: "Hyperbola & Asymptotes Lab",
        sliders: [
          { id: "a", label: "Transverse a", min: 1, max: 4, step: 0.25, val: 2 },
          { id: "b", label: "Conjugate b", min: 1, max: 4, step: 0.25, val: 1.5 }
        ],
        draw(ctx, w, h, v, readout) {
          const scale = 28, cx = w / 2, cy = h / 2;
          drawAxes(ctx, w, h, cx, cy, scale);
          // Asymptotes y = ±(b/a)x
          ctx.strokeStyle = "#d97706"; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.5;
          const m = v.b / v.a;
          const x1 = -cx / scale, x2 = (w - cx) / scale;
          [m, -m].forEach(sl => {
            ctx.beginPath();
            ctx.moveTo(0, cy - sl * x1 * scale);
            ctx.lineTo(w, cy - sl * x2 * scale);
            ctx.stroke();
          });
          ctx.setLineDash([]);
          // Hyperbola branches
          ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 2.5;
          [1, -1].forEach(sign => {
            ctx.beginPath();
            let first = true;
            for (let t = -2.2; t <= 2.2; t += 0.05) {
              const x = sign * v.a * Math.cosh(t);
              const y = v.b * Math.sinh(t);
              const px = cx + x * scale, py = cy - y * scale;
              if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
            }
            ctx.stroke();
          });
          const e = Math.sqrt(1 + (v.b * v.b) / (v.a * v.a));
          readout.innerHTML = `<strong>x²/${(v.a*v.a).toFixed(2)} − y²/${(v.b*v.b).toFixed(2)} = 1</strong><br>
            Eccentricity e = ${e.toFixed(3)} | Asymptotes: y = ±${(v.b/v.a).toFixed(2)}x`;
        }
      }
    };

    const cfg = configs[labType];
    if (!cfg) return;

    container.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:14px;">Interactive Lab: ${cfg.title}</h3>
        <div class="lab-wrap">
          <canvas class="lab-canvas" width="560" height="360"></canvas>
          <div>
            <div class="sliders-host"></div>
            <div class="lab-readout"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const slidersHost = container.querySelector(".sliders-host");
    const readout = container.querySelector(".lab-readout");
    const vals = {};

    cfg.sliders.forEach(s => {
      vals[s.id] = s.val;
      const row = document.createElement("div");
      row.className = "slider-row";
      row.innerHTML = `<label><span>${s.label}</span><span id="val-${s.id}">${s.val}</span></label>
        <input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.val}">`;
      const input = row.querySelector("input");
      input.addEventListener("input", () => {
        vals[s.id] = parseFloat(input.value);
        row.querySelector(`#val-${s.id}`).textContent = vals[s.id];
        redraw();
      });
      slidersHost.appendChild(row);
    });

    function drawAxes(c, w, h, cx, cy, scale) {
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "#f1f5f9"; c.lineWidth = 1;
      for (let x = cx % scale; x < w; x += scale) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      for (let y = cy % scale; y < h; y += scale) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.strokeStyle = "#94a3b8"; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(0, cy); c.lineTo(w, cy); c.stroke();
      c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx, h); c.stroke();
    }

    function redraw() { cfg.draw(ctx, canvas.width, canvas.height, vals, readout); }
    redraw();
  }
};
