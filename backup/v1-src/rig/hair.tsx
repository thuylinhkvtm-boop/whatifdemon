// Hair with volume: a spiky mass drawn BEHIND the head that sticks out well
// past the head outline (so the silhouette reads like the manga, not a cap
// pasted on the skull), plus a separate fringe drawn over the forehead.
// Drawing coordinates of Characters.tsx: head ellipse centre (200,200),
// rx 150, ry 140, y grows downward.

export type Spike = {
  a: number; // direction in degrees (0 = right, 90 = up)
  len: number; // how far the tip reaches past the base ellipse
  w?: number; // half-width of the base, degrees
  sweep?: number; // tip bends by this many degrees (swept look)
};

const pt = (cx: number, cy: number, rx: number, ry: number, deg: number) => {
  const r = (deg * Math.PI) / 180;
  return [cx + Math.cos(r) * rx, cy - Math.sin(r) * ry] as const;
};

// Closed path: around the base ellipse, a spike at each entry, with the
// ellipse rim between spikes. Spikes must be ordered by angle (descending =
// clockwise on screen, from the left side over the top to the right).
export const spikyMass = (cx: number, cy: number, rx: number, ry: number, spikes: Spike[]) => {
  const parts: string[] = [];
  spikes.forEach((s, i) => {
    const w = s.w ?? 12;
    const [bx0, by0] = pt(cx, cy, rx, ry, s.a + w);
    const [tx, ty] = pt(cx, cy, rx + s.len, ry + s.len, s.a - (s.sweep ?? 0));
    const [bx1, by1] = pt(cx, cy, rx, ry, s.a - w);
    // slightly curved spike sides
    const [mx, my] = pt(cx, cy, rx + s.len * 0.55, ry + s.len * 0.55, s.a + w * 0.35 - (s.sweep ?? 0) * 0.4);
    parts.push(`${i === 0 ? "M" : "L"}${bx0.toFixed(1)},${by0.toFixed(1)}`);
    parts.push(`Q${mx.toFixed(1)},${my.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}`);
    parts.push(`L${bx1.toFixed(1)},${by1.toFixed(1)}`);
  });
  // close underneath through the head centre region (hidden by the head)
  parts.push(`L${cx},${cy + ry * 0.4} Z`);
  return parts.join(" ");
};

// A fringe: follows the top of the head, then hangs down in pointed locks
// whose tips are listed left → right as [x, y].
export const fringe = (tips: [number, number][], left: [number, number], right: [number, number], top = 36) => {
  const p: string[] = [`M${left[0]},${left[1]}`, `C${left[0] - 8},${top + 60} ${120},${top} 200,${top}`, `C${280},${top} ${right[0] + 8},${top + 60} ${right[0]},${right[1]}`];
  // walk back right → left: tip, then a notch between tips
  const rev = [...tips].reverse();
  rev.forEach((t, i) => {
    p.push(`L${t[0]},${t[1]}`);
    const n = rev[i + 1];
    if (n) {
      const nx = (t[0] + n[0]) / 2;
      const ny = Math.min(t[1], n[1]) - 44;
      p.push(`L${nx},${ny}`);
    }
  });
  p.push("Z");
  return p.join(" ");
};
