import type { EdgeKind, GraphEdge, GraphNode, Status } from "@/lib/concept-graph";

export type Scene = { nodes: GraphNode[]; edges: GraphEdge[]; status: Record<string, Status>; selected: string | null; choices: string };
type Camera = { x: number; y: number; k: number };
type Box = [number, number, number, number];

const [MIN, MAX] = [0.03, 3];
const MIN_ICON_RADIUS = 12;
const OVERVIEW_ZOOM = 0.32;
const OVERVIEW_PATHWAYS = 6;
const OVERVIEW_EDGE_ALPHA = 0.12;
const OVERVIEW_DOT = 1.8;
const LABEL_MARGIN = 8;
const BEND = 0.12;
export const NEW = 0.45;
export const ARROWS: EdgeKind[] = ["needs", "applies"];
export const DASH: Record<EdgeKind, number[]> = { needs: [], applies: [5, 5], related: [1, 5], part: [] };
const clamp = (k: number) => Math.min(MAX, Math.max(MIN, k));

export class GraphView {
  private scene: Scene = { nodes: [], edges: [], status: {}, selected: null, choices: "" };
  private ties = new Map<string, Set<string>>();
  private moved = new Map<string, { x: number; y: number }>();
  private held: GraphNode | null = null;
  private at = new Map<string, GraphNode>();
  private camera: Camera = { x: 0, y: 0, k: 0.3 };
  private hover: string | null = null;
  private frame = 0;
  private move = 0;
  private fingers = new Map<number, { x: number; y: number }>();
  private dragged = 0;
  private stop = new AbortController();
  private size: ResizeObserver;
  private ctx: CanvasRenderingContext2D;
  private sized = false;
  private glyphs = new Map<string, HTMLImageElement>();

