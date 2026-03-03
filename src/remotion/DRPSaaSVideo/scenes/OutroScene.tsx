import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const COLOR_BG = "#0a0f1a";
const COLOR_TEXT = "#ffffff";
const COLOR_ACCENT = "#00d4aa";

/**
 * Outro scene - Closing with logo and CTA
 */
export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 30,
  });

  const textProgress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 20, stiffness: 140 },
    durationInFrames: 25,
  });

  const logoOpacity = interpolate(logoProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(textProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoSize = Math.min(320, width * 0.28);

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
          fontSize: Math.max(36, Math.round(width * 0.042)),
          fontWeight: 700,
          opacity: textOpacity,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        Decentralized Rights Protocol
      </div>

      <div
        style={{
          color: COLOR_ACCENT,
          fontSize: Math.max(24, Math.round(width * 0.028)),
          fontWeight: 500,
          opacity: textOpacity,
          textAlign: "center",
        }}
      >
        Recognizing contribution. Preserving dignity.
      </div>
    </AbsoluteFill>
  );
};
