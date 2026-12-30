import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TARGET_DATE = new Date(
  "2027-01-29T12:30:00+05:30"
).getTime();

const getTimeLeft = () => {
  const difference = Math.max(0, TARGET_DATE - Date.now());

  return {
    Days: Math.floor(difference / 86400000),
    Hours: Math.floor((difference / 3600000) % 24),
    Minutes: Math.floor((difference / 60000) % 60),
    Seconds: Math.floor((difference / 1000) % 60),
  };
};

// Original Royal Arch

const archShape = `polygon(
  50% 0%,
  63% 10%,
  75% 15%,
  84% 26%,
  92% 32%,
  97% 43%,
  97% 93%,
  88% 100%,
  12% 100%,
  3% 93%,
  3% 43%,
  8% 32%,
  16% 26%,
  25% 15%,
  37% 10%
)`;

const flowerStyle = {
  backgroundImage: "url('/divider.png')",
  backgroundPosition: "center",
  backgroundSize: "580% auto",
  backgroundRepeat: "no-repeat",
};

export default function Countdown() {

  const sectionRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {

    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  // Smooth Scroll Animation

  useLayoutEffect(() => {

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {

      gsap.fromTo(
        ".countdown-reveal",
        {
          opacity: 0,
          y: 22,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.3,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Floral Artwork Animation

      gsap.fromTo(
        ".countdown-decoration",
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (

    <section
      ref={sectionRef}
      className="relative isolate mx-auto flex w-full
                 max-w-[500px] flex-col
                 items-center justify-center
                 overflow-hidden bg-transparent
                 px-6 py-14"
    >

      {/* Top Left Floral Artwork */}

      <img
        src="/countdown-corner.png"
        alt=""
        className="countdown-decoration
                   pointer-events-none absolute
                   left-2 top-3
                   w-[clamp(90px,28vw,135px)]
                   object-contain"
      />

      {/* Bottom Right Floral Artwork */}

      <img
        src="/countdown-corner.png"
        alt=""
        className="countdown-decoration
                   pointer-events-none absolute
                   bottom-3 right-2
                   w-[clamp(90px,28vw,135px)]
                   rotate-180 object-contain"
      />

      {/* Main Countdown Content */}

      <div className="relative z-10 w-full">

        {/* Heading */}

        <div className="countdown-reveal px-4 text-center">

          <h2
            className="font-dancing
                       text-[clamp(35px,9vw,48px)]
                       font-bold leading-tight
                       text-[#657452]"
          >
            We can't wait to
            <br />
            celebrate with you
          </h2>

        </div>

        {/* Original Decorative Frame */}

        <div
          role="timer"
          aria-label="Wedding countdown"
          className="countdown-reveal relative
                     mx-auto mt-10
                     w-full max-w-[430px]
                     rounded-[26px]
                     border-[3px] border-[#B99A69]
                     bg-[#F8F0E1] px-3 py-6"
          style={{
            boxShadow:
              "inset 0 0 12px rgba(185,154,105,0.12)",
          }}
        >

          {/* Inner Golden Frame */}

          <div
            aria-hidden="true"
            className="pointer-events-none
                       absolute inset-[4px]
                       rounded-[21px]
                       border border-[#CBB58E]"
          />

          {/* Top Centre Floral Design */}

          <img
            src="/divider.png"
            alt=""
            className="pointer-events-none absolute
                       left-1/2 top-0 z-20
                       w-[48%] max-w-[200px]
                       -translate-x-1/2
                       -translate-y-1/2"
          />

          {/* Corner Flowers */}

          <div
            className="pointer-events-none absolute
                       -left-2 top-0 z-20 h-9 w-9"
            style={flowerStyle}
          />

          <div
            className="pointer-events-none absolute
                       -right-2 top-0 z-20 h-9 w-9"
            style={flowerStyle}
          />

          <div
            className="pointer-events-none absolute
                       -bottom-2 -left-2 z-20 h-9 w-9"
            style={flowerStyle}
          />

          <div
            className="pointer-events-none absolute
                       -bottom-2 -right-2 z-20 h-9 w-9"
            style={flowerStyle}
          />

          {/* Original Countdown Arches */}

          <div className="relative grid grid-cols-4 gap-1.5">

            {Object.entries(timeLeft).map(
              ([label, value]) => (

                <div
                  key={label}
                  className="countdown-reveal relative
                             aspect-[3/4] min-w-0"
                  style={{
                    filter:
                      "drop-shadow(0px 3px 3px rgba(91,106,72,0.25))",
                  }}
                >

                  {/* Outer Golden Arch */}

                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: archShape,
                      background: `linear-gradient(
                        135deg,
                        #D8BF8B,
                        #9D8253,
                        #E7D0A3
                      )`,
                    }}
                  />

                  {/* Sage Green Arch Border */}

                  <div
                    className="absolute inset-[2px]"
                    style={{
                      clipPath: archShape,
                      background:
                        "linear-gradient(145deg, #A4AF8E, #657452)",
                    }}
                  />

                  {/* Inner Golden Outline */}

                  <div
                    className="absolute inset-[5px]"
                    style={{
                      clipPath: archShape,
                      background: "#B99A69",
                    }}
                  />

                  {/* Ivory Panel */}

                  <div
                    className="absolute inset-[6px]"
                    style={{
                      clipPath: archShape,
                      background:
                        "linear-gradient(#FCF6EA, #EFE1C9)",
                    }}
                  />

                  {/* Number and Label */}

                  <div
                    className="absolute inset-0 z-10
                               flex flex-col items-center
                               justify-end pb-[16%]"
                  >

                    <span
                      className="font-lora tabular-nums
                                 text-[clamp(22px,7vw,35px)]
                                 leading-none text-[#657452]"
                    >
                      {String(value).padStart(2, "0")}
                    </span>

                    <span
                      className="mt-1
                                 text-[clamp(6px,1.8vw,9px)]
                                 uppercase tracking-wide
                                 text-[#8B704B]"
                    >
                      {label}
                    </span>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

        {/* Closing Text */}

        <p
          className="countdown-reveal mt-8
                     text-center font-lora
                     text-[13px] italic
                     text-[#786B55]"
        >
          Until the celebrations begin
        </p>

        {/* Bottom Divider */}

        <img
          src="/divider.png"
          alt=""
          className="countdown-reveal mx-auto mt-5
                     w-[40%] max-w-[160px]"
        />

      </div>

    </section>

  );
}