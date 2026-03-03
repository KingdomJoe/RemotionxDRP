import React from "react";
import { Composition, Folder } from "remotion";
import { DynamicComp } from "./DynamicComp";
import { DRPSaaSVideo, DRP_VIDEO_DURATION } from "./DRPSaaSVideo";

const defaultCode = `import { AbsoluteFill } from "remotion";
export const MyAnimation = () => <AbsoluteFill style={{ backgroundColor: "#000" }} />;`;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="DRP-SaaS-Video">
        <Composition
          id="DRPSaaSVideo"
          component={DRPSaaSVideo}
          durationInFrames={DRP_VIDEO_DURATION}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
      <Composition
        id="DynamicComp"
        component={DynamicComp}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ code: defaultCode }}
        calculateMetadata={({ props }) => ({
          durationInFrames: props.durationInFrames as number,
          fps: props.fps as number,
        })}
      />
    </>
  );
};
