export class Ladders {
  private offsetY = 0;

  update(dt: number, speed: number) {
    this.offsetY = (this.offsetY + speed * dt) % 100000;
  }

  render(
    ctx: CanvasRenderingContext2D,
    ladderTile: HTMLImageElement | null,
    laneCentersX: number[],
    laneWidth: number,
    h: number
  ) {
    if (!ladderTile) {
      // placeholder ladders
      ctx.fillStyle = "#1b2b1b";
      for (const cx of laneCentersX) {
        const x = Math.round(cx - laneWidth / 2);
        ctx.fillRect(x + 8, 0, laneWidth - 16, h);
      }
      return;
    }

    const tileW = ladderTile.width;
    const tileH = ladderTile.height;

    for (const cx of laneCentersX) {
      const drawX = Math.round(cx - tileW / 2);
      const startY = -((this.offsetY % tileH + tileH) % tileH);

      for (let y = startY; y < h; y += tileH) {
        ctx.drawImage(ladderTile, drawX, y);
      }
    }
  }
}
