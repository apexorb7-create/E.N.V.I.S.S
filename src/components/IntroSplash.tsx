import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

interface IntroSplashProps {
  onComplete: () => void;
}

const LETTERS = ["E", ".", "N", ".", "V", ".", "I", ".", "S", ".", "S"];

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const exitDelay = prefersReducedMotion ? 500 : 2550;
    const finishDelay = prefersReducedMotion ? 700 : 3150;

    const exitTimer = window.setTimeout(() => setExiting(true), exitDelay);
    const doneTimer = window.setTimeout(() => onComplete(), finishDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => onComplete(), 220);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        onClick={handleSkip}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16] text-slate-100 overflow-hidden select-none cursor-pointer"
        aria-label="E.N.V.I.S.S Opening Sequence"
      >
        {/* Subtle orbital telemetry grid & aperture lines */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Synchronized expanding orbital rings */}
        <motion.div
          initial={prefersReducedMotion ? { scale: 1, opacity: 0.25 } : { scale: 0.55, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.28 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-cyan-500/35 pointer-events-none"
        />
        <motion.div
          initial={prefersReducedMotion ? { scale: 1, opacity: 0.15 } : { scale: 0.4, opacity: 0 }}
          animate={{ scale: 1.08, opacity: 0.16 }}
          transition={{ duration: 1.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] rounded-full border border-amber-500/25 pointer-events-none"
        />

        {/* Horizontal calibration hairline */}
        <motion.div
          initial={prefersReducedMotion ? { scaleX: 1, opacity: 0.25 } : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.25 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none"
        />

        {/* Center Synchronized Emblem & Brand Lockup */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
          {/* Emblem Medallion */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.78, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-b from-[#8E6A47]/60 via-[#5F593A]/40 to-cyan-500/40 shadow-2xl"
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-[#EDE9DF] flex items-center justify-center border border-[#8E6A47]/40">
              {!imgFailed ? (
                <motion.img
                  src="/assets/aistudio/IMG_1184_301ff34d.jpeg"
                  alt="Lanetius Industries & Team Helix Emblem"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-2xl font-bold text-[#6A1214]">
                  HELIX
                </span>
              )}
            </div>
          </motion.div>

          {/* Synchronized Letter-by-Letter Title */}
          <div className="mt-7 flex items-center justify-center gap-0.5 sm:gap-1 font-display text-3xl sm:text-5xl font-bold tracking-[0.14em] text-white">
            {LETTERS.map((char, i) => (
              <motion.span
                key={i}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 14, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : 0.48 + i * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={char === "." ? "text-cyan-400" : "text-white"}
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 text-xs sm:text-sm font-mono tracking-wide text-slate-300"
          >
            Environmental Intelligence &amp; Scenario Simulation System
          </motion.p>

          {/* Powered by attribution */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 pt-4 border-t border-slate-800/90 text-[11px] sm:text-xs font-mono text-slate-400"
          >
            Powered by: Lanetius Industries &amp; team &ldquo;<span className="italic">helix</span>&rdquo;
          </motion.div>

          {/* Subtle progress bar */}
          <div className="mt-6 w-44 h-0.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.3 : 2.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#8E6A47] via-cyan-400 to-emerald-400"
            />
          </div>

          <span className="mt-4 text-[10px] font-mono text-slate-500">
            Click anywhere to enter
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
