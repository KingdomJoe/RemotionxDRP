import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import React from "react";
import { Sequence, staticFile } from "remotion";
import { IntroScene } from "./scenes/IntroScene";
import { LogoScene } from "./scenes/LogoScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { SolutionScene } from "./scenes/SolutionScene";
import { HowItWorksScene } from "./scenes/HowItWorksScene";
import { ImagesGalleryScene } from "./scenes/ImagesGalleryScene";
import { ImpactScene } from "./scenes/ImpactScene";
import { OutroScene } from "./scenes/OutroScene";

/**
 * DRP SaaS Video - Professional composition using TransitionSeries
 * Follows src/skills: transitions, typography, sequencing, spring-physics
 */

const FPS = 30;
const TRANSITION_DURATION = 15;

const SCENE_DURATIONS = {
  intro: 750, // ~25s
  logo: 450, // ~15s
  problem: 1050, // ~35s
  solution: 1350, // ~45s
  howItWorks: 1800, // ~60s
  gallery: 2250, // ~75s
  impact: 1200, // ~40s
  outro: 600, // ~20s
};

export const DRPSaaSVideo: React.FC = () => {
  return (
    <>
      {/* Voiceover with ~3 second visual lead-in */}
      <Sequence from={3 * FPS}>
        <Audio
          src={staticFile(
            "ElevenLabs_2026-03-03T18_00_52_Rachel_pre_sp100_s50_sb75_se0_b_m2.mp3",
          )}
        />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.intro}>
          <IntroScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.logo}>
          <LogoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.problem}>
          <ProblemScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.solution}>
          <SolutionScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.howItWorks}
        >
          <HowItWorksScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.gallery}>
          <ImagesGalleryScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.impact}>
          <ImpactScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.outro}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};

export const DRP_VIDEO_DURATION =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.logo +
  SCENE_DURATIONS.problem +
  SCENE_DURATIONS.solution +
  SCENE_DURATIONS.howItWorks +
  SCENE_DURATIONS.gallery +
  SCENE_DURATIONS.impact +
  SCENE_DURATIONS.outro -
  7 * TRANSITION_DURATION;
