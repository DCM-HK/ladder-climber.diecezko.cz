export class Renderer {
  public readonly canvas: HTMLCanvasElement;
  public readonly ctx: CanvasRenderingContext2D;
  public readonly logicalWidth: number;
  public readonly logicalHeight: number;

  private lastAppliedScale = -1;
  private lastAppliedDpr = -1;

  constructor(canvas: HTMLCanvasElement, opts: { logicalWidth: number; logicalHeight: number }) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D context unavailable");
    this.ctx = ctx;

    this.logicalWidth = opts.logicalWidth;
    this.logicalHeight = opts.logicalHeight;

    this.resizeToWindow();
  }

  resizeToWindow() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    const scale = Math.max(1, Math.floor(Math.min(w / this.logicalWidth, h / this.logicalHeight)));
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    if (scale === this.lastAppliedScale && dpr === this.lastAppliedDpr) return;
    this.lastAppliedScale = scale;
    this.lastAppliedDpr = dpr;

    // Backing store in real pixels
    this.canvas.width = Math.floor(this.logicalWidth * scale * dpr);
    this.canvas.height = Math.floor(this.logicalHeight * scale * dpr);

    // CSS size in CSS pixels
    this.canvas.style.width = `${this.logicalWidth * scale}px`;
    this.canvas.style.height = `${this.logicalHeight * scale}px`;

    // Draw in logical coordinates (240x426)
    this.ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
  }

  beginFrame() {
    // clear in logical coords
    this.ctx.setTransform(this.ctx.getTransform()); // no-op but keeps intention clear
    this.ctx.clearRect(0, 0, this.logicalWidth, this.logicalHeight);
  }

  endFrame() {
    // no-op for now
  }

  drawText(text: string, x: number, y: number) {
    this.ctx.fillStyle = "#fff";
    this.ctx.font = "10px monospace";
    this.ctx.fillText(text, x, y);
  }
}
