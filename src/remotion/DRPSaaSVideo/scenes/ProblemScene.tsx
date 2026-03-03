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
const COLOR_MUTED = "#94a3b8";

const ITEMS = [
  "Mentorship",
  "Learning effort",
  "Community service",
  "Sustainability actions",
];

const STAGGER_DELAY = 12;

/**
 * Problem scene - Current systems overlook meaningful contribution
 */
export const ProblemScene: React.FC = () => {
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

  const titleY = interpolate(titleProgress, [0, 1], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(
    frame,
    [35, 50],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fontSize = Math.max(42, Math.round(width * 0.048));
  const subFontSize = Math.max(24, Math.round(width * 0.028));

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
            marginBottom: 24,
          }}
        >
          Current systems reward financial capital
        </div>
        <div
          style={{
            color: COLOR_MUTED,
            fontSize: subFontSize,
            opacity: subtitleOpacity,
            lineHeight: 1.5,
            marginBottom: 48,
          }}
        >
          While overlooking meaningful human contribution
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "center",
          maxWidth: 800,
        }}
      >
        {ITEMS.map((item, i) => {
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
              key={item}
              style={{
                padding: "16px 24px",
                backgroundColor: "rgba(0, 212, 170, 0.12)",
                borderRadius: 12,
                border: "1px solid rgba(0, 212, 170, 0.3)",
                color: COLOR_ACCENT,
                fontSize: Math.max(22, Math.round(width * 0.025)),
                fontWeight: 600,
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              {item}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
