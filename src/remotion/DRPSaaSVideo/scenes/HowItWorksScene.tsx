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
const COLOR_LAYER = "#1e293b";

const LAYERS = [
  {
    title: "Contribution Layer",
    desc: "User submits action",
  },
  {
    title: "Verification Layer",
    desc: "AI + decentralized validation",
  },
  {
    title: "Contextual Trust Model",
    desc: "Reputation within specific domains",
  },
];

const STAGGER_DELAY = 12;

/**
 * How it works scene - 3 layers diagram
 */
export const HowItWorksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 28,
  });

  const titleOpacity = interpolate(titleProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(titleProgress, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fontSize = Math.max(38, Math.round(width * 0.044));
  const layerFontSize = Math.max(24, Math.round(width * 0.028));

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
          color: COLOR_TEXT,
          fontSize,
          fontWeight: 700,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 50,
        }}
      >
        How DRP Works
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          maxWidth: 600,
          width: "100%",
        }}
      >
        {LAYERS.map((layer, i) => {
          const startFrame = 55 + i * STAGGER_DELAY;
          const itemProgress = spring({
            frame: frame - startFrame,
            fps,
            config: { damping: 15, stiffness: 120 },
            durationInFrames: 25,
          });

          const opacity = interpolate(itemProgress, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const translateX = interpolate(itemProgress, [0, 1], [-40, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const borderProgress = interpolate(itemProgress, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={layer.title}
              style={{
                padding: "24px 32px",
                backgroundColor: COLOR_LAYER,
                borderRadius: 16,
                border: `2px solid rgba(0, 212, 170, ${0.2 + borderProgress * 0.3})`,
                opacity,
                transform: `translateX(${translateX}px)`,
              }}
            >
              <div
                style={{
                  color: COLOR_ACCENT,
                  fontSize: layerFontSize,
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                {layer.title}
              </div>
              <div
                style={{
                  color: COLOR_TEXT,
                  fontSize: Math.max(18, Math.round(width * 0.02)),
                  fontWeight: 400,
                  opacity: 0.9,
                }}
              >
                {layer.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
