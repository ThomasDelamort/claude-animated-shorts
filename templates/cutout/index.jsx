import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {drawBeacon, durationSeconds} from './beacon.mjs';

const CutoutShort = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // drawBeacon returns locally authored geometry. Keep external text out of this markup.
  return <AbsoluteFill dangerouslySetInnerHTML={{__html: drawBeacon(frame / fps)}} />;
};

const Root = () => <>
  {[30, 60].map((fps) =>
    <Composition key={fps} id={`Cutout${fps}`} component={CutoutShort}
      width={1080} height={1920} fps={fps} durationInFrames={durationSeconds * fps} />
  )}
</>;

registerRoot(Root);
