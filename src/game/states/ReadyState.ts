import type { IGameState } from "../../core/StateMachine";
import type { GameContext } from "../../core/Game";
import { PlayState } from "./PlayState";

export class ReadyState implements IGameState<GameContext> {
  update(ctx: GameContext, _dt: number) {
    const actions = ctx.input.consumeActions();
    if (actions.includes("START")) {
      // @ts-expect-error transition helper attached in main.ts
      ctx.__setState?.(new PlayState());
    }
  }

  render(ctx: GameContext) {
    const { renderer } = ctx;
    const rctx = renderer.ctx;

    rctx.fillStyle = "#0b1020";
    rctx.fillRect(0, 0, renderer.logicalWidth, renderer.logicalHeight);

    rctx.fillStyle = "#fff";
    rctx.font = "12px monospace";
    rctx.textAlign = "center";
    rctx.fillText("LADDER CLIMBER", renderer.logicalWidth / 2, 170);
    rctx.font = "10px monospace";
    rctx.fillText("Press SPACE / ENTER or tap to start", renderer.logicalWidth / 2, 200);
    rctx.fillText("Arrow keys or swipe to switch ladders", renderer.logicalWidth / 2, 220);
    rctx.textAlign = "left";
  }
}
