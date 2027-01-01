// Model-space multipliers only. Saved positions and paths stay in world units.
export const ACTOR = 0.75;
export const KITTEN_SCALE = 0.68 * ACTOR;
export const LAMP_HEIGHT = 1.5;
export const TREE = 1.35;
export const BOAT = 2 * ACTOR;
export const VISITOR = 1.7 * ACTOR;

// mn_cabin local +Z faces the ladder. Keep the deck clear of the farm and spring.
export const HOME = { x: -1.055, z: -8.46, rotY: 0.08, s: 2.05, width: 1.15 };
export function nearHome(x, z, margin = 0) {
  const dx = x - HOME.x, dz = z - HOME.z;
  return Math.abs(dx) < 0.96 * HOME.s + margin && dz > -0.76 * HOME.s - margin && dz < 0.92 * HOME.s + margin;
}
