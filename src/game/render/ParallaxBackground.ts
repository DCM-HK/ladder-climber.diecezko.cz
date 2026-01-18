export class ParallaxBackground {
  private offsetY = 0;

  update(dt: number, speed: number) {
    this.offsetY = (this.offsetY + speed * dt) % 100000;
  }

  render(ctx: CanvasRenderingContext2D, bg: HTMLImageElement | null, w: number, h: number) {
    if (!bg) {
      // placeholder
      ctx.fillStyle = "#0b1020";
      ctx.fillRect(0, 0, w, h);
      return;
    }

    const tileH = bg.height || h;
    const startY = -((this.offsetY % tileH + tileH) % tileH);

    for (let y = startY; y < h; y += tileH) {
      ctx.drawImage(bg, 0, y, w, tileH);
    }
  }
}
