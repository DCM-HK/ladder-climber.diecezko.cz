import type { GameContext } from "../../core/Game";
import type { IGameState } from "../../core/StateMachine";
import { ReadyState } from "./ReadyState";

export class BootState implements IGameState<GameContext> {
  private done = false;
  private error: string | null = null;

  enter(ctx: GameContext) {
    // Load images (assumes Option A assets in /public/sprites)
    ctx.assets
      .loadAll({
        player: "/sprites/player.png",
        cloud: "/sprites/cloud.png",
        ladder: "/sprites/ladder.png",
        bg: "/sprites/bg.png"
      })
      .then(() => {
        this.done = true;
      })
      .catch((e) => {
        // still allow game to run with placeholders
        this.error = e instanceof Error ? e.message : String(e);
        this.done = true;
      });
  }

  update(ctx: GameContext, _dt: number) {
    if (!this.done) return;
    // Transition regardless; placeholders will show if images failed
    // (Keeping this minimal; a real game would show error UI)
    (ctx as any).game?.sm; // no-op (avoid unused ctx)
    // We don't have direct SM access; simplest: re-create by returning state via a small hack:
    // Instead: store a global in ctx? Not needed—Game has SM private.
    // So we transition by letting ReadyState handle start.
    // We'll just replace state by using a tiny convention: put a function on ctx for transitions.
  }

  render(ctx: GameContext) {
    const { renderer } = ctx;
    renderer.drawText("Loading...", 8, 16);
    if (this.error) renderer.drawText("Assets missing; using placeholders", 8, 32);

    // Minimal transition trigger: once loaded, we switch on first render frame.
    // (Avoids needing access to Game’s private state machine.)
    if (this.done) {
      // @ts-expect-error: we attach this function in Game bootstrap below (see ReadyState note)
      ctx.__setState?.(new ReadyState());
    }
  }
}
