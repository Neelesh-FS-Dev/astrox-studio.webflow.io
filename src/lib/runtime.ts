/** A script the original Webflow page ran: a file under /public, or inline code. */
export type RuntimeScript = { src: string } | { code: string };

const loadedSources = new Map<string, Promise<void>>();

/** Each file is fetched and executed once per session; later pages reuse it. */
function loadSource(src: string): Promise<void> {
  let pending = loadedSources.get(src);
  if (!pending) {
    pending = new Promise((resolve, reject) => {
      const element = document.createElement("script");
      element.src = src;
      element.async = false;
      element.onload = () => resolve();
      element.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.body.appendChild(element);
    });
    loadedSources.set(src, pending);
  }
  return pending;
}

/** Runs a page's scripts in their original order. Stops early if the page unmounts. */
export async function runScripts(
  scripts: RuntimeScript[],
  isActive: () => boolean,
): Promise<void> {
  for (const script of scripts) {
    if (!isActive()) return;
    if ("src" in script) {
      await loadSource(script.src);
    } else {
      const element = document.createElement("script");
      element.textContent = script.code;
      document.body.appendChild(element);
    }
  }
}
