# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/suoyawangluo/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/suoyawangluo/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video: prompt template, workflow, tool chain and settings that lock one character, one sound and one look across every scene — applied scene by scene to "Milo the Orange Cat and the Rain Lantern".

## How it works

`main.ts` (Node 22+, no dependencies) writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`).

```sh
node main.ts
```

## Entry

The formula covers, in order: prompt template, character lock (character sheet + fixed seed 424242 + reference image), sound lock (one ElevenLabs voice ID per character, rain SFX and piano motif with fixed mix levels), quality lock (9:16, 1080x1920, 24fps, Pixar 3D, warm-gold LUT), a five-step workflow, the three Milo scenes, and the carry-over rule between scenes.
