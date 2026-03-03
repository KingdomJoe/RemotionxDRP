import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const COLOR_BG = "#0a0f1a";
const COLOR_TEXT = "#ffffff";

/**
 * Logo scene - DRP logo with clean reveal
 */
export const LogoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
    durationInFrames: 35,
  });

  const textProgress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 20, stiffness: 140 },
    durationInFrames: 25,
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoOpacity = interpolate(logoProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(textProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoSize = Math.min(400, width * 0.35);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR_BG,
        fontFamily: "Inter, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          marginBottom: 40,
        }}
      >
        <Img
          src={staticFile("DRP-logo.jpeg")}
          style={{
            width: logoSize,
            height: logoSize,
            objectFit: "contain",
            borderRadius: 16,
          }}
        />
      </div>
      <div
        style={{
          color: COLOR_TEXT,
          fontSize: Math.max(32, Math.round(width * 0.04)),
          fontWeight: 600,
          opacity: textOpacity,
          letterSpacing: "0.02em",
        }}
      >
        Decentralized Rights Protocol
      </div>
    </AbsoluteFill>
  );
};
