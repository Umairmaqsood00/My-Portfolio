import { figures, type Figure, type Star } from "./constellations";

const turn = Math.PI * 2;
const dustCount = 1800;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Reuse soft sprites instead of blurring hundreds of separate paths on each frame.
function sprite(color: string, flare = false) {
  const image = document.createElement("canvas");
  image.width = image.height = 128;
  const ctx = image.getContext("2d")!;
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, "#fff");
  glow.addColorStop(0.08, color + "e0");
  glow.addColorStop(0.28, color + "4a");
  glow.addColorStop(1, color + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  if (flare) {
    ctx.translate(64, 64);
    ctx.fillStyle = "#ffffffde";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(0, -5, 0, -62);
      ctx.quadraticCurveTo(0, -5, 4, 0);
      ctx.fill();
      ctx.rotate(Math.PI / 2);
    }
  }
  return image;
}

function sampleFigure(figure: Figure, count: number, random: () => number) {
  const edges = new Set<string>();
  const links: [number, number][] = [];
  function connect(a: number, b: number) {
    const key = [Math.min(a,b), Math.max(a,b)].join("-");
    if (edges.has(key)) return;
    edges.add(key);
    links.push([a,b]);
  }

  for (const [a,b,c] of figure.faces) {
    connect(a,b);
    connect(b,c);
    connect(c,a);
  }
  for (const line of figure.lines) {
    line.slice(1).forEach((index, i) => connect(line[i], index));
  }

  // Barycentric weights keep the dust attached to each moving triangular facet.
  const dust = Array.from({ length: count }, () => {
    const [a,b,c] = figure.faces[Math.floor(random() * figure.faces.length)];
    const u = Math.sqrt(random());
    const v = random();
    return { a, b, c, wa: 1 - u, wb: u * (1 - v), wc: u * v };
  });
  return { ...figure, links, dust };
}

