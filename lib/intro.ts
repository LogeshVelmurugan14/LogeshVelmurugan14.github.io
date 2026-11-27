// Resolves when the intro loader has finished (or was skipped), so the hero can start its entrance and video.
let resolveIntro: () => void = () => {};
export const introDone: Promise<void> = typeof window === "undefined" ? Promise.resolve() : new Promise<void>((r) => { resolveIntro = r; });
export const finishIntro = () => resolveIntro();
