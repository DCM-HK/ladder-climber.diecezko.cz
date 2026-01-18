import type { IGameState } from "../../core/StateMachine";
import type { GameContext } from "../../core/Game";
import type { Player } from "../entities/Player";
import type { Obstacle } from "../entities/Obstacle";
import { ReadyState } from "./ReadyState";

export class GameOverState implements IGameState<GameContext> {
  private allowRestart = false;

  constructor(private finalScore: number, private player: Player, _hitBy: Obstacle) {}

  enter(_ctx: GameContext) {
    this.player.startFall();
    this.allowRestart = false;
  }

  update(ctx: GameContext, dt: number) {
    this.player.updateFalling(dt);

    if (this.player.y > ctx.renderer.logicalHeight + 60) {
      this.allowRestart = true;
    }

    const actions = ctx.input.consumeActions();
    if (this.allowRestart && (actions.includes("START") || actions.includes("RESTART"))) {
      // @ts-expect-error transition helper attached in main.ts
      ctx.__setState?.(new ReadyState());
    }
  }

  render(ctx: GameContext) {
    const { renderer } = ctx;
    const g = renderer.ctx;
    const W = renderer.logicalWidth;
    const H = renderer.logicalHeight;

    // simple backdrop
    g.fillStyle = "#05070d";
    g.fillRect(0, 0, W, H);

    // falling player (draw placeholder if you want; for now rectangle)
    g.fillStyle = "#0f0";
    g.fillRect(this.player.x, this.player.y, this.player.spriteW, this.player.spriteH);

    // UI
    g.fillStyle = "#fff";
    g.font = "12px monospace";
    g.textAlign = "center";
    g.fillText("GAME OVER", W / 2, 170);
    g.font = "10px monospace";
    g.fillText(`Score: ${this.finalScore}`, W / 2, 195);

    if (this.allowRestart) {
      g.fillText("Tap / SPACE to return", W / 2, 225);
    } else {
      g.fillText("...", W / 2, 225);
    }
    g.textAlign = "left";
  }
}
