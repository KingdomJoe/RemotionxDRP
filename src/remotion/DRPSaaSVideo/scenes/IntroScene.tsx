import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const COLOR_BG = "#0a0f1a";
const COLOR_TEXT = "#ffffff";
const COLOR_ACCENT = "#00d4aa";

/**
 * Intro scene - Hook with opening question about value
 */
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 30,
  });

  const subtitleProgress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 20, stiffness: 140 },
    durationInFrames: 25,
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(titleProgress, [0, 1], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fontSize = Math.max(48, Math.round(width * 0.055));
  const subFontSize = Math.max(28, Math.round(width * 0.032));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR_BG,
        fontFamily: "Inter, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          maxWidth: 900,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            color: COLOR_TEXT,
            fontSize,
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: 40,
          }}
        >
          How does society measure value?
        </div>
        <div
          style={{
            color: COLOR_ACCENT,
            fontSize: subFontSize,
            fontWeight: 500,
            opacity: subtitleOpacity,
            lineHeight: 1.5,
          }}
        >
          Introducing Decentralized Rights Protocol
        </div>
      </div>
    </AbsoluteFill>
  );
};
