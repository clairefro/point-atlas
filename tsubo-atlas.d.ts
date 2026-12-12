export interface AtlasOptions {
  points?: string;
}

export interface Atlas {
  destroy(): void;
}

export function mount(container: HTMLElement, options?: AtlasOptions): Atlas;