export function mountConstellation(canvas: HTMLCanvasElement, initiallyPaused: boolean, onChange: (shape: number) => void) {
  const ctx = canvas.getContext("2d")!;
  const button = canvas.parentElement!;
  let seed = 1024;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const ice = sprite("#82d7ff");
  const mint = sprite("#b4ff47");
  const flare = sprite("#c6eeff", true);
  const spark = sprite("#ccff78", true);
  const shapes = figures.map(figure => sampleFigure(figure, dustCount, random));
  const size = Math.max(...shapes.map(s => s.stars.length));
  const points = Array.from({ length: size }, () => ({ x: 0, y: 0, scale: 1, light: 0 }));
  const space = Array.from({ length: 620 }, () => ({
    x: random() * 600, y: random() * 600, z: random(), phase: random() * turn,
  }));
  const particles = Array.from({ length: dustCount }, () => ({
    phase: random() * turn, offset: random() - 0.5, speed: random(), angle: random() * turn,
  }));

  let paused = initiallyPaused;
  let visible = false;
  let previous = 0;
  let time = 0;
  let frame = 0;
  let current = 0;
  let from = 0;
  let pendingShape = 0;
  let change = 1;
  let pulse = 1;
  const origin = { x: 300, y: 280 };
  const pointer = { x: 300, y: 280, active: false };
  let yaw = 0;
  let pitch = 0;
  let sampleTime = 0;
  let sampleFrames = 0;
  let detail = 1;

  function shine(image: HTMLCanvasElement, x: number, y: number, radius: number, opacity: number) {
    ctx.globalAlpha = clamp(opacity);
    ctx.drawImage(image, x - radius, y - radius, radius * 2, radius * 2);
  }

  function sky() {
    for (let i = 0; i < space.length * detail; i++) {
      const s = space[i];
      const x = s.x + (yaw * 110 + Math.sin(time * 0.24 + s.phase) * 9) * s.z;
      const y = s.y + (pitch * 110 + Math.cos(time * 0.3 + s.phase) * 8) * s.z;
      const fade = clamp((302 - Math.hypot(x - 300, y - 280)) / 72);
      if (!fade) continue;
      const alpha = fade * (0.48 + Math.sin(s.phase + time * 1.4) * 0.32);
      if (s.z > 0.96) shine(flare, x, y, 6, alpha);
      ctx.globalAlpha = alpha;
      ctx.fillRect(x, y, 0.45 + s.z, 0.45 + s.z);
    }
  }

  function pose(star: Star, shape: number) {
    let [x, y, z] = star;
    x -= 300;
    y -= 280;
    if (shape === 0) {
      const angle = 0.23 + 0.33 * Math.sin(time * 1.85 + y * 0.004);
      z += Math.abs(x) * Math.sin(angle);
      x *= Math.cos(angle);
    } else if (shape === 1) {
      y += Math.sin(x * 0.012 - time * 2.2) * (10 + x * 0.068);
    } else {
      const lift = clamp((x + 20) / 200) * clamp((20 - y) / 100);
      z += 86 * lift * Math.sin(time * 3.7);
      y += 29 * lift * Math.cos(time * 3.7);
    }
    return { x, y, z };
  }

  function project() {
    const angle = yaw + Math.sin(time * 0.55) * 0.14;
    const tilt = pitch + Math.cos(time * 0.75) * 0.09;
    const roll = Math.sin(time * 0.58) * 0.09 - 0.1;
    const morph = change * change * (3 - 2 * change);
    const spread = Math.sin(Math.PI * change);
    const start = shapes[from].stars;
    const end = shapes[current].stars;
    points.forEach((p, i) => {
      const a = pose(start[i % start.length], from);
      const b = pose(end[i % end.length], current);
      const { phase, speed } = particles[i];
      const x = mix(a.x, b.x, morph) + spread * Math.cos(phase + change * 3) * 112;
      const y = mix(a.y, b.y, morph) + spread * Math.sin(phase + change * 3) * 112;
      const z = mix(a.z, b.z, morph) + spread * (speed - 0.5) * 340;
      const rx = x * Math.cos(angle) + z * Math.sin(angle);
      const rz = z * Math.cos(angle) - x * Math.sin(angle);
      const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
      p.scale = 850 / (960 - rz * Math.cos(tilt) - y * Math.sin(tilt));
      p.x = 300 + (rx * Math.cos(roll) - ry * Math.sin(roll)) * p.scale;
      p.y = 278 + (ry * Math.cos(roll) + rx * Math.sin(roll)) * p.scale + Math.sin(time * 1.5) * 8;
      const distance = Math.hypot(pointer.x - p.x, pointer.y - p.y);
      const attraction = pointer.active ? clamp(1 - distance / 115) : 0;
      p.x += (pointer.x - p.x) * attraction * 0.42;
      p.y += (pointer.y - p.y) * attraction * 0.42;
      const radius = Math.hypot(p.x - origin.x, p.y - origin.y);
      const wave = pulse < 1 ? clamp(1 - Math.abs(radius - pulse * 620) / 76) : 0;
      p.x += (p.x - origin.x) * wave * 26 / (radius + 1);
      p.y += (p.y - origin.y) * wave * 26 / (radius + 1);
      p.light = Math.min(1, wave * 0.8 + attraction * 0.62);
    });
  }

  function constellation() {
    const shape = shapes[change < 0.5 ? from : current];
    const strength = Math.abs(2 * change - 1) ** 2;
    ctx.fillStyle = "#85cbff";
    for (const [a,b,c] of shape.faces) {
      ctx.beginPath();
      ctx.moveTo(points[a].x, points[a].y);
      ctx.lineTo(points[b].x, points[b].y);
      ctx.lineTo(points[c].x, points[c].y);
      ctx.globalAlpha = strength * (0.025 + 0.065 * particles[a].speed);
      ctx.fill();
    }
    ctx.fillStyle = "#e4faff";
    for (let i = 0; i < dustCount * detail; i++) {
      const start = shapes[from].dust[i];
      const end = shapes[current].dust[i];
      const particle = particles[i];
      const drift = 5 + 110 * (1 - strength) * particle.speed;
      let x = locationOnFacet(end, "x");
      let y = locationOnFacet(end, "y");
      if (change < 1) {
        x = mix(locationOnFacet(start, "x"), x, change);
        y = mix(locationOnFacet(start, "y"), y, change);
      }
      x += Math.cos(particle.angle + time) * drift;
      y += Math.sin(particle.angle + time) * drift;
      const light = (0.55 + 0.4 * Math.sin(time * 2 + particle.phase)) * particle.speed;
      if (i % 12 === 0) shine(i % 36 === 0 ? mint : ice, x, y, 20 + particle.offset * 25, light * 0.25);
      const width = (0.55 + particle.speed * 0.85) / Math.sqrt(detail);
      ctx.globalAlpha = light * 0.85;
      ctx.fillRect(x, y, width, width);
    }

    for (const [a,b] of shape.links) {
      const start = points[a];
      const end = points[b];
      const light = Math.max(start.light, end.light);
      ctx.strokeStyle = light > 0.3 ? "#cfff91" : "#b9e6ff";
      ctx.globalAlpha = clamp(strength * (0.3 + 0.29 * Math.sin(time + a + b) + light));
      ctx.lineWidth = 0.95 + light;
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
      const t = (time * 0.34 + particles[a + b].phase) % 1;
      if ((a+b) % 4 === 0) shine(ice, mix(start.x,end.x,t), mix(start.y,end.y,t), 5, strength * 0.85);
    }

    for (let i = 0; i < shape.stars.length; i++) {
      const p = points[i];
      const major = i % 5 === 0 || i % 7 === 3;
      const radius = (major ? 3.5 : 1.85) * p.scale * (1 + 0.2 * Math.sin(time * 2 + i) + p.light);
      const green = i % 3 === 0 || p.light > 0.28;
      shine(green ? mint : ice, p.x, p.y, radius * 11, 0.48);
      shine(green ? spark : flare, p.x, p.y, radius * (major ? 8 : 5), 1);
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius * 0.72, 0, turn);
      ctx.fill();
    }
  }

  function locationOnFacet(sample: typeof shapes[number]["dust"][number], axis: "x" | "y") {
    const { a, b, c, wa, wb, wc } = sample;
    return points[a][axis] * wa + points[b][axis] * wb + points[c][axis] * wc;
  }

  function burst() {
    if (pulse >= 1) return;
    const fade = (1 - pulse) ** 2;
    shine(mint, origin.x, origin.y, 115 * (pulse + 0.35), fade);
    ctx.strokeStyle = "#dbffbd";
    ctx.globalAlpha = fade * 0.65;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, pulse * 620, 0, turn);
    ctx.stroke();
    for (let i = 0; i < 90; i++) {
      const { angle, speed } = particles[i];
      const r = (1 - fade) * (70 + 230 * speed);
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const x = origin.x + dx * r;
      const y = origin.y + dy * r;
      ctx.globalAlpha = fade;
      ctx.lineWidth = speed + 0.45;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - dx * 23 * fade, y - dy * 23 * fade);
      ctx.stroke();
      shine(i % 2 ? ice : mint, x, y, 9, fade);
    }
  }

  function draw(now: number) {
    if (!visible || document.hidden) return;
    const dt = previous ? Math.min(0.06, (now - previous) / 1000) : 0;
    previous = now;
    // Reduce only background detail when rendering struggles for a sustained interval.
    if (dt > 0 && detail > 0.4) {
      sampleTime += dt;
      sampleFrames++;
      if (sampleTime >= 2) {
        if (sampleFrames / sampleTime < 50) detail = Math.max(0.4, detail - 0.3);
        sampleTime = 0;
        sampleFrames = 0;
      }
    }
    if (!paused) time += dt;
    if (pendingShape !== current && (paused || change === 1)) {
      from = current;
      current = pendingShape;
      change = 0;
      onChange(current);
    }
    change = paused ? 1 : clamp(change + dt / (pendingShape === current ? 1.25 : 0.4));
    pulse = paused ? 1 : clamp(pulse + dt / 1.12);
    const easing = 1 - Math.exp(-dt * 6);
    yaw += ((pointer.active ? (pointer.x - 300) / 790 : 0) - yaw) * easing;
    pitch += ((pointer.active ? (pointer.y - 280) / 860 : 0) - pitch) * easing;
    ctx.clearRect(0, 0, 600, 600);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#d8f4ff";
    sky();
    project();
    constellation();
    burst();
    if (!paused) frame = requestAnimationFrame(draw);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    previous = 0;
    draw(performance.now());
  }

  function resize() {
    const resolution = Math.min(1120, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    canvas.width = canvas.height = resolution;
    ctx.setTransform(resolution / 600, 0, 0, resolution / 600, 0, 0);
    refresh();
  }

  function position(event: MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * 600 / rect.width,
      y: (event.clientY - rect.top) * 600 / rect.height,
    };
  }

  function move(event: PointerEvent) {
    if (!paused && event.pointerType !== "touch") Object.assign(pointer, position(event), { active: true });
  }

  function leave() {
    pointer.active = false;
  }

  function transform(event: MouseEvent) {
    Object.assign(origin, event.detail ? position(event) : { x: 300, y: 280 });
    pulse = 0;
    pendingShape = (pendingShape + 1) % shapes.length;
    refresh();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  const sizing = new ResizeObserver(resize);
  resize();
  sizing.observe(canvas);
  observer.observe(canvas);
  button.addEventListener("pointermove", move);
  button.addEventListener("pointerleave", leave);
  button.addEventListener("click", transform);
  document.addEventListener("visibilitychange", refresh);

  return {
    setPaused(value: boolean) {
      paused = value;
      leave();
      refresh();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizing.disconnect();
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerleave", leave);
      button.removeEventListener("click", transform);
      document.removeEventListener("visibilitychange", refresh);
    },
  };
}
