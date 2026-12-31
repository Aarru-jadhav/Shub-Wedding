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
  logo: "/logo.png",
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


export default function Hero({ onOpen, onLenisReady }) {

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

  // Audio Reference

  const audioRef = useRef(null);

  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");

  const [musicPlaying, setMusicPlaying] = useState(false);


  // Start Background Music

  const playMusic = () => {

    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.5;

    audio.play().catch((error) => {

      console.log("Audio playback error:", error);

      setMusicPlaying(false);

    });

  };


  // Music ON / OFF

  const toggleMusic = () => {

    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {

      playMusic();

    } else {

      audio.pause();

    }

  };


  // Preload Images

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


  // Smooth Scrolling with Lenis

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
    ) {

      onLenisReady?.(null);

      return;

    }

    const lenis = new Lenis({

      duration: 1.2,
      smoothWheel: true,
      autoRaf: true,

    });

    onLenisReady?.(lenis);

    return () => {

      lenis.destroy();

      onLenisReady?.(null);

    };

  }, [opened, onLenisReady]);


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

    onOpen?.();

  };


  // Skip Introduction

  const handleSkip = () => {

    timelineRef.current?.kill();

    if (!playingRef.current) {

      playMusic();

    }

    playingRef.current = true;

    finishIntro();

  };


  // Main Opening Animation

  const handleOpen = () => {

    if (!ready || playingRef.current) return;

    playingRef.current = true;


    // Start Music Immediately on Tap

    playMusic();


    // Start Opening Animation

    setOpening(true);

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {

      finishIntro();

      return;

    }

    const revealItems =
      introRef.current.querySelectorAll("[data-reveal]");

    gsap.set(revealItems, {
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


    // Tap to Open Disappears

    tl.to(buttonRef.current, {
      autoAlpha: 0,
      duration: 0.35,
    })


      // Gate Opening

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


      // Curtain Opening

      .addLabel("curtainOpen", "+=0.25")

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


      // Logo, Names and Details Reveal

      .to(
        revealItems,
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
      className="relative mx-auto h-[100dvh]
                 w-full max-w-[500px]
                 overflow-hidden bg-[#F4EDDF]"
    >

      {/* Background Music */}

      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
        onError={() => setMusicPlaying(false)}
      />


      {/* Garden Background */}

      <img
        src={ASSETS.background}
        alt=""
        className="absolute inset-0 h-full
                   w-full object-fill"
      />


      {/* Wedding Introduction */}

      <div
        ref={introRef}
        aria-hidden={!opened}
        className="invisible absolute inset-0
                   z-10 flex flex-col items-center
                   justify-center px-5 pb-[12svh]
                   text-center opacity-0
                   mix-blend-multiply"
      >

        {/* Wedding Logo */}

        <div data-reveal className="mb-5">

          <img
            src={ASSETS.logo}
            alt="Wedding Logo"
            className="h-[150px] w-[150px]
                       object-contain brightness-[1.05]"
          />

        </div>


        {/* Couple Names */}

        <h1
          data-reveal
          className="relative left-3 whitespace-nowrap
                     text-[clamp(29px,8.7vw,48px)]
                     leading-tight text-center
                     text-[#657452]"
          style={{
            fontFamily: '"Dancing Script", cursive',
            fontWeight: 700,
          }}
        >

          Shubh

          <span
            className="mx-1.5 font-lora
                       text-[0.55em] italic
                       text-[#B08E60]"
          >
            &amp;
          </span>

          Samiksha

        </h1>


        {/* Wedding Announcement */}

        <p
          data-reveal
          className="mt-2 font-lora
                     text-[clamp(14px,3.8vw,17px)]
                     italic leading-relaxed
                     text-[#657452]"
        >
          are getting married
        </p>


        {/* Golden Decorative Separator */}

        <div
          data-reveal
          aria-hidden="true"
          className="my-[clamp(12px,2.5svh,22px)]
                     flex w-[120px] items-center
                     justify-center gap-2"
        >

          <span className="h-px flex-1 bg-[#B99A69]" />

          <span
            className="h-1.5 w-1.5 rotate-45
                       bg-[#B99A69]"
          />

          <span className="h-px flex-1 bg-[#B99A69]" />

        </div>


        {/* Wedding Date */}

        <p
          data-reveal
          className="font-lora
                     text-[clamp(13px,3.7vw,17px)]
                     font-semibold leading-relaxed
                     text-[#657452]"
        >
          January 28th &amp; 29th, 2027
        </p>


        {/* Wedding Venue */}

        <p
          data-reveal
          className="mt-2 font-lora
                     text-[clamp(13px,3.5vw,16px)]
                     leading-relaxed text-[#8B795D]"
        >
          Golden Leaves, Indore
        </p>

      </div>


      {/* Opening Screen */}

      {!opened && (
        <>

          {/* Golden Curtains */}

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


          {/* Sage Green Gates */}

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


          {/* Skip Intro */}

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


      {/* Floating Music Button */}

      {(opening || opened) && (

        <button
          type="button"
          onClick={toggleMusic}
          aria-label={
            musicPlaying ? "Pause music" : "Play music"
          }
          aria-pressed={musicPlaying}
          className={`wedding-music-button ${
            musicPlaying ? "music-playing" : ""
          }`}
        >

          {musicPlaying ? "Ⅱ" : "♫"}

        </button>

      )}


      {/* Music Button Styling */}

      <style>{`

        .wedding-music-button {

          position: fixed;

          right: max(
            18px,
            calc((100vw - 500px) / 2 + 18px)
          );

          bottom: calc(
            24px + env(safe-area-inset-bottom)
          );

          z-index: 999;

          width: 46px;
          height: 46px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #B99A69;
          border-radius: 50%;

          background: #657452;
          color: #FFF4E1;

          font-size: 21px;

          cursor: pointer;

          box-shadow: 0 3px 12px #00000025;

          transition: transform 0.3s ease;

        }

        .wedding-music-button:active {

          transform: scale(0.93);

        }

        .music-playing {

          animation: weddingMusicPulse 2.5s infinite;

        }

        @keyframes weddingMusicPulse {

          0%, 100% {

            box-shadow: 0 0 0 0 #65745230;

          }

          50% {

            box-shadow: 0 0 0 7px #65745215;

          }

        }

        @media (prefers-reduced-motion: reduce) {

          .music-playing {

            animation: none;

          }

        }

      `}</style>

    </section>
  );
}