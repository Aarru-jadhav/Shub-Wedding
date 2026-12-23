import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function RevealDate() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const bowRef = useRef(null);
  const buttonRef = useRef(null);
  const dateRef = useRef(null);
  const timelineRef = useRef(null);
  const playingRef = useRef(false);

  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    return () => timelineRef.current?.kill();
  }, []);

  const handleReveal = () => {
    if (playingRef.current) return;

    playingRef.current = true;

    const items =
      dateRef.current.querySelectorAll("[data-date]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      gsap.set(
        [
          leftRef.current,
          rightRef.current,
          bowRef.current,
          buttonRef.current,
        ],
        { autoAlpha: 0 }
      );

      gsap.set(dateRef.current, { autoAlpha: 1 });

      setRevealed(true);
      return;
    }

    gsap.set(items, {
      opacity: 0,
      y: 25,
      filter: "blur(6px)",
    });

    const tl = gsap.timeline({
      onComplete: () => setRevealed(true),
    });

    timelineRef.current = tl;

    tl.to(buttonRef.current, {
      autoAlpha: 0,
      duration: 0.3,
    })

      // Bow loosening
      .to(bowRef.current, {
        scale: 1.06,
        rotation: -3,
        duration: 0.5,
        ease: "power2.inOut",
      })

      // Bow comes down
      .to(bowRef.current, {
        y: 110,
        scale: 0.8,
        rotation: 15,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.inOut",
      })

      // Left ribbon
      .to(
        leftRef.current,
        {
          xPercent: -110,
          rotation: -4,
          duration: 1.6,
          ease: "power3.inOut",
        },
        "-=0.7"
      )

      // Right ribbon
      .to(
        rightRef.current,
        {
          xPercent: 110,
          rotation: 4,
          duration: 1.6,
          ease: "power3.inOut",
        },
        "<"
      )

      // Reveal date
      .to(
        dateRef.current,
        {
          autoAlpha: 1,
          duration: 0.3,
        },
        "-=0.5"
      )

      .to(items, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.2,
        stagger: 0.22,
        ease: "power3.out",
      });
  };

  return (
    <section
      className="relative mx-auto flex min-h-[90svh]
                 w-full max-w-[500px] flex-col
                 items-center justify-center
                 overflow-hidden py-16"
    >
      {/* Save The Date Heading */}

      <div className="w-full px-6 text-center">

        <p
          className="font-lora text-[12px] uppercase
                     tracking-[5px] text-[#AD895C]"
        >
          Save
        </p>

        <h2
          className="font-dancing text-[80px]
                     font-bold leading-none
                     text-[#526D86]"
        >
          the Date
        </h2>

      </div>

      {/* Ribbon and Date Area */}

      <div
        className="relative mt-8
                   h-[clamp(300px,85vw,390px)]
                   w-full"
      >

        {/* Hidden Wedding Date */}

        <div
          ref={dateRef}
          aria-hidden={!revealed}
          className="invisible absolute left-1/2 top-1/2
                     z-10 w-[88%] -translate-x-1/2
                     -translate-y-1/2 opacity-0"
        >

          <div
            className="flex items-center justify-center
                       gap-5"
          >

            {/* Day */}

            <h2
              data-date
              className="font-lora text-[clamp(80px,25vw,115px)]
                         leading-none text-[#526D86]"
            >
             28 
            </h2>

            {/* Vertical Separator */}

            <div
              data-date
              className="h-24 w-px bg-[#AD895C]"
            />

            {/* Month and Year */}

            <div className="space-y-2 text-left">

              <p
                data-date
                className="font-lora text-[18px] uppercase
                           tracking-[3px] text-[#526D86]"
              >
                January
              </p>

              <p
                data-date
                className="font-lora text-[32px]
                           tracking-[4px] text-[#AD895C]"
              >
                2027
              </p>

            </div>

          </div>

          <p
            data-date
            className="mt-7 text-center font-lora
                       text-sm italic text-[#647B90]"
          >
            Join us as we begin our forever.
          </p>

        </div>

        {/* Wide Left Ribbon */}

        <div
          ref={leftRef}
          className="pointer-events-none absolute inset-x-0
                     top-1/2 z-20
                     h-[clamp(140px,42vw,210px)]
                     -translate-y-1/2"
          style={{
            backgroundImage: "url('/ribbon-left.png')",
            backgroundSize: "100% 1650%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Wide Right Ribbon */}

        <div
          ref={rightRef}
          className="pointer-events-none absolute inset-x-0
                     top-1/2 z-20
                     h-[clamp(140px,42vw,210px)]
                     -translate-y-1/2"
          style={{
            backgroundImage: "url('/ribbon-right.png')",
            backgroundSize: "100% 1650%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Large Centre Bow */}

        <div
          ref={bowRef}
          className="pointer-events-none absolute inset-0
                     z-30 overflow-hidden"
        >

          <img
            src="/ribbon-bow.png"
            alt=""
            className="absolute left-1/2 top-1/2
                       w-[175%] max-w-none
                       -translate-x-1/2
                       -translate-y-1/2"
          />

        </div>

        {/* Tap to Untie */}

        {!revealed && (
          <button
            ref={buttonRef}
            type="button"
            onClick={handleReveal}
            className="absolute inset-0 z-40
                       flex cursor-pointer
                       items-end justify-center"
          >

            <span
              className="animate-pulse font-lora
                         text-[14px] italic
                         tracking-[2px] text-[#526D86]"
            >
              Tap to Untie
            </span>

          </button>
        )}

      </div>

    </section>
  );
}