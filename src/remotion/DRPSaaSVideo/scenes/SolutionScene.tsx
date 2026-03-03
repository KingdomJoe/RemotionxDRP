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

const FEATURES = [
  "Quantum-safe security with NIST-approved CRYSTALS-Kyber and CRYSTALS-Dilithium.",
  "AI-verified consensus using Proof of Status (PoST) and Proof of Activity (PoAT).",
  "Sustainability-first incentives that reward clean energy and real-world impact.",
  "Human-rights-centered design that preserves dignity, privacy, and local context.",
];

const STAGGER_DELAY = 15;

/**
 * Solution scene - DRP as human-centered framework
 */
export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const flagProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 30,
  });

  const titleProgress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 20, stiffness: 140 },
    durationInFrames: 25,
  });

  const flagOpacity = interpolate(flagProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flagScale = interpolate(flagProgress, [0, 1], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flagSize = Math.min(280, width * 0.25);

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
          opacity: flagOpacity,
          transform: `scale(${flagScale})`,
          marginBottom: 40,
        }}
      >
        <Img
          src={staticFile("Flag-for-the-world.jpeg")}
          style={{
            width: flagSize,
            height: flagSize * 0.6,
            objectFit: "contain",
            borderRadius: 12,
          }}
        />
      </div>

      <div
        style={{
          color: COLOR_TEXT,
          fontSize: Math.max(36, Math.round(width * 0.042)),
          fontWeight: 700,
          opacity: titleOpacity,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        A human-centered framework for global impact
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          maxWidth: 700,
        }}
      >
        {FEATURES.map((feature, i) => {
          const startFrame = 55 + i * STAGGER_DELAY;
          const itemProgress = spring({
            frame: frame - startFrame,
            fps,
            config: { damping: 15, stiffness: 130 },
            durationInFrames: 20,
          });

          const opacity = interpolate(itemProgress, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const translateX = interpolate(itemProgress, [0, 1], [30, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={feature}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity,
                transform: `translateX(${translateX}px)`,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: COLOR_ACCENT,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: COLOR_TEXT,
                  fontSize: Math.max(22, Math.round(width * 0.025)),
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {feature}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
