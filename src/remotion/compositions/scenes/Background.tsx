import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // Slow-moving gradient orbs
  const orb1X = 25 + Math.sin(time * 0.15) * 12;
  const orb1Y = 30 + Math.cos(time * 0.12) * 10;
  const orb2X = 70 + Math.sin(time * 0.1 + 2) * 15;
  const orb2Y = 65 + Math.cos(time * 0.08 + 1) * 12;
  const orb3X = 50 + Math.sin(time * 0.18 + 4) * 10;
  const orb3Y = 20 + Math.cos(time * 0.14 + 3) * 8;

  // Phase shift for color intensity
  const pulse1 = 0.18 + Math.sin(time * 0.3) * 0.06;
  const pulse2 = 0.14 + Math.sin(time * 0.25 + 1) * 0.05;
  const pulse3 = 0.1 + Math.sin(time * 0.35 + 2) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#09090B" }}>
      {/* Animated gradient orbs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at ${orb1X}% ${orb1Y}%, rgba(245,107,61,${pulse1}), transparent 45%),
            radial-gradient(circle at ${orb2X}% ${orb2Y}%, rgba(168,85,247,${pulse2}), transparent 50%),
            radial-gradient(circle at ${orb3X}% ${orb3Y}%, rgba(245,158,61,${pulse3}), transparent 40%)
          `,
        }}
      />

      {/* Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(180deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.5,
        }}
      />

      {/* Edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
