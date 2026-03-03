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
const COLOR_MUTED = "#94a3b8";

// WhatsApp-based app demo steps for DRP in Action
const DEMO_STEPS = [
  {
    filename: "WhatsApp Image 2026-03-03 at 4.17.26 PM.jpeg",
    title: "See your sovereign DRP status",
    caption:
      "A quantum-safe dashboard shows your current trust score, RIGHTS supply, and Elder activity.",
  },
  {
    filename: "WhatsApp Image 2026-03-03 at 4.17.27 PM.jpeg",
    title: "Submit a real-world activity signal",
    caption:
      "You log verified contributions ? like education, sustainability, or community work ? without exposing raw data.",
  },
  {
    filename: "WhatsApp Image 2026-03-03 at 4.17.27 PM (1).jpeg",
    title: "Track contributions on-chain",
    caption:
      "The contribution ledger records PoAT events with encrypted evidence, preserving privacy and integrity.",
  },
  {
    filename: "WhatsApp Image 2026-03-03 at 4.17.28 PM (1).jpeg",
    title: "Vote with RIGHTS in protocol governance",
    caption:
      "You help steer upgrades ? from water rights oracles to post-quantum signatures ? using RIGHTS voting power.",
  },
  {
    filename: "WhatsApp Image 2026-03-03 at 4.17.28 PM.jpeg",
    title: "Bridge your DRP state to other networks",
    caption:
      "A universal network bridge anchors your verified status into external ecosystems without leaking sensitive data.",
  },
] as const;

const STEP_DURATION = 450; // 15 seconds per step at 30 fps

/**
 * DRP in Action - phone demo walkthrough using WhatsApp screenshots
 */
export const ImagesGalleryScene: React.FC = () => {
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

  const stepIndex = Math.min(
    Math.floor(frame / STEP_DURATION),
    DEMO_STEPS.length - 1,
  );
  const localFrame = frame - stepIndex * STEP_DURATION;

  const cardProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 120 },
    durationInFrames: 30,
  });

  const cardOpacity = interpolate(cardProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardTranslateY = interpolate(cardProgress, [0, 1], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneWidth = Math.min(420, width * 0.3);
  const phoneHeight = phoneWidth * 2;

  const currentStep = DEMO_STEPS[stepIndex];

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
          color: COLOR_TEXT,
          fontSize: Math.max(36, Math.round(width * 0.042)),
          fontWeight: 700,
          opacity: titleOpacity,
          marginBottom: 16,
          textAlign: "center",
        }}
      >
        DRP in Action
      </div>
      <div
        style={{
          color: COLOR_MUTED,
          fontSize: Math.max(20, Math.round(width * 0.022)),
          textAlign: "center",
          maxWidth: 780,
          marginBottom: 40,
        }}
      >
        A quick walkthrough of how the DRP Sovereign Interface turns real-world
        contributions into quantum-safe, AI-verified on-chain trust.
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          width: "100%",
          maxWidth: 1200,
        }}
      >
        <div
          style={{
            opacity: cardOpacity,
            transform: `translateY(${cardTranslateY}px)`,
            borderRadius: 32,
            padding: 12,
            background:
              "radial-gradient(circle at top, rgba(148, 163, 184, 0.25), transparent 60%)",
          }}
        >
          <div
            style={{
              width: phoneWidth,
              height: phoneHeight,
              borderRadius: 28,
              overflow: "hidden",
              border: "1px solid rgba(148,163,184,0.6)",
              backgroundColor: "#020617",
              boxShadow:
                "0 18px 40px rgba(15,23,42,0.8), 0 0 0 1px rgba(15,23,42,0.8)",
            }}
          >
            <Img
              src={staticFile(currentStep.filename)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        <div
          style={{
            maxWidth: 520,
            opacity: cardOpacity,
            transform: `translateY(${cardTranslateY}px)`,
          }}
        >
          <div
            style={{
              color: COLOR_TEXT,
              fontSize: Math.max(28, Math.round(width * 0.03)),
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            {currentStep.title}
          </div>
          <div
            style={{
              color: COLOR_MUTED,
              fontSize: Math.max(20, Math.round(width * 0.022)),
              lineHeight: 1.5,
            }}
          >
            {currentStep.caption}
          </div>
          <div
            style={{
              marginTop: 24,
              color: COLOR_MUTED,
              fontSize: 14,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Step {stepIndex + 1} of {DEMO_STEPS.length}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

