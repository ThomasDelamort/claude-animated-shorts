# Animated shorts in 2D

This fork of `mromidev/claude-animated-shorts` makes vertical, narrated shorts with layered 2D sets, expressive cutout acting and graphic effects. The default renderer is a portrait Remotion composition. An original lighthouse-keeper scene demonstrates the same action at 30 and 60 fps.

## Use the skill

In Claude Code, copy the repository into `.claude/skills/cartoon-2d-short/` inside your project. For Codex, use `.agents/skills/cartoon-2d-short/`. Keep the root `SKILL.md`, templates and references together. In Claude or ChatGPT interfaces that accept skill uploads, package this folder in the format supported by that interface. In a chat with file access, attach the skill and the relevant sheets for storyboarding. Rendering requires a Node/Remotion environment.

Example request: “Use cartoon-2d-short to make a 45-second vertical explainer about why a lighthouse flashes. Design an original keeper and show the mechanism. Render at 60 fps.”

| File | Use |
|---|---|
| [SKILL.md](SKILL.md) | Brief, script, animatic, art, render and QA |
| [Visual guide](references/STYLE_BIBLE.md) | Character design, environment, light and vertical staging |
| [Motion study](references/MOTION.md) | Source frame numbers, cuts, pose changes and 30/60 fps timing |
| [Reference index](references/INDEX.md) | Six timestamped sheets and the two downloadable study archives |
| [Cutout template](templates/cutout/index.jsx) | Working 30/60 fps composition entry points |
| [Original scene](templates/cutout/beacon.mjs) | Editable set, actor, switch, light and sparks |

Use a working Remotion project with React, Remotion and a matching version of `@remotion/cli`. Copy `templates/cutout/` to `src/cutout/` and run the still or render command in the skill. The starter is a silent six-second look test. Add the new story and narration for production. The upstream bridge and audio examples remain available for existing projects.

The code and documentation use the repository's MIT license. The attributed reference images are study material from the linked video and retain their original rights.
