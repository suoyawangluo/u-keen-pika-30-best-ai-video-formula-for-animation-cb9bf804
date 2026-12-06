// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `AI VIDEO FORMULA — ANIMATION LOCK
TEMPLATE: [CHARACTER]+[ACTION]+[SETTING]+[LIGHT]+[CAMERA]. Pixar 3D, 9:16, 24fps.
CHARACTER LOCK: Milo sheet — orange tabby, big green eyes, blue knitted scarf; same text + seed 424242 + ref Milo-sheet.png every prompt; no drift or regenerate with seed.
SOUND LOCK: Milo voice — same ElevenLabs voice ID all scenes; rain loop -18dB; piano 72bpm, same motif; mix dialogue -12dB, SFX -18dB, music -24dB.
QUALITY LOCK: 9:16, 1080x1920, 24fps, Pixar 3D, soft warm light, slow dolly, no fast pans; same warm-gold LUT every scene.
WORKFLOW: 1) lock sheet/seed/voice; 2) stills, Kling 2.1 image-to-video, seed 424242; 3) cut 3s beats; 4) sound bed then dialogue; 5) check vs sheet.
SCENES — Milo and the Rain Lantern: S1 rain walk, lantern unlit, rain only. S2 lantern lights gold, rain turns sparkles, piano in. S3 friends under one umbrella, Milo shares light, meow + piano.
CARRY-OVER: each scene ends on the frame starting the next; seed/sheet/voice/LUT fixed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
