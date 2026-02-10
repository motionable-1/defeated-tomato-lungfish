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
  FadeInChars,
  FadeInWords,
} from "../../library/components/text/TextAnimation";
import { LogoReveal } from "../../library/components/effects/LogoReveal";
import { Glow, AnimatedGlow } from "../../library/components/effects/Glow";
import { ShapeAnimation } from "../../library/components/effects/ShapeAnimation";

const LOGO_URL =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/superlinks/1770717138733_kilox7nn8pe_superlinks_logo.png";

/**
 * Scene 5: Logo reveal + CTA
 * VO: "Superlinks. Build it. Launch it. Own it."
 * Duration: ~6s = 180 frames + 30f buffer = 210 frames
 */
export const SceneLogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance with glow burst
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 80, mass: 0.6 },
    durationInFrames: 40,
  });

  // Brand name entrance
  const nameStart = 25;

  // Tagline entrance
  const taglineStart = 55;

  // CTA button entrance
  const ctaStart = 85;
  const ctaProgress = spring({
    frame: frame - ctaStart,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  // Glow intensity ramp
  const glowIntensity = interpolate(frame, [0, 30, 60], [0, 35, 20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Background ring expansion
  const ringScale = interpolate(frame, [5, 50], [0, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = interpolate(frame, [5, 20, 50], [0, 0.15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating sparkles
  const sparkles = Array.from({ length: 16 }).map((_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const baseRadius = 100 + (i % 4) * 40;
    const t = frame / fps;
    const radius = baseRadius + Math.sin(t * 1.5 + i * 0.8) * 20;
    const x = 50 + Math.cos(angle + t * 0.2) * (radius / 10);
    const y = 42 + Math.sin(angle + t * 0.2) * (radius / 14);
    const size = 2 + (i % 3) * 1.5;
    const delay = 10 + i * 3;
    const opacity = interpolate(frame, [delay, delay + 15], [0, 0.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * (0.3 + Math.sin(t * 2 + i) * 0.3);
    return { x, y, size, opacity };
  });

  return (
    <AbsoluteFill>
      {/* Expanding ring */}
      <div
        style={{
          position: "absolute",
          top: "36%",
          left: "50%",
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: "2px solid rgba(245,107,61,0.3)",
          transform: `translate(-50%, -50%) scale(${ringScale})`,
          opacity: ringOpacity,
        }}
      />

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          left: "50%",
          transform: `translate(-50%, -50%)`,
        }}
      >
        <LogoReveal revealStyle="glow" glowColor="#F56B3D" duration={1} glowIntensity={1.5}>
          <AnimatedGlow color="#F56B3D" intensity={glowIntensity} layers={3} pulsateAfter pulseDuration={2.5} pulseMin={0.5}>
            <Img
              src={LOGO_URL}
              style={{
                width: 150,
                height: 150,
                borderRadius: 32,
              }}
            />
          </AnimatedGlow>
        </LogoReveal>
      </div>

      {/* Brand name: "Superlinks" */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          opacity: frame >= nameStart ? 1 : 0,
        }}
      >
        <FadeInChars
          className="text-[68px] font-extrabold tracking-tight"
          style={{ color: "#FFFFFF" }}
          stagger={0.035}
          duration={0.5}
          ease="back.out(1.7)"
          startFrom={nameStart}
        >
          Superlinks
        </FadeInChars>
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          top: "63%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          width: "70%",
          opacity: frame >= taglineStart ? 1 : 0,
        }}
      >
        <FadeInWords
          className="text-[28px] font-semibold text-white/70 leading-relaxed"
          style={{ textWrap: "balance" }}
          stagger={0.07}
          startFrom={taglineStart}
        >
          Build it. Launch it. Own it.
        </FadeInWords>
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: "absolute",
          top: "76%",
          left: "50%",
          transform: `translate(-50%, 0) scale(${0.8 + ctaProgress * 0.2})`,
          opacity: ctaProgress,
        }}
      >
        <div
          style={{
            padding: "16px 44px",
            borderRadius: 14,
            background: "linear-gradient(135deg, #F56B3D, #E04E1F)",
            color: "#fff",
            fontSize: 22,
            fontWeight: 700,
            boxShadow: "0 0 30px rgba(245,107,61,0.4), 0 4px 20px rgba(0,0,0,0.3)",
            letterSpacing: "0.02em",
          }}
        >
          Start Building Free →
        </div>
      </div>

      {/* Sparkles */}
      {sparkles.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            backgroundColor: i % 3 === 0 ? "#F56B3D" : "#fff",
            boxShadow: `0 0 ${s.size * 4}px ${i % 3 === 0 ? "rgba(245,107,61,0.6)" : "rgba(255,255,255,0.4)"}`,
            opacity: s.opacity,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      {/* Corner accents */}
      <div style={{ position: "absolute", top: "8%", left: "6%", opacity: 0.1 }}>
        <ShapeAnimation shape="star" animation="rotate" size={35} color="#F56B3D" speed={0.1} />
      </div>
      <div style={{ position: "absolute", bottom: "6%", right: "6%", opacity: 0.08 }}>
        <ShapeAnimation shape="hexagon" animation="breathe" size={40} color="#A855F7" speed={0.2} />
      </div>
    </AbsoluteFill>
  );
};
