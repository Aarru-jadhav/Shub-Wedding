import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const W = 1080;
const H = 1920;

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(src));
    img.src = src;
  });

const smooth = (value) => {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
};

export default function Hero() {
  const canvasRef = useRef(null);
  const introRef = useRef(null);
  const buttonRef = useRef(null);
  const drawRef = useRef(null);
  const timelineRef = useRef(null);
  const playingRef = useRef(false);

  const animation = useRef({
    unzip: 0,
    exit: 0,
  });

  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");

  // Load animation assets
  useEffect(() => {
    let active = true;

    Promise.all([
      loadImage("/left-fabric.png"),
      loadImage("/right-fabric.png"),
      loadImage("/diamond-pendant.png"),
    ])
      .then(([left, right, diamond]) => {
        if (!active) return;

        const ctx = canvasRef.current.getContext("2d");

        const draw = () => {
          const { unzip, exit } = animation.current;

          const zipperY = 1008 + unzip * 1092;
          const opening = smooth(unzip / 0.28);
          const offset = exit * 565;

          ctx.clearRect(0, 0, W, H);

          // Fabric deformation
          for (let y = 0; y < H; y += 12) {
            const h = Math.min(12, H - y);

            const gap =
              485 *
              opening *
              smooth((zipperY - y - h / 2) / 850);

            const width = 540 - gap;

            // Left fabric
            ctx.drawImage(
              left,
              0, y, 540, h,
              -offset, y, width, h
            );

            // Right fabric
            ctx.drawImage(
              right,
              540, y, 540, h,
              540 + gap + offset, y, width, h
            );
          }

          // Golden chain
          ctx.save();

          ctx.globalAlpha =
            1 - smooth(unzip / 0.32);

          const gold = ctx.createLinearGradient(
            535, 0, 545, 0
          );

          gold.addColorStop(0, "#B78B4D");
          gold.addColorStop(0.5, "#FFEBC4");
          gold.addColorStop(1, "#B78B4D");

          ctx.fillStyle = gold;

          ctx.fillRect(
            535,
            unzip * 900,
            10,
            Math.max(0, zipperY - unzip * 900)
          );

          ctx.restore();

          // Diamond pendant
          const diamondWidth = 118;

          const diamondHeight =
            diamondWidth *
            (diamond.height / diamond.width);

          ctx.drawImage(
            diamond,
            W / 2 - diamondWidth / 2,
            zipperY,
            diamondWidth,
            diamondHeight
          );
        };

        drawRef.current = draw;

        draw();
        setReady(true);
      })
      .catch((err) => {
        if (active) {
          setError(`Missing image: ${err.message}`);
        }
      });

    return () => {
      active = false;
      timelineRef.current?.kill();
      drawRef.current = null;
    };
  }, []);

  // Smooth scrolling after opening
  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = "";
      };
    }

    document.body.style.overflow = "";

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, [opened]);

  // Opening animation
  const handleOpen = () => {
    if (!ready || playingRef.current) return;

    playingRef.current = true;

    const revealItems =
      introRef.current.querySelectorAll("[data-reveal]");

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      gsap.set(introRef.current, {
        opacity: 1,
        y: 0,
      });

      setOpened(true);
      return;
    }

    // Initial text animation state
    gsap.set(revealItems, {
      opacity: 0,
      y: 25,
      filter: "blur(6px)",
    });

    const tl = gsap.timeline({
      onUpdate: () => drawRef.current?.(),
      onComplete: () => setOpened(true),
    });

    timelineRef.current = tl;

    // Tap to Open fade out
    tl.to(buttonRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.4,
    })

      // Diamond zipper movement
      .to(animation.current, {
        unzip: 1,
        duration: 2.8,
        ease: "power2.inOut",
      })

      // Fabric opening
      .to(animation.current, {
        exit: 1,
        duration: 0.9,
        ease: "power3.inOut",
      })

      // Introduction container reveal
      .to(introRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      })

      // Individual title and name animations
      .to(
        revealItems,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          stagger: 0.28,
          ease: "power3.out",
        },
        "-=0.2"
      );
  };

  return (
    <section
      className="relative mx-auto h-[100svh] w-full 
                 max-w-[500px] overflow-hidden"
    >

      {/* Introduction Page */}

      <div
        className="absolute inset-0 flex items-center 
                   justify-center bg-[#F4E5D5] bg-cover 
                   bg-center pb-[13svh]"
        style={{
          backgroundImage: "url('/image.png')",
        }}
      >

        <div
          ref={introRef}
          aria-hidden={!opened}
          className="mx-auto flex w-[84%] translate-y-5 
                     flex-col items-center text-center opacity-0"
        >

          {/* Main Heading */}

          <p
            data-reveal
            className="mb-9 text-[11px] uppercase 
                       tracking-[4px] text-[#92785E]"
          >
            The Wedding Of
          </p>

          {/* Groom Name */}

          <h1
  data-reveal
  style={{
    fontFamily: '"Dancing Script", cursive',
    fontWeight: 700,
  }}
  className="text-[clamp(48px,8.5svh,78px)] text-[#785681]"
>
  Shubh
</h1>

          {/* Ampersand */}

          <span
            data-reveal
            className="my-5 font-serif text-4xl italic 
                       text-[#B08E60]"
          >
            &amp;
          </span>

          {/* Bride Name */}

          <h1
            data-reveal
            style={{
    fontFamily: '"Dancing Script", cursive',
    fontWeight: 700,
  }}
             className="text-[clamp(48px,8.5svh,78px)] text-[#785681]"
          >
            Samiksha
          </h1>

        </div>

      </div>

      {/* Opening Screen */}

      {!opened && (
        <div
          className="absolute inset-0 z-20 overflow-hidden 
                     bg-cover bg-center"
          style={{
            backgroundImage: ready
              ? "none"
              : "url('/opening-cover.webp')",
          }}
        >

          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 
                       h-full w-full object-cover"
          />

          {/* Tap to Open Button */}

          <button
            type="button"
            ref={buttonRef}
            onClick={handleOpen}
            disabled={!ready}
            className="absolute left-1/2 top-[76%] z-30 
                       flex -translate-x-1/2 cursor-pointer 
                       flex-col items-center gap-3 
                       whitespace-nowrap text-[#765080] 
                       disabled:cursor-wait"
          >

            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="h-10 w-10 animate-pulse 
                         text-[#B58B58]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 20a12 12 0 1 1 23 4" />
              <path d="M18 17a8 8 0 1 1 15 5" />
              <path d="M23 30V18a3 3 0 0 1 6 0v10l3-2 4 3 3 2v7c0 4-3 7-7 7h-4c-3 0-5-2-7-5l-6-9a3 3 0 0 1 5-3l3 4" />
            </svg>

            <span className="font-serif text-[29px] italic">

              {error
                ? error
                : ready
                  ? "Tap to Open"
                  : "Loading..."}

            </span>

          </button>

        </div>
      )}

    </section>
  );
}