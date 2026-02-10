import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing, Img } from "remotion";
import { FadeInWords, BlurReveal } from "../../library/components/text/TextAnimation";
import { ShapeAnimation } from "../../library/components/effects/ShapeAnimation";

/**
 * Scene 1: Hook / Problem — "Scattered tools, fragmented revenue"
 * VO: "You're a creator. You have the ideas, the knowledge, the passion.
 *      But launching a digital product? That used to mean juggling a dozen tools,
 *      wasting weeks on tech, and losing momentum before you even start."
 * Duration: ~9s = 270 frames
 */
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Floating tool icons that scatter
  const tools = [
    { icon: "lucide:mail", label: "Email", x: 15, y: 25, delay: 8 },
    { icon: "lucide:credit-card", label: "Payments", x: 75, y: 20, delay: 12 },
    { icon: "lucide:bar-chart-2", label: "Analytics", x: 25, y: 70, delay: 16 },
    { icon: "lucide:layout-dashboard", label: "Landing Pages", x: 80, y: 65, delay: 20 },
    { icon: "lucide:file-text", label: "Products", x: 50, y: 15, delay: 24 },
    { icon: "lucide:users", label: "Audience", x: 60, y: 75, delay: 28 },
  ];

  // After VO says "juggling a dozen tools" (~5s = 150f), scatter the icons outward
  const scatterStart = 150;
  const scatterProgress = interpolate(frame, [scatterStart, scatterStart + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // Red warning pulse after scatter
  const warningPulse = interpolate(
    frame,
    [scatterStart + 30, scatterStart + 50, scatterStart + 70],
    [0, 0.15, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill>
      {/* Hero text */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "80%",
        }}
      >
        <FadeInWords
          className="text-[58px] font-bold text-white leading-tight"
          style={{ textWrap: "balance" }}
          stagger={0.06}
          duration={0.5}
        >
          You&apos;re a Creator.
        </FadeInWords>

        <BlurReveal
          className="text-[28px] text-white/60 mt-6 font-medium leading-relaxed"
          style={{ textWrap: "balance" }}
          stagger={0.03}
          duration={0.6}
          startFrom={30}
        >
          Ideas. Knowledge. Passion.
        </BlurReveal>
      </div>

      {/* Scattered tool icons */}
      {tools.map((tool, i) => {
        const entryProgress = interpolate(frame, [tool.delay, tool.delay + 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.4)),
        });

        // Scatter outward direction
        const dx = (tool.x - 50) * 3 * scatterProgress;
        const dy = (tool.y - 45) * 3 * scatterProgress;
        const scatterRotate = scatterProgress * (i % 2 === 0 ? 25 : -25);

        // Floating animation
        const float = Math.sin((frame / fps) * 1.2 + i * 1.5) * 6;

        const opacity = entryProgress * (1 - scatterProgress * 0.8);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${tool.x + dx}%`,
              top: `${tool.y + dy + float * 0.15}%`,
              transform: `translate(-50%, -50%) scale(${entryProgress * (1 - scatterProgress * 0.3)}) rotate(${scatterRotate}deg)`,
              opacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={`https://api.iconify.design/${tool.icon}.svg?color=%23ffffff&width=28`}
                style={{ width: 28, height: 28 }}
              />
            </div>
            <span
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.5)",
                fontWeight: 500,
              }}
            >
              {tool.label}
            </span>
          </div>
        );
      })}

      {/* Chaos / struggle subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "50%",
          transform: "translate(-50%, 0)",
          textAlign: "center",
          width: "75%",
        }}
      >
        <FadeInWords
          className="text-[26px] text-white/50 font-medium leading-relaxed"
          style={{ textWrap: "balance" }}
          stagger={0.04}
          duration={0.5}
          startFrom={80}
        >
          Juggling a dozen tools. Losing momentum.
        </FadeInWords>
      </div>

      {/* Warning red pulse overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 50%, rgba(239,68,68,0.2), transparent 70%)",
          opacity: warningPulse,
          pointerEvents: "none",
        }}
      />

      {/* Floating decorative shapes */}
      <div style={{ position: "absolute", top: "8%", right: "8%", opacity: 0.15 }}>
        <ShapeAnimation shape="ring" animation="rotate" size={80} color="rgba(245,107,61,0.5)" strokeColor="rgba(245,107,61,0.5)" strokeWidth={2} speed={0.15} />
      </div>
      <div style={{ position: "absolute", bottom: "10%", left: "5%", opacity: 0.1 }}>
        <ShapeAnimation shape="triangle" animation="breathe" size={60} color="rgba(168,85,247,0.4)" speed={0.3} />
      </div>
    </AbsoluteFill>
  );
};
