import * as THREE from "three";

// Procedural, seeded canvas textures: give flat primitives the painted detail
// of the Ricks Clips sets without downloading anything. Same seed → same
// pixels, so renders are deterministic. Cached per name.

const cache = new Map<string, THREE.Texture>();

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const make = (
  name: string,
  size: number,
  draw: (g: CanvasRenderingContext2D, r: () => number, s: number) => void,
  repeat: [number, number] = [1, 1],
  color = true,
): THREE.Texture => {
  const key = `${name}:${repeat.join("x")}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  draw(g, rng(name.length * 977 + size), size);
  const tex = new THREE.CanvasTexture(c);
  if (color) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
};

const shade = (hex: string, k: number) => {
  const c = new THREE.Color(hex);
  c.multiplyScalar(k);
  return `#${c.getHexString()}`;
};

const speckle = (g: CanvasRenderingContext2D, r: () => number, s: number, n: number, alpha: number) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = r() > 0.5 ? `rgba(0,0,0,${alpha * r()})` : `rgba(255,255,255,${alpha * r()})`;
    const w = 1 + r() * 3;
    g.fillRect(r() * s, r() * s, w, w);
  }
};

export const plaster = (base: string, repeat: [number, number] = [1, 1]) =>
  make(`plaster-${base}`, 256, (g, r, s) => {
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) {
      const grad = g.createRadialGradient(r() * s, r() * s, 0, r() * s, r() * s, 20 + r() * 60);
      grad.addColorStop(0, `rgba(90,60,40,${0.05 + r() * 0.06})`);
      grad.addColorStop(1, "rgba(90,60,40,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
    }
    speckle(g, r, s, 2500, 0.12);
    // dark timber frame along the edges
    g.fillStyle = "#3d2a1d";
    g.fillRect(0, 0, s, 10);
    g.fillRect(0, s - 14, s, 14);
    g.fillRect(0, 0, 10, s);
    g.fillRect(s - 10, 0, 10, s);
    g.fillRect(0, s * 0.48, s, 9);
  }, repeat);

export const planks = (base: string, repeat: [number, number] = [1, 1]) =>
  make(`planks-${base}`, 256, (g, r, s) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      g.fillStyle = shade(base, 0.82 + r() * 0.3);
      g.fillRect((i * s) / n, 0, s / n, s);
      g.strokeStyle = "rgba(0,0,0,0.18)";
      for (let k = 0; k < 6; k++) {
        g.beginPath();
        const x = (i * s) / n + r() * (s / n);
        g.moveTo(x, 0);
        g.bezierCurveTo(x + 4, s * 0.3, x - 4, s * 0.6, x + 2, s);
        g.stroke();
      }
      g.fillStyle = "rgba(0,0,0,0.45)";
      g.fillRect((i * s) / n, 0, 2, s);
    }
    speckle(g, r, s, 800, 0.1);
  }, repeat);

export const roofTiles = (base: string, repeat: [number, number] = [1, 1]) =>
  make(`tiles-${base}`, 256, (g, r, s) => {
    g.fillStyle = shade(base, 0.7);
    g.fillRect(0, 0, s, s);
    const rows = 8;
    const cols = 6;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols + 1; x++) {
        const ox = ((y % 2) * s) / cols / 2;
        const cx = (x * s) / cols + ox;
        const cy = (y * s) / rows;
        const grad = g.createLinearGradient(0, cy, 0, cy + s / rows);
        grad.addColorStop(0, shade(base, 1.25 + r() * 0.1));
        grad.addColorStop(1, shade(base, 0.75));
        g.fillStyle = grad;
        g.beginPath();
        g.ellipse(cx, cy + s / rows / 2, s / cols / 2 - 2, s / rows / 2 + 2, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  }, repeat);

export const cobbles = (repeat: [number, number] = [1, 1]) =>
  make("cobbles", 512, (g, r, s) => {
    g.fillStyle = "#6e5846";
    g.fillRect(0, 0, s, s);
    const n = 14;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const cx = ((x + (y % 2) * 0.5) * s) / n + (r() - 0.5) * 8;
        const cy = (y * s) / n + (r() - 0.5) * 8;
        const w = s / n / 2 - 3;
        const tone = 0.85 + r() * 0.35;
        const grad = g.createRadialGradient(cx - w * 0.3, cy - w * 0.3, 1, cx, cy, w * 1.2);
        grad.addColorStop(0, shade("#d2b08a", tone * 1.1));
        grad.addColorStop(1, shade("#9c7a5c", tone));
        g.fillStyle = grad;
        g.beginPath();
        g.ellipse(cx, cy, w, w * (0.75 + r() * 0.2), r() * 3, 0, Math.PI * 2);
        g.fill();
      }
    }
    speckle(g, r, s, 3000, 0.1);
  }, repeat);

