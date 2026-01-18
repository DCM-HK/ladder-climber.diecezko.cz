export type ImageId = "player" | "cloud" | "ladder" | "bg";

export class Assets {
  private images = new Map<ImageId, HTMLImageElement>();

  getImage(id: ImageId): HTMLImageElement | null {
    return this.images.get(id) ?? null;
  }

  async loadAll(manifest: Record<ImageId, string>): Promise<void> {
    const entries = Object.entries(manifest) as Array<[ImageId, string]>;
    await Promise.all(
      entries.map(([id, url]) => this.loadImage(url).then((img) => this.images.set(id, img)))
    );
  }

  private loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
      img.src = url;
    });
  }
}
