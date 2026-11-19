/**
 * Drift Racing playtests, switched on per page with `?playtest=` (comma-separated): `cars` = the model cars
 * (modelCars.ts), `env` = the scanned track surfaces (envTex.ts). Nothing changes for anyone without the link.
 */
export function playtests(): Set<string> {
  try {
    return new Set((new URLSearchParams(window.location.search).get("playtest") ?? "").split(",").filter(Boolean));
  } catch {
    return new Set();
  }
}
