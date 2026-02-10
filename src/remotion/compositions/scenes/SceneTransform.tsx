import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  Img,
} from "remotion";
import {
  FadeInChars,
  FadeInWords,
} from "../../library/components/text/TextAnimation";
import { Glow } from "../../library/components/effects/Glow";
import { ShapeAnimation } from "../../library/components/effects/ShapeAnimation";

const LOGO_URL =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/superlinks/1770717138733_kilox7nn8pe_superlinks_logo.png";

/**
 * Scene 2: Transformation — "Meet Superlinks"
 * VO: "Not anymore. Meet Superlinks — the AI-powered platform that turns
 *      your expertise into income."
 * Duration: ~8s = 240 frames
 */
export const SceneTransform: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Not anymore" — dramatic beat
  const notAnymoreOpacity = interpolate(frame, [0, 8, 15], [0, 1, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const notAnymoreFade = interpolate(frame, [40, 55], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo entrance
  const logoEntrance = interpolate(frame, [50, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  // "Meet Superlinks" text
  const meetTextStart = 60;

  // Subtitle entrance
  const subtitleStart = 100;

  // Light burst at entrance
  const burstOpacity = interpolate(
    frame,
    [48, 55, 70, 90],
    [0, 0.6, 0.3, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Floating particles of light
  const particles = Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const speed = 0.8 + (i % 3) * 0.3;
    const radius = 120 + Math.sin(frame / fps * speed + i) * 40;
    const x = 50 + Math.cos(angle + frame / fps * 0.3) * (radius / 10);
    const y = 45 + Math.sin(angle + frame / fps * 0.3) * (radius / 14);
    const size = 3 + (i % 3) * 2;
    const opacity = interpolate(frame, [55 + i * 3, 70 + i * 3], [0, 0.6], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * (0.3 + Math.sin(frame / fps * 2 + i) * 0.3);

    return { x, y, size, opacity };
  });

  return (
    <AbsoluteFill>
      {/* Light burst */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,107,61,0.4) 0%, rgba(245,107,61,0.1) 40%, transparent 70%)",
          opacity: burstOpacity,
          pointerEvents: "none",
        }}
      />

      {/* "Not anymore." dramatic beat */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: notAnymoreOpacity * notAnymoreFade,
        }}
      >
        <FadeInChars
          className="text-[52px] font-bold text-white italic"
          stagger={0.04}
          duration={0.4}
          ease="power3.out"
        >
          Not anymore.
        </FadeInChars>
      </div>

      {/* Logo + "Meet Superlinks" */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${logoEntrance})`,
          opacity: logoEntrance,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <Glow color="#F56B3D" intensity={30} pulsate pulseDuration={3} pulseMin={0.4} layers={2}>
          <Img
            src={LOGO_URL}
            style={{
              width: 130,
              height: 130,
              borderRadius: 28,
            }}
          />
        </Glow>
      </div>

      {/* "Meet Superlinks" */}
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "80%",
          opacity: frame >= meetTextStart ? 1 : 0,
        }}
      >
        <FadeInChars
          className="text-[56px] font-extrabold text-white tracking-tight"
          stagger={0.025}
          duration={0.5}
          ease="back.out(1.5)"
          startFrom={meetTextStart}
        >
          Meet <span style={{ color: "#F56B3D" }}>Superlinks</span>
        </FadeInChars>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          top: "64%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          width: "70%",
          opacity: frame >= subtitleStart ? 1 : 0,
        }}
      >
        <FadeInWords
          className="text-[26px] text-white/70 font-medium leading-relaxed"
          style={{ textWrap: "balance" }}
          stagger={0.06}
          duration={0.5}
          startFrom={subtitleStart}
        >
          The AI-powered platform that turns your expertise into income.
        </FadeInWords>
      </div>

      {/* Orbiting particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: "#F56B3D",
            boxShadow: `0 0 ${p.size * 3}px rgba(245,107,61,0.5)`,
            opacity: p.opacity,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      {/* Decorative shapes */}
      <div style={{ position: "absolute", bottom: "8%", right: "10%", opacity: 0.12 }}>
        <ShapeAnimation shape="hexagon" animation="rotate" size={70} color="rgba(245,107,61,0.4)" strokeColor="rgba(245,107,61,0.4)" strokeWidth={2} speed={0.1} />
      </div>
    </AbsoluteFill>
  );
};