export const grass = (base: string, repeat: [number, number] = [1, 1]) =>
  make(`grass-${base}`, 512, (g, r, s) => {
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 60; i++) {
      const grad = g.createRadialGradient(r() * s, r() * s, 0, r() * s, r() * s, 30 + r() * 80);
      const k = r() > 0.5 ? "255,240,180" : "20,40,20";
      grad.addColorStop(0, `rgba(${k},${0.06 + r() * 0.06})`);
      grad.addColorStop(1, `rgba(${k},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
    }
    g.lineWidth = 1.5;
    for (let i = 0; i < 4000; i++) {
      const x = r() * s;
      const y = r() * s;
      g.strokeStyle = r() > 0.5 ? shade(base, 1.35) : shade(base, 0.7);
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (r() - 0.5) * 4, y - 4 - r() * 6);
      g.stroke();
    }
  }, repeat);

export const gravel = (repeat: [number, number] = [1, 1]) =>
  make("gravel", 256, (g, r, s) => {
    g.fillStyle = "#4a4a56";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 1800; i++) {
      g.fillStyle = shade("#8a8a9a", 0.5 + r() * 0.8);
      g.beginPath();
      g.arc(r() * s, r() * s, 1 + r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }, repeat);

export const carriageSide = () =>
  make("carriage", 512, (g, r, s) => {
    // wine-red lacquer panels with gold pinstripes
    g.fillStyle = "#6e1f22";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 6; i++) {
      const x = (i * s) / 6 + 6;
      g.strokeStyle = "#d8b25a";
      g.lineWidth = 3;
      g.strokeRect(x, s * 0.62, s / 6 - 12, s * 0.3);
    }
    g.fillStyle = "#d8b25a";
    g.fillRect(0, s * 0.56, s, 5);
    g.fillRect(0, s * 0.18, s, 4);
    speckle(g, r, s, 1500, 0.08);
  });

// Warm paper window with a wooden lattice
export const shoji = () =>
  make("shoji", 128, (g, _r, s) => {
    const grad = g.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s * 0.7);
    grad.addColorStop(0, "#fff4c8");
    grad.addColorStop(1, "#ffb860");
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
    g.strokeStyle = "#3b2414";
    g.lineWidth = 5;
    g.strokeRect(2, 2, s - 4, s - 4);
    g.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      g.beginPath();
      g.moveTo((i * s) / 4, 0);
      g.lineTo((i * s) / 4, s);
      g.moveTo(0, (i * s) / 4);
      g.lineTo(s, (i * s) / 4);
      g.stroke();
    }
  });

// Soft round glow for suns, moons and lamps (use with additive blending)
export const glow = () =>
  make(
    "glow",
    256,
    (g, _r, s) => {
      const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
    },
    [1, 1],
  );

// A fluffy painted cloud
export const cloud = (seed: number) =>
  make(`cloud-${seed}`, 512, (g, r, s) => {
    for (let i = 0; i < 26; i++) {
      const x = s * (0.18 + r() * 0.64);
      const y = s * (0.42 + (r() - 0.5) * 0.22);
      const rad = s * (0.07 + r() * 0.13);
      const grad = g.createRadialGradient(x, y - rad * 0.3, 0, x, y, rad);
      grad.addColorStop(0, "rgba(255,255,255,0.95)");
      grad.addColorStop(0.7, "rgba(255,255,255,0.6)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, rad, 0, Math.PI * 2);
      g.fill();
    }
  });

export const skyGradient = (stops: [number, string][]) =>
  make(
    `sky-${stops.map((s) => s.join()).join("|")}`,
    512,
    (g, _r, s) => {
      const grad = g.createLinearGradient(0, 0, 0, s);
      for (const [o, col] of stops) grad.addColorStop(o, col);
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
    },
  );

// Fresh snow: soft blue-white drifts with a fine sparkle
export const snow = (repeat: [number, number] = [1, 1]) =>
  make(
    "snow",
    512,
    (g, r, s) => {
      g.fillStyle = "#eef3ff";
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i++) {
        const x = r() * s;
        const y = r() * s;
        const rad = 20 + r() * 90;
        const grad = g.createRadialGradient(x, y, 0, x, y, rad);
        grad.addColorStop(0, `rgba(150,170,220,${0.05 + r() * 0.08})`);
        grad.addColorStop(1, "rgba(150,170,220,0)");
        g.fillStyle = grad;
        g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      for (let i = 0; i < 1600; i++) {
        g.fillStyle = r() > 0.3 ? `rgba(255,255,255,${0.5 + r() * 0.5})` : `rgba(120,140,200,${0.2 * r()})`;
        g.fillRect(r() * s, r() * s, 1 + r() * 1.5, 1 + r() * 1.5);
      }
    },
    repeat,
  );

// Straw thatch for a mountain hut roof
export const thatch = (repeat: [number, number] = [1, 1]) =>
  make(
    "thatch",
    256,
    (g, r, s) => {
      g.fillStyle = "#8a6a3e";
      g.fillRect(0, 0, s, s);
      for (let i = 0; i < 900; i++) {
        const x = r() * s;
        const y = r() * s;
        const l = 10 + r() * 26;
        g.strokeStyle = r() > 0.5 ? shade("#b8945a", 0.8 + r() * 0.4) : shade("#5e4426", 0.8 + r() * 0.4);
        g.lineWidth = 1 + r() * 1.5;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (r() - 0.5) * 4, y + l);
        g.stroke();
      }
      for (let y = 0; y < s; y += s / 4) {
        g.fillStyle = "rgba(40,25,10,0.35)";
        g.fillRect(0, y, s, 3);
      }
    },
    repeat,
  );
