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
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    return () => timelineRef.current?.kill();
  }, []);

  const handleReveal = () => {
    if (playingRef.current) return;

    playingRef.current = true;
    setOpening(true);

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
      setOpening(false);
      return;
    }

    gsap.set(items, {
      opacity: 0,
      y: 25,
      filter: "blur(6px)",
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setRevealed(true);
        setOpening(false);
      },
    });

    timelineRef.current = tl;

    // Tap to Untie Fade Out

    tl.to(buttonRef.current, {
      autoAlpha: 0,
      duration: 0.3,
    })

      // Bow Loosening

      .to(bowRef.current, {
        scale: 1.06,
        rotation: -3,
        duration: 0.5,
        ease: "power2.inOut",
      })

      // Bow Opening

      .to(bowRef.current, {
        y: 110,
        scale: 0.8,
        rotation: 15,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.inOut",
      })

      // Left Ribbon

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

      // Right Ribbon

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

      // Date Reveal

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
      className="relative mx-auto flex min-h-[100svh]
                 w-full max-w-[500px] flex-col
                 items-center justify-center
                 overflow-hidden bg-[#939A7C]
                 bg-center bg-no-repeat
                 pt-[clamp(85px,20vw,110px)]
                 pb-[clamp(130px,32vw,180px)]"
      style={{
        backgroundImage: "url('/save-date-background.webp')",
        backgroundSize: "100% 100%",
      }}
    >

      {/* Save The Date Heading */}

      <div className="w-full px-8 text-center">

        <p
          className="font-lora text-[12px] uppercase
                     tracking-[5px] text-[#987748]"
        >
          Save
        </p>

        <h2
          className="mt-2 font-dancing
                     text-[clamp(56px,16vw,80px)]
                     font-bold leading-none
                     text-[#657452]"
        >
          the Date
        </h2>

      </div>

      {/* Ribbon and Date Area */}

      <div
        className="relative mt-8
                   h-[clamp(310px,85vw,405px)]
                   w-full"
      >

        {/* Hidden Wedding Date */}

        <div
          ref={dateRef}
          aria-hidden={!revealed}
          className="invisible absolute left-1/2
                     top-1/2 z-10 w-[85%]
                     -translate-x-1/2
                     -translate-y-1/2 opacity-0"
        >

          <div
            className="flex items-center justify-center
                       gap-[clamp(12px,4vw,20px)]"
          >

            {/* Wedding Day */}

            <h2
              data-date
              className="font-lora
                         text-[clamp(78px,25vw,115px)]
                         leading-none text-[#657452]"
            >
              28
            </h2>

            {/* Vertical Golden Separator */}

            <div
              data-date
              className="h-24 w-px shrink-0
                         bg-[#AD895C]"
            />

            {/* Month and Year */}

            <div className="space-y-2 text-left">

              <p
                data-date
                className="font-lora
                           text-[clamp(14px,4vw,18px)]
                           uppercase tracking-[2px]
                           text-[#657452]"
              >
                January
              </p>

              <p
                data-date
                className="font-lora text-[30px]
                           tracking-[4px]
                           text-[#987748]"
              >
                2027
              </p>

            </div>

          </div>

          {/* Floral Divider */}

          <img
            data-date
            src="/divider.png"
            alt=""
            className="mx-auto mt-4 w-[60%]
                       max-w-[220px] object-contain"
          />

          {/* Bottom Message */}

          <p
            data-date
            className="mt-3 text-center font-lora
                       text-sm italic text-[#657452]"
          >
            Join us as we begin our forever.
          </p>

        </div>

        {/* Wide Glitter Left Ribbon */}

        <div
          ref={leftRef}
          className="pointer-events-none absolute
                     inset-x-0 top-1/2 z-20
                     h-[clamp(140px,42vw,210px)]
                     -translate-y-1/2"
          style={{
            backgroundImage: "url('/ribbon-left.png')",
            backgroundSize: "100% 1650%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Wide Glitter Right Ribbon */}

        <div
          ref={rightRef}
          className="pointer-events-none absolute
                     inset-x-0 top-1/2 z-20
                     h-[clamp(140px,42vw,210px)]
                     -translate-y-1/2"
          style={{
            backgroundImage: "url('/ribbon-right.png')",
            backgroundSize: "100% 1650%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Large Glitter Bow */}

        <div
          ref={bowRef}
          className="pointer-events-none absolute
                     inset-0 z-30"
        >

          <img
            src="/ribbon-bow.png"
            alt=""
            draggable={false}
            className="absolute left-1/2 top-1/2
                       w-[175%] max-w-none
                       -translate-x-1/2
                       -translate-y-1/2"
          />

        </div>

        {/* Tap To Untie Button */}

        {!revealed && (
          <button
            ref={buttonRef}
            type="button"
            onClick={handleReveal}
            disabled={opening}
            className="absolute inset-x-0 -bottom-6
                       top-0 z-40 flex cursor-pointer
                       items-end justify-center"
          >

            <span
              className="animate-pulse font-lora
                         text-[14px] italic
                         tracking-[2px]
                         text-[#657452]"
            >
              Tap to Untie
            </span>

          </button>
        )}

      </div>

    </section>
  );
}