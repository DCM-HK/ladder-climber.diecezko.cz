import { StateMachine } from "./StateMachine";
import type { IGameState } from "./StateMachine";
import { Time } from "./Time";
import type { Renderer } from "./Renderer";
import type { Input } from "./Input";
import type { Assets } from "./Assets";

export type GameContext = {
  renderer: Renderer;
  input: Input;
  assets: Assets;
};

export class Game {
  public readonly ctx: GameContext;
  private readonly sm = new StateMachine<GameContext>();
  private readonly time = new Time();
  private running = false;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
  }

  start(initial: IGameState<GameContext>) {
    this.sm.change(initial, this.ctx);
    this.running = true;
    requestAnimationFrame(this.tick);
  }

  private tick = (ts: number) => {
    if (!this.running) return;

    const { renderer } = this.ctx;
    renderer.resizeToWindow(); // integer scaling + DPR-aware

    const dt = this.time.step(ts); // seconds
    this.sm.update(this.ctx, dt);

    renderer.beginFrame();
    this.sm.render(this.ctx);
    renderer.endFrame();

    requestAnimationFrame(this.tick);
  };
}
