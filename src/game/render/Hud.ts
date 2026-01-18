export class Hud {
  render(ctx: CanvasRenderingContext2D, score: number) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "10px monospace";
    ctx.textAlign = "right";
    ctx.fillText(`Score ${score}`, 236, 14);
    ctx.textAlign = "left";
  }
}
