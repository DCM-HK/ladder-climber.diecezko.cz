export type Action = "MOVE_LEFT" | "MOVE_RIGHT" | "START" | "RESTART";

export class Input {
  private actions: Action[] = [];
  private downX: number | null = null;
  private downY: number | null = null;
  private downAtMs: number | null = null;

  constructor(canvas: HTMLCanvasElement) {
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      if (e.key === "ArrowLeft") this.actions.push("MOVE_LEFT");
      if (e.key === "ArrowRight") this.actions.push("MOVE_RIGHT");
      if (e.key === " " || e.key === "Enter") this.actions.push("START");
      if (e.key === "r" || e.key === "R") this.actions.push("RESTART");
    });

    // Pointer events for swipe (works on touch + mouse)
    canvas.addEventListener("pointerdown", (e) => {
      this.downX = e.clientX;
      this.downY = e.clientY;
      this.downAtMs = performance.now();
    });

    canvas.addEventListener("pointerup", (e) => {
      if (this.downX === null || this.downY === null || this.downAtMs === null) return;

      const dx = e.clientX - this.downX;
      const dy = e.clientY - this.downY;
      const dt = performance.now() - this.downAtMs;

      this.downX = this.downY = this.downAtMs = null;

      // Swipe thresholds
      const minDist = 30;
      const maxTimeMs = 450;

      // Tap can start/restart
      const isTap = Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 300;
      if (isTap) {
        this.actions.push("START");
        this.actions.push("RESTART");
        return;
      }

      if (dt > maxTimeMs) return;
      if (Math.abs(dx) < minDist) return;
      if (Math.abs(dx) < Math.abs(dy)) return; // ignore vertical swipes

      if (dx < 0) this.actions.push("MOVE_LEFT");
      else this.actions.push("MOVE_RIGHT");
    });
  }

  consumeActions(): Action[] {
    const out = this.actions;
    this.actions = [];
    return out;
  }
}
