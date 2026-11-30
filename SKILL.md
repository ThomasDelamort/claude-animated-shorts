---
name: cartoon-2d-short
description: Create narrated vertical 2D animated explainers and story shorts with expressive cutout characters, layered illustrated sets, motivated lighting and timed graphic effects. Use for a short, storyboard, look test, or 30 or 60 fps Remotion render in the fork's reference style.
---

# Make a 2D animated short

Read [the visual guide](references/STYLE_BIBLE.md) and open the first two [staging](references/sheets/01-staging.jpg) and [lighting](references/sheets/02-light-and-character.jpg) sheets before drawing. For motion, open the [frame-by-frame study](references/MOTION.md). Use the study images to inspect technique. Build new characters, locations, dialogue, music and shots for the requested story.

## From brief to animatic

1. Pick the one thing the audience should understand or feel at the end. For factual work, verify the central claim and retain the source beside the script. As a starting format, use 45–60 seconds, 1080 × 1920 and 30 fps. Honor a requested runtime, language or frame rate.
2. Open on a visible contradiction, consequence, or question. Show an object doing something specific before explaining it. Make each subsequent beat change what the viewer knows. End on a consequence or visual callback. Cut any line that only names the action already on screen.
3. Record the narration or use the supplied track. Mark audible beat times in seconds. For each beat write the time range, framing, actor pose, prop state and the visible change that motivates the next cut. Give a reaction or a diagram a longer hold when the audience needs to read it.
4. Design a reusable cast sheet in neutral, reaction and action poses. Draw the set in three overlapping planes. Choose a light source and one accent per location. For a two-person conversation, stage different depths, then cut to singles when the faces get too small in portrait.
5. Build three stills from the actual composition: opening, payoff and reaction. Compare them to matching shot sizes in the sheets. At phone size, the eyebrow angle, hand silhouette and important prop should each be legible.

## Build and deliver

Start from [the cutout entry point](templates/cutout/index.jsx) and [the original beacon scene](templates/cutout/beacon.mjs). Copy both beside each other into a Remotion project. Replace the beacon scene with the new story and set its duration from the narration. The six-second example demonstrates a wide, a switch insert, a reaction close-up and a return to the lit room. The inherited bridge files are available for earlier productions.

Keep time in seconds and compute it from the current render frame and composition fps. Switch face, hand and prop drawings on explicit beats. Evaluate pans, drifting particles and light fades every output frame. Separate the room, cast, foreground props and effects so each can change independently. Align narration with a local audio track in the composition. Time sound effects to visible contact and duck any score under speech.

From the Remotion project, substitute the copied entry path in these commands:

```sh
npx remotion still src/cutout/index.jsx Cutout30 out/look.png --frame=75
npx remotion render src/cutout/index.jsx Cutout30 out/short-30.mp4
npx remotion render src/cutout/index.jsx Cutout60 out/short-60.mp4
```

Render the requested rate. Inspect the first frame, the frames before and after each cut, and a short native-rate run around the fastest effect. Check the same wall-clock beat in both rates if delivering both. Watch the export at phone size with and without audio. Verify the final file's dimensions, fps, duration, and audio presence. Deliver the requested video or planning artifact. If the host only supports text, supply the storyboard, timed prompts and render handoff, and identify the part that still needs a renderer.
