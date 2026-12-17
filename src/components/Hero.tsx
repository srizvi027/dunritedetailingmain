"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import LoopVideo from "./LoopVideo";
import { MEDIA, SITE } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

function useLoaderDone() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const w = window as unknown as { __drLoaded?: boolean };
    if (w.__drLoaded) {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener("dr:loader-done", on);
    // safety net so content can never stay hidden
    const t = setTimeout(on, 4000);
    return () => {
      window.removeEventListener("dr:loader-done", on);
      clearTimeout(t);
    };
  }, []);
  return ready;
}

function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      speed: number;
      drift: number;
      opacity: number;
    }> = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const targetCount = Math.max(45, Math.floor(rect.width / 22));
      particles.length = 0;
      for (let i = 0; i < targetCount; i += 1) {
        particles.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          radius: 0.7 + Math.random() * 1.8,
          speed: 0.25 + Math.random() * 0.75,
          drift: (Math.random() - 0.5) * 0.35,
          opacity: 0.25 + Math.random() * 0.55,
        });
      }
    };

    let frame = 0;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      context.clearRect(0, 0, rect.width, rect.height);

      for (const particle of particles) {
        particle.y += particle.speed;
        particle.x += particle.drift + Math.sin(particle.y * 0.012) * 0.12;

        if (particle.y > rect.height + 4) {
          particle.y = -4;
          particle.x = Math.random() * rect.width;
        }
        if (particle.x > rect.width + 4) particle.x = -4;
        if (particle.x < -4) particle.x = rect.width + 4;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        context.fill();
      }

      frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      aria-hidden
    />
  );
}

function HolidayLights() {
  return (
    <div className="holiday-lights pointer-events-none absolute left-0 right-0 top-[108px] z-[6] h-10 overflow-hidden" aria-hidden>
      <div className="holiday-wire absolute left-[-2%] right-[-2%] top-2 h-4 rotate-[-1deg]" />
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className={`holiday-bulb holiday-bulb-${index % 4}`}
          style={{ left: `${2 + index * 5.65}%`, animationDelay: `${index * 0.16}s` }}
        />
      ))}
    </div>
  );
}

function Line({
  children,
  ready,
  delay,
  className,
}: {
  children: React.ReactNode;
  ready: boolean;
  delay: number;
  className: string;
}) {
  return (
    <span className="block overflow-hidden pb-[0.4em] -mb-[0.4em] pr-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "170%" }}
        animate={ready ? { y: "0%" } : { y: "170%" }}
        transition={{ duration: 1.15, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useLoaderDone();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const backgroundFade = useTransform(scrollYProgress, [0.85, 1], [1, 0]);

  const fadeUp = (d: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    transition: { duration: 0.9, ease: EASE, delay: d },
  });

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black text-center"
      aria-label="Introduction"
    >
      {/* Full-bleed video background */}
      <motion.div
        style={{ opacity: backgroundFade }}
        className="pointer-events-none fixed inset-0 z-0"
      >
        <motion.div
          className="relative h-full w-full overflow-hidden"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={ready ? { clipPath: "inset(0% 0 0 0)" } : { clipPath: "inset(100% 0 0 0)" }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        >
          <LoopVideo
            src={MEDIA.hero.src}
            poster={MEDIA.hero.poster}
            label="Dun-Rite technician steam-cleaning a supercar interior"
            className="opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
          <div className="hex-bg absolute inset-0 opacity-30" />
        </motion.div>
      </motion.div>

      <Snowfall />
      <HolidayLights />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-center px-5 pb-10 pt-28 sm:px-8 md:pb-14 lg:px-12"
      >
        <h1 className="mx-auto font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[clamp(1.9rem,8.5vw,3.8rem)] md:text-[clamp(3.4rem,8vw,8rem)]">
          <Line ready={ready} delay={0.25} className="type-3d">Mobile Auto</Line>
          <Line ready={ready} delay={0.38} className="type-3d">Detailing in</Line>
          <Line ready={ready} delay={0.51} className="type-pink">Myrtle Beach, SC</Line>
        </h1>

        <motion.p
          {...fadeUp(0.9)}
          className="accent mx-auto mt-6 text-2xl text-white sm:text-4xl"
        >
          Your Vehicle. Redefined.
        </motion.p>

        <motion.p
          {...fadeUp(0.98)}
          className="mx-auto mt-6 max-w-md text-base leading-relaxed text-silver md:max-w-lg md:text-lg"
        >
          Mobile detailing at your home or office, with in-studio paint protection when your
          vehicle needs it.
        </motion.p>

        <motion.div {...fadeUp(1.1)} className="mx-auto mt-6 flex w-fit flex-col gap-3 sm:flex-row">
          <Link
            href="/services"
            className="btn btn-pink group relative w-[180px] overflow-hidden"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-30 group-focus-visible:opacity-30"
              style={{ backgroundImage: `url('${MEDIA.instagramRaptor.src}')` }}
            />
            Services
          </Link>
          <a
            href={SITE.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost w-[180px]"
            aria-label="Book Now with Dun-Rite Detailing"
          >
            Book Now
          </a>
        </motion.div>
      </motion.div>

    </section>
  );
}
