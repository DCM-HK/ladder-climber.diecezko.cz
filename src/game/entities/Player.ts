import type { Rect } from "../../utils/Rects";

export class Player {
  // position is top-left of sprite draw box in internal coords
  x = 0;
  y = 0;

  // sprite size (used for drawing); you can tune this to match your PNG
  spriteW = 24;
  spriteH = 32;

  // hitbox in internal coords (smaller than sprite for fairness)
  hitbox: Rect = { x: 0, y: 0, w: 16, h: 22 };

  // for falling animation
  vy = 0;

  setCenteredAt(cx: number, cy: number) {
    this.x = Math.round(cx - this.spriteW / 2);
    this.y = Math.round(cy - this.spriteH / 2);
    this.updateHitbox();
  }

  updateHitbox() {
    // place hitbox inside sprite box
    this.hitbox.x = this.x + Math.round((this.spriteW - this.hitbox.w) / 2);
    this.hitbox.y = this.y + Math.round((this.spriteH - this.hitbox.h) / 2);
  }

  startFall() {
    this.vy = 220; // px/s downward
  }

  updateFalling(dt: number) {
    this.y += this.vy * dt;
    this.updateHitbox();
  }
}