  constructor(private canvas: HTMLCanvasElement, private inks: HTMLElement, private pick: (id: string | null) => void) {
    this.ctx = canvas.getContext("2d")!;
    const on = <K extends keyof HTMLElementEventMap>(type: K, run: (e: HTMLElementEventMap[K]) => void, passive = true) => canvas.addEventListener(type, run, { signal: this.stop.signal, passive });
    on("pointerdown", (e) => {
      canvas.setPointerCapture(e.pointerId);
      if (!this.fingers.size) this.dragged = 0;
      const id = e.pointerType === "mouse" ? this.hit(e.offsetX, e.offsetY, 4) : null;
      this.held = id ? this.at.get(id)! : null;
      this.fingers.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
      cancelAnimationFrame(this.move);
    });
    on("pointermove", (e) => this.pointer(e));
    on("pointerup", (e) => {
      if (this.fingers.size === 1 && this.dragged < 5) this.pick(this.hit(e.offsetX, e.offsetY, e.pointerType === "mouse" ? 6 : 14));
      this.release(e);
    });
    on("pointercancel", (e) => this.release(e));
    on("pointerleave", () => this.point(null));
    on("wheel", (e) => {
      e.preventDefault();
      this.zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : e.ctrlKey ? 0.01 : 0.0015)), e.offsetX, e.offsetY);
    }, false);
    this.size = new ResizeObserver(() => {
      const first = !this.sized;
      this.sized = canvas.clientWidth > 0;
      if (first && this.sized) this.settle();
      this.draw();
    });
    this.size.observe(canvas);
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => this.draw(), { signal: this.stop.signal });
  }

  destroy() {
    this.stop.abort();
    this.size.disconnect();
    cancelAnimationFrame(this.frame);
    cancelAnimationFrame(this.move);
  }

  show(scene: Scene) {
    for (const svg of this.inks.querySelectorAll("svg")) {
      const subject = svg.parentElement?.dataset.ink;
      if (!subject || this.glyphs.has(subject)) continue;
      const image = new Image();
      this.glyphs.set(subject, image);
      image.addEventListener("load", () => this.draw(), { once: true, signal: this.stop.signal });
      image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    }
    const before = this.scene;
    this.scene = { ...scene, nodes: scene.nodes.map((n) => ({ ...n, ...this.moved.get(n.id) })) };
    this.at = new Map(this.scene.nodes.map((n) => [n.id, n]));
    if (scene.edges !== before.edges) {
      this.ties = new Map();
      const tie = (a: string, b: string) => this.ties.set(a, (this.ties.get(a) ?? new Set()).add(b));
      for (const e of scene.edges) { tie(e.from, e.to); tie(e.to, e.from); }
    }
    if (this.sized) {
      if (scene.selected && scene.selected !== before.selected) this.settle();
      else if (!scene.selected && scene.choices !== before.choices) this.fit();
    }
    this.draw();
  }

  private settle() {
    const n = this.scene.selected && this.at.get(this.scene.selected);
    if (n) this.glide({ x: n.x, y: n.y, k: n.kind === "concept" ? Math.max(this.camera.k, 1) : this.camera.k });
    else this.fit();
  }

  fit() {
    const { nodes } = this.scene;
    if (!nodes.length) return;
    const [xs, ys] = [nodes.map((n) => n.x), nodes.map((n) => n.y)];
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const { clientWidth: w, clientHeight: h } = this.canvas;
    const edge = Math.min(120, w * 0.28);
    this.glide({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, k: clamp(Math.min((w - edge) / (x1 - x0 + 1), (h - 116) / (y1 - y0 + 1), 1.4)) });
  }

  zoom(by: number) {
    this.glide({ ...this.camera, k: clamp(this.camera.k * by) });
  }

  private glide(to: Camera) {
    cancelAnimationFrame(this.move);
    const from = this.camera;
    const start = performance.now();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = (now: number) => {
      const t = still ? 1 : Math.min(1, Math.max(0, now - start) / 260);
      const e = 1 - (1 - t) ** 3;
      this.camera = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, k: from.k * (to.k / from.k) ** e };
      this.draw();
      if (t < 1) this.move = requestAnimationFrame(step);
    };
    step(start);
  }

  private zoomAt(by: number, px: number, py: number) {
    cancelAnimationFrame(this.move);
    const [x, y] = this.world(px, py);
    const k = clamp(this.camera.k * by);
    this.camera = { x: x - (px - this.canvas.clientWidth / 2) / k, y: y - (py - this.canvas.clientHeight / 2) / k, k };
    this.draw();
  }

  private pointer(e: PointerEvent) {
    const was = this.fingers.get(e.pointerId);
    if (!was) return this.point(this.hit(e.offsetX, e.offsetY, 6));
    const now = { x: e.offsetX, y: e.offsetY };
    if (this.held) {
      this.dragged += Math.hypot(now.x - was.x, now.y - was.y);
      this.fingers.set(e.pointerId, now);
      if (this.dragged < 5) return;
      const [x, y] = this.world(now.x, now.y);
      Object.assign(this.held, { x, y });
      this.moved.set(this.held.id, { x, y });
      return this.draw();
    }
    const other = [...this.fingers].find(([id]) => id !== e.pointerId)?.[1];
    this.fingers.set(e.pointerId, now);
    this.dragged += Math.hypot(now.x - was.x, now.y - was.y);
    if (other) {
      const [a, b] = [Math.hypot(was.x - other.x, was.y - other.y), Math.hypot(now.x - other.x, now.y - other.y)];
      if (a > 0) this.zoomAt(b / a, (now.x + other.x) / 2, (now.y + other.y) / 2);
    }
    const share = other ? 2 : 1;
    this.camera = { ...this.camera, x: this.camera.x - (now.x - was.x) / this.camera.k / share, y: this.camera.y - (now.y - was.y) / this.camera.k / share };
    this.draw();
  }

  private release(e: PointerEvent) {
    this.fingers.delete(e.pointerId);
    this.held = null;
  }

  private point(id: string | null) {
    if (id === this.hover) return;
    this.hover = id;
    this.canvas.style.cursor = id ? "pointer" : "";
    this.draw();
  }

  private world(px: number, py: number): [number, number] {
    const { x, y, k } = this.camera;
    return [(px - this.canvas.clientWidth / 2) / k + x, (py - this.canvas.clientHeight / 2) / k + y];
  }

  private hit(px: number, py: number, slack: number): string | null {
    const [x, y] = this.world(px, py);
    let best: string | null = null;
    let closest = Infinity;
    for (const n of this.scene.nodes) {
      const radius = Math.max(n.kind === "subject" ? MIN_ICON_RADIUS : 0, n.r * this.camera.k);
      const d = Math.hypot(n.x - x, n.y - y) * this.camera.k - radius;
      if (d < slack && d < closest) [best, closest] = [n.id, d];
    }
    return best;
  }

  private draw() {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => this.paint());
  }

  private paint() {
    const { canvas, ctx, at } = this;
    const { nodes, edges, status, selected } = this.scene;
    const { hover } = this;
    const { x, y, k } = this.camera;
    const [w, h, dpr] = [canvas.clientWidth, canvas.clientHeight, devicePixelRatio || 1];
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) [canvas.width, canvas.height] = [Math.round(w * dpr), Math.round(h * dpr)];
    const ink: Record<string, string> = Object.fromEntries([...this.inks.children].map((c) => [(c as HTMLElement).dataset.ink, getComputedStyle(c).color]));
    ink.font = getComputedStyle(canvas).fontFamily;
    const sx = (n: { x: number }) => (n.x - x) * k + w / 2;
    const sy = (n: { y: number }) => (n.y - y) * k + h / 2;
    const overview = k <= OVERVIEW_ZOOM && nodes.filter((n) => n.kind === "pathway").length > OVERVIEW_PATHWAYS;
    const size = (n: GraphNode) => Math.max(n.kind === "subject" ? MIN_ICON_RADIUS : n.kind === "concept" ? (overview ? OVERVIEW_DOT : 2.5) : 5, n.r * k);
    const inView = (n: GraphNode) => Math.abs(sx(n) - w / 2) < w / 2 + 40 && Math.abs(sy(n) - h / 2) < h / 2 + 40;
    const near = (id: string) => !!((selected && this.ties.get(selected)?.has(id)) || (hover && this.ties.get(hover)?.has(id)));
    const lit = (id: string) => !selected || id === selected || id === hover || near(id);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (const e of edges) {
      const [a, b] = [at.get(e.from), at.get(e.to)];
      if (!a || !b || (!inView(a) && !inView(b))) continue;
      const own = [e.from, e.to].some((id) => id === selected || id === hover);
      const [ax, ay, bx, by] = [sx(a), sy(a), sx(b), sy(b)];
      const [mx, my] = [(ax + bx) / 2 + (by - ay) * BEND, (ay + by) / 2 - (bx - ax) * BEND];
      ctx.globalAlpha = own ? 1 : selected ? 0.08 : overview ? OVERVIEW_EDGE_ALPHA : e.kind === "part" ? 0.25 : 0.5;
      ctx.strokeStyle = ctx.fillStyle = own && e.kind !== "part" ? ink.text : (ink[a.subject] ?? ink.field);
      ctx.lineWidth = own ? 2 : e.kind === "related" ? 1.75 : 1;
      ctx.setLineDash(DASH[e.kind]);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(mx, my, bx, by);
      ctx.stroke();
      if (ARROWS.includes(e.kind) && (own || k > 0.6)) {
        const turn = Math.atan2(by - my, bx - mx);
        const long = own ? 10 : 7;
        const [tx, ty] = [bx - Math.cos(turn) * (size(b) + 4), by - Math.sin(turn) * (size(b) + 4)];
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        for (const side of [-0.45, 0.45]) ctx.lineTo(tx - long * Math.cos(turn + side), ty - long * Math.sin(turn + side));
        ctx.fill();
      }
    }
    ctx.setLineDash([]);

    for (const n of nodes) {
      if (!inView(n)) continue;
      const [cx, cy, r, tone] = [sx(n), sy(n), size(n), ink[n.subject] ?? ink.text];
      const shown = lit(n.id) ? 1 : 0.18;
      const state = n.kind === "concept" ? (status[n.id] ?? "new") : null;
      const dot = (px: number, py: number, radius: number, colour: string) => {
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = colour;
        ctx.fill();
      };
      const ring = (radius: number, width: number, colour: string, from = 0, to = Math.PI * 2) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, from, to);
        ctx.lineWidth = width;
        ctx.strokeStyle = colour;
        ctx.stroke();
      };
      ctx.globalAlpha = 1;
      if (lit(n.id)) dot(cx, cy, r, ink.surface);
      ctx.globalAlpha = shown * (state === "new" ? NEW : 1);
      const icon = n.kind === "subject" && r >= MIN_ICON_RADIUS ? this.glyphs.get(n.subject) : undefined;
      if (icon?.naturalWidth) {
        dot(cx, cy, r, ink.rail);
        ring(r, 2, tone);
        ctx.drawImage(icon, cx - r, cy - r, r * 2, r * 2);
      } else {
        dot(cx, cy, r, tone);
      }
      ctx.globalAlpha = shown;
      const line = Math.min(2, Math.max(1, r / 5));
      if (state === "progress") ring(r + line * 1.5, line, ink.text, Math.PI / 2, Math.PI * 1.5);
      if (state === "mastered" || state === "due") ring(r + line * 1.5, line, ink.text);
      if (state === "due") {
        const [badge, off] = [Math.max(2.5, r * 0.45), (r + line) * Math.SQRT1_2];
        dot(cx + off, cy - off, badge + line, ink.text);
        dot(cx + off, cy - off, badge, ink.accent);
      }
      if (n.id === selected) ring(r + 8, 3, ink.focus);
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.lineJoin = "round";
    const rank = (n: GraphNode) => (n.id === selected ? 6 : n.id === this.hover ? 5 : near(n.id) ? 4 : n.kind === "subject" ? 3 : n.kind === "pathway" ? 2 : n.r / 100);
    const seen = nodes.filter(inView);
    const spots = seen.map((n): [string, Box] => [n.id, [sx(n) - size(n), sy(n) - size(n), sx(n) + size(n), sy(n) + size(n)]]);
    const touch = (a: Box, b: Box) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    const taken: Box[] = [];
    const named = !overview;
    for (const n of seen.filter((n) => (rank(n) >= 3 || (lit(n.id) && (n.kind === "pathway" ? named : n.r * k > 9)))).sort((a, b) => rank(b) - rank(a))) {
      const big = n.kind === "subject" ? 16 : n.kind === "pathway" ? 14 : 13;
      ctx.font = `${n.kind === "concept" ? 500 : 700} ${big}px ${ink.font}`;
      const available = w - LABEL_MARGIN * 2;
      if (available <= 0) continue;
      const wide = Math.min(available, ctx.measureText(n.name).width);
      const [cx, below] = [Math.min(Math.max(sx(n), wide / 2 + 8), Math.max(w - wide / 2 - 8, wide / 2 + 8)), sy(n) + size(n) + (n.id === selected ? 10 : 5)];
      const top = below + big + LABEL_MARGIN > h ? sy(n) - size(n) - big - LABEL_MARGIN : below;
      if (top < 0 || top + big > h || sy(n) < 0 || sy(n) > h) continue;
      const box: Box = [cx - wide / 2 - 4, top - 2, cx + wide / 2 + 4, top + big + 4];
      if (rank(n) < 5 && taken.some((t) => touch(box, t))) continue;
      if (rank(n) < 2 && spots.some(([id, spot]) => id !== n.id && touch(box, spot))) continue;
      taken.push(box);
      ctx.globalAlpha = lit(n.id) || n.id === hover ? 1 : 0.45;
      ctx.lineWidth = 4;
      ctx.strokeStyle = ink.surface;
      ctx.strokeText(n.name, cx, top, available);
      ctx.fillStyle = ink.text;
      ctx.fillText(n.name, cx, top, available);
    }
    ctx.globalAlpha = 1;
  }
}
