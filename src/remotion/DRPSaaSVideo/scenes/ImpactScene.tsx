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

const IMPACTS = [
  "Protect human rights data with quantum-safe security.",
  "Realign incentives around verified, real-world contributions.",
  "Support marginalized communities and human-rights defenders.",
  "Accelerate UN Sustainable Development Goals through transparent governance.",
];

const STAGGER_DELAY = 12;

/**
 * Impact scene - Vision and benefits
 */
export const ImpactScene: React.FC = () => {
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
  const itemFontSize = Math.max(24, Math.round(width * 0.028));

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
        Impact & Vision
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          maxWidth: 650,
        }}
      >
        {IMPACTS.map((impact, i) => {
          const startFrame = 55 + i * STAGGER_DELAY;
          const itemProgress = spring({
            frame: frame - startFrame,
            fps,
            config: { damping: 15, stiffness: 120 },
            durationInFrames: 22,
          });

          const opacity = interpolate(itemProgress, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const translateY = interpolate(itemProgress, [0, 1], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={impact}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  backgroundColor: COLOR_ACCENT,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: COLOR_TEXT,
                  fontSize: itemFontSize,
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {impact}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
