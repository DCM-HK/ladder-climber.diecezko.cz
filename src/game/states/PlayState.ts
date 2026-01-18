import type { IGameState } from "../../core/StateMachine";
import type { GameContext } from "../../core/Game";
import { Player } from "../entities/Player";
import { Obstacle } from "../entities/Obstacle";
import { SpawnerSystem } from "../systems/SpawnerSystem";
import { intersects } from "../../utils/Rects";
import { ParallaxBackground } from "../render/ParallaxBackground";
import { Ladders } from "../render/Ladders";
import { Hud } from "../render/Hud";
import { GameOverState } from "./GameOverState";

export class PlayState implements IGameState<GameContext> {
  private player = new Player();
  private obstacles: Obstacle[] = [];
  private spawner = new SpawnerSystem();

  private bg = new ParallaxBackground();
  private ladders = new Ladders();
  private hud = new Hud();

  private scoreTime = 0;

  // constants (stable difficulty)
  private readonly speedDown = 140; // px/s
  private readonly laneWidth = 80;
  private readonly laneCentersX = [40, 120, 200];
  private laneIndex = 1;

  enter(ctx: GameContext) {
    // Player near bottom center lane
    this.laneIndex = 1;
    this.player.setCenteredAt(this.laneCentersX[this.laneIndex], 360);

    this.obstacles = [];
    this.scoreTime = 0;
    this.spawner.reset();
  }

  update(ctx: GameContext, dt: number) {
    const actions = ctx.input.consumeActions();

    // lane switching
    for (const a of actions) {
      if (a === "MOVE_LEFT") this.laneIndex = Math.max(0, this.laneIndex - 1);
      if (a === "MOVE_RIGHT") this.laneIndex = Math.min(2, this.laneIndex + 1);
    }
    this.player.setCenteredAt(this.laneCentersX[this.laneIndex], 360);

    // scroll illusion
    this.bg.update(dt, -this.speedDown * 0.35);
    this.ladders.update(dt, -this.speedDown);

    // spawn
    if (this.spawner.update(dt)) {
      this.obstacles.push(this.spawner.spawn(this.laneCentersX));
    }

    // move obstacles
    for (const o of this.obstacles) o.update(dt, this.speedDown);

    // cleanup
    const H = ctx.renderer.logicalHeight;
    this.obstacles = this.obstacles.filter((o) => !o.isOffscreen(H));

    // score
    this.scoreTime += dt;

    // collision (hitboxes are internal coordinates)
    for (const o of this.obstacles) {
      if (intersects(this.player.hitbox, o.hitbox)) {
        // @ts-expect-error transition helper attached in main.ts
        ctx.__setState?.(new GameOverState(Math.floor(this.scoreTime), this.player, o));
        return;
      }
    }
  }

  render(ctx: GameContext) {
    const { renderer, assets } = ctx;
    const g = renderer.ctx;
    const W = renderer.logicalWidth;
    const H = renderer.logicalHeight;

    // background + ladders
    this.bg.render(g, assets.getImage("bg"), W, H);
    this.ladders.render(g, assets.getImage("ladder"), this.laneCentersX, this.laneWidth, H);

    // obstacles
    const cloud = assets.getImage("cloud");
    for (const o of this.obstacles) {
      if (cloud) g.drawImage(cloud, o.x, o.y, o.spriteW, o.spriteH);
      else {
        g.fillStyle = "#444";
        g.fillRect(o.x, o.y, o.spriteW, o.spriteH);
      }
    }

    // player
    const playerImg = assets.getImage("player");
    if (playerImg) g.drawImage(playerImg, this.player.x, this.player.y, this.player.spriteW, this.player.spriteH);
    else {
      g.fillStyle = "#0f0";
      g.fillRect(this.player.x, this.player.y, this.player.spriteW, this.player.spriteH);
    }

    // HUD
    this.hud.render(g, Math.floor(this.scoreTime));
  }
}
