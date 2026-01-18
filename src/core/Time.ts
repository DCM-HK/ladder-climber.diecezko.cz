export class Time {
  private lastTs: number | null = null;

  step(ts: number): number {
    if (this.lastTs === null) {
      this.lastTs = ts;
      return 0;
    }
    const dtMs = ts - this.lastTs;
    this.lastTs = ts;

    // clamp huge pauses (tab switch)
    const dt = Math.min(0.05, Math.max(0, dtMs / 1000));
    return dt;
  }
}
