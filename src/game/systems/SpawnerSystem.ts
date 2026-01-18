import { Obstacle } from "../entities/Obstacle";

export class SpawnerSystem {
  private timeToNext = 0;

  reset() {
    this.timeToNext = 0.2;
  }

  update(dt: number): boolean {
    this.timeToNext -= dt;
    return this.timeToNext <= 0;
  }

  spawn(laneCentersX: number[]): Obstacle {
    // Pure randomness: lane + interval
    const lane = Math.floor(Math.random() * laneCentersX.length);
    const x = laneCentersX[lane];

    // Spawn above screen
    const y = -20;

    // Next spawn time random
    this.timeToNext = 0.65 + Math.random() * 0.9; // 0.65..1.55 seconds

    return new Obstacle(x, y);
  }
}
