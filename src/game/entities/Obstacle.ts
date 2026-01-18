import type { Rect } from "../../utils/Rects";

export class Obstacle {
  x = 0;
  y = 0;

  spriteW = 32;
  spriteH = 20;

  hitbox: Rect = { x: 0, y: 0, w: 26, h: 14 };

  constructor(x: number, y: number) {
    this.x = Math.round(x - this.spriteW / 2);
    this.y = Math.round(y - this.spriteH / 2);
    this.updateHitbox();
  }

  update(dt: number, speedDown: number) {
    this.y += speedDown * dt;
    this.updateHitbox();
  }

  updateHitbox() {
    this.hitbox.x = this.x + Math.round((this.spriteW - this.hitbox.w) / 2);
    this.hitbox.y = this.y + Math.round((this.spriteH - this.hitbox.h) / 2);
  }

  isOffscreen(screenH: number): boolean {
    return this.y > screenH + 40;
  }
}
