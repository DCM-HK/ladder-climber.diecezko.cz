export interface IGameState<TCtx> {
  enter?(ctx: TCtx): void;
  exit?(ctx: TCtx): void;
  update(ctx: TCtx, dt: number): void;
  render(ctx: TCtx): void;
}

export class StateMachine<TCtx> {
  private current: IGameState<TCtx> | null = null;

  change(next: IGameState<TCtx>, ctx: TCtx) {
    this.current?.exit?.(ctx);
    this.current = next;
    this.current.enter?.(ctx);
  }

  update(ctx: TCtx, dt: number) {
    this.current?.update(ctx, dt);
  }

  render(ctx: TCtx) {
    this.current?.render(ctx);
  }

  getState() {
    return this.current;
  }
}
