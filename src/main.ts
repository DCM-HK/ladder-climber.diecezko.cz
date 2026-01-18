import { Game } from "./core/Game";
import { Renderer } from "./core/Renderer";
import { Input } from "./core/Input";
import { Assets } from "./core/Assets";
import { BootState } from "./game/states/BootState";
import { StateMachine } from "./core/StateMachine"; // add

const canvas = document.getElementById("game") as HTMLCanvasElement | null;
if (!canvas) throw new Error("Canvas #game not found");

const renderer = new Renderer(canvas, { logicalWidth: 240, logicalHeight: 426 });
const input = new Input(canvas);
const assets = new Assets();

// Create a tiny state machine here to keep code minimal and allow states to transition
const sm = new StateMachine<any>();
const ctx: any = { renderer, input, assets, __setState: (s: any) => sm.change(s, ctx) };

function loop(ts: number) {
  renderer.resizeToWindow();
  // basic dt
  (ctx.__lastTs ??= ts);
  const dt = Math.min(0.05, Math.max(0, (ts - ctx.__lastTs) / 1000));
  ctx.__lastTs = ts;

  sm.update(ctx, dt);
  renderer.beginFrame();
  sm.render(ctx);
  renderer.endFrame();
  requestAnimationFrame(loop);
}

sm.change(new BootState(), ctx);
requestAnimationFrame(loop);
