import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  Img,
  spring,
} from "remotion";
import {
  FadeInWords,
  FadeInChars,
} from "../../library/components/text/TextAnimation";
import { ShapeAnimation } from "../../library/components/effects/ShapeAnimation";

/**
 * Scene 3: Features showcase — products, sales, analytics, AI
 * VO: "Build stunning products, launch beautiful pages, and start selling —
 *      all from one intelligent dashboard. No code. No stress.
 *      Just you, your vision, and AI doing the heavy lifting.
 *      From digital downloads to full launch campaigns — Superlinks handles it all.
 *      Smart analytics. Automated emails. Seamless payments.
 *      Everything flows through one platform designed for creators who move fast."
 * Duration: ~25s = 750 frames
 */

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
  index: number;
  accentColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  delay,
  index,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const float = Math.sin((frame / fps) * 1.5 + index * 1.2) * 4;

  return (
    <div
      style={{
        transform: `translateY(${(1 - entrance) * 60 + float}px) scale(${0.85 + entrance * 0.15})`,
        opacity: entrance,
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 20,
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        width: 260,
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          background: `${accentColor}15`,
          border: `1px solid ${accentColor}30`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={`https://api.iconify.design/${icon}.svg?color=${encodeURIComponent(accentColor)}&width=26`}
          style={{ width: 26, height: 26 }}
        />
      </div>
      <span style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>
        {title}
      </span>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>
        {description}
      </span>
    </div>
  );
};

export const SceneFeatures: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: "lucide:package", title: "Digital Products", description: "Build & sell courses, downloads, templates", accentColor: "#F56B3D", delay: 20 },
    { icon: "lucide:layout-dashboard", title: "Smart Dashboard", description: "One AI-powered command center", accentColor: "#A855F7", delay: 30 },
    { icon: "lucide:bar-chart-2", title: "Analytics", description: "Real-time insights on every sale", accentColor: "#3B82F6", delay: 40 },
    { icon: "lucide:mail", title: "Email Automation", description: "Campaigns that run themselves", accentColor: "#10B981", delay: 50 },
  ];

  // Phase 1: "Build stunning products..." headline (0-120f)
  // Phase 2: Feature cards (60-350f)
  // Phase 3: "No code. No stress." (180-300f)
  // Phase 4: "Everything flows..." (350-500f)
  // Phase 5: "Creators who move fast" (500-750f)

  const headlineOpacity = interpolate(frame, [0, 10, 130, 150], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Feature cards section
  const cardsOpacity = interpolate(frame, [60, 80, 320, 350], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "No code. No stress." overlay
  const noCodeOpacity = interpolate(frame, [180, 195, 280, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "Everything flows..." section
  const flowOpacity = interpolate(frame, [360, 380, 490, 510], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Big features text list
  const flowFeatures = [
    { text: "Smart Analytics", delay: 380 },
    { text: "Automated Emails", delay: 400 },
    { text: "Seamless Payments", delay: 420 },
  ];

  // "Creators who move fast" finale
  const finaleOpacity = interpolate(frame, [520, 545, 720, 745], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Phase 1: Build headline */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          width: "85%",
          opacity: headlineOpacity,
        }}
      >
        <FadeInWords
          className="text-[46px] font-bold text-white leading-tight"
          style={{ textWrap: "balance" }}
          stagger={0.05}
          duration={0.5}
        >
          Build stunning products. Launch beautiful pages. Start selling.
        </FadeInWords>
      </div>

      {/* Phase 2: Feature cards */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: 24,
          opacity: cardsOpacity,
        }}
      >
        {features.map((feature, i) => (
          <FeatureCard key={i} {...feature} index={i} />
        ))}
      </div>

      {/* Phase 3: "No code. No stress." overlay */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          opacity: noCodeOpacity,
        }}
      >
        <FadeInChars
          className="text-[40px] font-extrabold tracking-tight"
          style={{ color: "#F56B3D" }}
          stagger={0.03}
          duration={0.4}
          ease="back.out(1.7)"
          startFrom={185}
        >
          No code. No stress.
        </FadeInChars>
      </div>

      {/* Phase 4: "Everything flows..." */}
      <div
        style={{
          position: "absolute",
          top: "25%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          width: "80%",
          opacity: flowOpacity,
        }}
      >
        <FadeInWords
          className="text-[38px] font-bold text-white leading-tight"
          style={{ textWrap: "balance" }}
          stagger={0.05}
          startFrom={365}
        >
          Everything flows through one platform.
        </FadeInWords>
      </div>

      {/* Flow feature list */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          left: "50%",
          transform: "translate(-50%, 0)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          opacity: flowOpacity,
        }}
      >
        {flowFeatures.map((feat, i) => {
          const entryProgress = spring({
            frame: frame - feat.delay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity: entryProgress,
                transform: `translateX(${(1 - entryProgress) * 40}px)`,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: "#F56B3D",
                  boxShadow: "0 0 12px rgba(245,107,61,0.5)",
                }}
              />
              <span style={{ fontSize: 30, fontWeight: 600, color: "white" }}>
                {feat.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Phase 5: "Creators who move fast" */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "80%",
          opacity: finaleOpacity,
        }}
      >
        <FadeInWords
          className="text-[48px] font-extrabold text-white leading-tight"
          style={{ textWrap: "balance" }}
          stagger={0.06}
          startFrom={525}
        >
          Designed for creators who move fast.
        </FadeInWords>
        <div style={{ opacity: frame >= 580 ? 1 : 0 }}>
          <FadeInChars
            className="text-[24px] text-white/50 mt-6 font-medium"
            stagger={0.02}
            startFrom={580}
          >
            Just you, your vision, and AI doing the heavy lifting.
          </FadeInChars>
        </div>
      </div>

      {/* Decorative elements */}
      <div style={{ position: "absolute", top: "5%", left: "5%", opacity: 0.1 }}>
        <ShapeAnimation shape="diamond" animation="rotate" size={50} color="rgba(245,107,61,0.5)" speed={0.08} />
      </div>
      <div style={{ position: "absolute", bottom: "5%", right: "5%", opacity: 0.1 }}>
        <ShapeAnimation shape="star" animation="breathe" size={45} color="rgba(168,85,247,0.4)" speed={0.2} />
      </div>
    </AbsoluteFill>
  );
};
