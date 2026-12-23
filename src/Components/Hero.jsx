import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const ASSETS = {
  gateLeft: "/gate-left.png",
  gateRight: "/gate-right.png",
  curtainLeft: "/curtain-left.webp",
  curtainRight: "/curtain-right.webp",
  background: "/intro-background.webp",
};

// Reusable Gate and Curtain Panel

function Panel({ panelRef, src, side }) {
  return (
    <div
      ref={panelRef}
      className={`absolute top-0 h-full w-1/2 overflow-hidden ${
        side === "left" ? "left-0" : "right-0"
      }`}
      style={{
        transformOrigin:
          side === "left" ? "left center" : "right center",
        backfaceVisibility: "hidden",
        willChange: "transform",
      }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className="pointer-events-none h-full w-full
                   select-none object-fill"
      />
    </div>
  );
}

export default function Hero() {
  const gateRef = useRef(null);
  const leftGateRef = useRef(null);
  const rightGateRef = useRef(null);

  const curtainRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);

  const introRef = useRef(null);
  const buttonRef = useRef(null);
  const timelineRef = useRef(null);
  const playingRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");

  // Preload all animation images

  useEffect(() => {
    let active = true;

    Promise.all(
      Object.values(ASSETS).map(
        (src) =>
          new Promise((resolve, reject) => {
            const img = new Image();

            img.onload = resolve;
            img.onerror = () => reject(new Error(src));

            img.src = src;
          })
      )
    )
      .then(() => {
        if (active) setReady(true);
      })
      .catch((err) => {
        if (active) {
          setError(`Missing image: ${err.message}`);
        }
      });

    return () => {
      active = false;
      timelineRef.current?.kill();
    };
  }, []);

  // Lock scrolling during introduction

  useEffect(() => {
    if (!opened) {
      const previous = document.body.style.overflow;

      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = previous;
      };
    }

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, [opened]);

  // Complete Introduction

  const finishIntro = () => {
    gsap.set(introRef.current, {
      autoAlpha: 1,
      y: 0,
    });

    gsap.set(
      introRef.current.querySelectorAll("[data-reveal]"),
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
      }
    );

    setOpening(false);
    setOpened(true);
  };

  // Skip Introduction

  const handleSkip = () => {
    timelineRef.current?.kill();
    playingRef.current = true;

    finishIntro();
  };

  // Main Opening Animation

  const handleOpen = () => {
    if (!ready || playingRef.current) return;

    playingRef.current = true;

    setOpening(true);

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      finishIntro();
      return;
    }

    const names =
      introRef.current.querySelectorAll("[data-reveal]");

    gsap.set(names, {
      autoAlpha: 0,
      y: 25,
      filter: "blur(6px)",
    });

    gsap.set(introRef.current, {
      autoAlpha: 1,
    });

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });

    timelineRef.current = tl;

    // Tap to Open disappears

    tl.to(buttonRef.current, {
      autoAlpha: 0,
      duration: 0.35,
    })

      // Stage 1: Gate Opening Animation

      .addLabel("gateOpen")

      .to(
        leftGateRef.current,
        {
          rotationY: -90,
          duration: 2.5,
          ease: "power2.inOut",
        },
        "gateOpen"
      )

      .to(
        rightGateRef.current,
        {
          rotationY: 90,
          duration: 2.5,
          ease: "power2.inOut",
        },
        "gateOpen"
      )

      .to(gateRef.current, {
        autoAlpha: 0,
        duration: 0.2,
      })

      // Small pause before curtain opening

      .addLabel("curtainOpen", "+=0.25")

      // Stage 2: Left Curtain Opening

      .to(
        leftCurtainRef.current,
        {
          xPercent: -105,
          scaleX: 0.72,
          duration: 2.2,
          ease: "power3.inOut",
        },
        "curtainOpen"
      )

      // Right Curtain Opening

      .to(
        rightCurtainRef.current,
        {
          xPercent: 105,
          scaleX: 0.72,
          duration: 2.2,
          ease: "power3.inOut",
        },
        "curtainOpen"
      )

      .to(curtainRef.current, {
        autoAlpha: 0,
        duration: 0.2,
      })

      // Stage 3: Couple Name Animation

      .to(
        names,
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.15,
          stagger: 0.22,
          ease: "power3.out",
        },
        "-=0.45"
      );
  };

  return (
    <section
      className="relative mx-auto h-[100svh]
                 w-full max-w-[500px]
                 overflow-hidden bg-[#F4EDDF]"
    >

      {/* Final Garden Background */}

      <img
        src={ASSETS.background}
        alt=""
        className="absolute inset-0 h-full
                   w-full object-fill"
      />

      {/* Couple Name Introduction */}

      <div
        ref={introRef}
        aria-hidden={!opened}
        className="invisible absolute inset-0
                   z-10 flex flex-col items-center
                   justify-center px-6 pb-[13svh]
                   text-center opacity-0"
      >

        <p
          data-reveal
          className="mb-7 font-lora text-[11px]
                     uppercase tracking-[4px]
                     text-[#8B795D]"
        >
          The Wedding Of
        </p>

        <h1
          className="flex flex-col items-center
                     leading-tight"
          style={{
            fontFamily: '"Dancing Script", cursive',
            fontWeight: 700,
          }}
        >

          {/* Groom */}

          <span
            data-reveal
            className="text-[clamp(48px,8.5svh,78px)]
                       text-[#657452]"
          >
            Shubh
          </span>

          {/* Ampersand */}

          <span
            data-reveal
            className="my-3 font-lora text-4xl
                       italic text-[#B08E60]"
          >
            &amp;
          </span>

          {/* Bride */}

          <span
            data-reveal
            className="text-[clamp(48px,8.5svh,78px)]
                       text-[#657452]"
          >
            Samiksha
          </span>

        </h1>

      </div>

      {!opened && (
        <>

          {/* Golden Curtains - Middle Layer */}

          <div
            ref={curtainRef}
            aria-hidden="true"
            className="pointer-events-none absolute
                       inset-0 z-20"
          >

            <Panel
              panelRef={leftCurtainRef}
              src={ASSETS.curtainLeft}
              side="left"
            />

            <Panel
              panelRef={rightCurtainRef}
              src={ASSETS.curtainRight}
              side="right"
            />

          </div>

          {/* Sage Green Gates - Front Layer */}

          <div
            ref={gateRef}
            className="absolute inset-0 z-30"
            style={{
              perspective: "1200px",
            }}
          >

            <Panel
              panelRef={leftGateRef}
              src={ASSETS.gateLeft}
              side="left"
            />

            <Panel
              panelRef={rightGateRef}
              src={ASSETS.gateRight}
              side="right"
            />

            {/* Tap to Open Button */}

            <button
              ref={buttonRef}
              type="button"
              onClick={handleOpen}
              disabled={!ready || opening}
              className="absolute left-1/2 top-[47%]
                         z-40 w-[66%]
                         -translate-x-1/2
                         -translate-y-1/2
                         cursor-pointer px-3 py-6
                         text-center font-lora
                         text-[clamp(10px,3.2vw,15px)]
                         font-semibold uppercase
                         tracking-[3px] text-[#50583D]
                         disabled:cursor-default"
            >
              {error || (
                ready ? "Tap to Open" : "Loading..."
              )}
            </button>

          </div>

          {/* Skip Intro Button */}

          {(opening || error) && (
            <button
              type="button"
              onClick={handleSkip}
              className="absolute bottom-6 left-1/2
                         z-50 -translate-x-1/2
                         rounded-full bg-[#F7EFE0]
                         px-5 py-2 font-lora
                         text-[10px] uppercase
                         tracking-[2px]
                         text-[#657452] shadow-sm"
            >
              Skip Intro
            </button>
          )}

        </>
      )}

    </section>
  );
}