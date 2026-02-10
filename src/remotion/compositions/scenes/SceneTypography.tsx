import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  spring,
} from "remotion";
import {
  FadeInChars,
  FadeInWords,
  WaveText,
} from "../../library/components/text/TextAnimation";
import { ShapeAnimation } from "../../library/components/effects/ShapeAnimation";

/**
 * Scene 4: Bold typography — "Turn Your Knowledge Into Income"
 * VO: "Turn your knowledge into income. One platform. Infinite possibilities."
 * Duration: ~8s = 240 frames
 */
export const SceneTypography: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: "Turn Your Knowledge Into Income" (0-140f)
  const heroOpacity = interpolate(frame, [0, 10, 140, 165], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated underline for "Income"
  const underlineWidth = interpolate(frame, [40, 70], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Phase 2: "One Platform. Infinite Possibilities." (150-240f)
  const taglineOpacity = interpolate(frame, [150, 165, 230, 240], [0, 1, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ambient floating orbs
  const orbs = Array.from({ length: 6 }).map((_, i) => {
    const angle = (i / 6) * Math.PI * 2;
    const radius = 200 + Math.sin(frame / fps * 0.5 + i * 2) * 50;
    const x = 50 + Math.cos(angle + frame / fps * 0.15) * (radius / 12);
    const y = 50 + Math.sin(angle + frame / fps * 0.15) * (radius / 18);
    const size = 80 + i * 20;
    const opacity = 0.04 + Math.sin(frame / fps + i) * 0.02;
    return { x, y, size, opacity, color: i % 2 === 0 ? "#F56B3D" : "#A855F7" };
  });

  return (
    <AbsoluteFill>
      {/* Ambient orbs */}
      {orbs.map((orb, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${orb.color}, transparent)`,
            opacity: orb.opacity,
            transform: "translate(-50%, -50%)",
            filter: "blur(40px)",
          }}
        />
      ))}

      {/* Phase 1: Hero text */}
      <div
        style={{
          position: "absolute",
          top: "36%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "85%",
          opacity: heroOpacity,
        }}
      >
        <WaveText
          className="text-[64px] font-extrabold text-white leading-[1.15] tracking-tight"
          style={{ textWrap: "balance" }}
          stagger={0.03}
          duration={0.6}
          amplitude={35}
        >
          Turn Your Knowledge Into{" "}
          <span style={{ position: "relative", display: "inline-block" }}>
            <span style={{ color: "#F56B3D" }}>Income</span>
            <span
              style={{
                position: "absolute",
                bottom: -6,
                left: 0,
                width: `${underlineWidth}%`,
                height: 4,
                borderRadius: 2,
                background: "linear-gradient(90deg, #F56B3D, #A855F7)",
              }}
            />
          </span>
        </WaveText>
      </div>

      {/* Phase 2: Tagline */}
      <div
        style={{
          position: "absolute",
          top: "58%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          width: "80%",
          opacity: taglineOpacity,
        }}
      >
        <FadeInChars
          className="text-[42px] font-bold tracking-tight"
          style={{ color: "rgba(255,255,255,0.9)" }}
          stagger={0.025}
          duration={0.5}
          ease="back.out(1.5)"
          startFrom={155}
        >
          One Platform. <span style={{ color: "#F56B3D" }}>Infinite Possibilities.</span>
        </FadeInChars>
      </div>

      {/* Decorative corner shapes */}
      <div style={{ position: "absolute", top: "10%", right: "8%", opacity: 0.12 }}>
        <ShapeAnimation shape="circle" animation="pulse" size={40} color="#F56B3D" speed={0.8} />
      </div>
      <div style={{ position: "absolute", bottom: "12%", left: "8%", opacity: 0.1 }}>
        <ShapeAnimation shape="ring" animation="rotate" size={55} color="rgba(168,85,247,0.4)" strokeColor="rgba(168,85,247,0.4)" strokeWidth={2} speed={0.12} />
      </div>
    </AbsoluteFill>
  );
};
