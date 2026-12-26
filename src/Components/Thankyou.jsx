import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Thankyou() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".thankyou-reveal",
        {
          opacity: 0,
          y: 25,
          filter: "blur(4px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.4,
          stagger: 0.25,
          ease: "power3.out",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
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
      className="relative mx-auto flex w-full
                 max-w-[500px] items-center
                 justify-center overflow-hidden
                 bg-[#F5ECDD] px-6 py-20"
      style={{
        minHeight: "clamp(440px, 130vw, 620px)",
        backgroundImage: "url('/thankyou-elegant-bg.webp')",
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* Main Content */}

      <div className="relative z-10 w-full max-w-[330px]
                      text-center">

        {/* Thank You Heading */}

        <h2
          className="thankyou-reveal font-dancing
                     text-[clamp(52px,14vw,76px)]
                     font-bold leading-none
                     text-[#657452]"
        >
          Thank You
        </h2>

        {/* Message */}

        <p
          className="thankyou-reveal mx-auto mt-7
                     max-w-[280px] font-lora
                     text-[14px] italic leading-[1.9]
                     text-[#635D4D]"
        >
          As we begin this beautiful journey together,
          your love, presence and blessings
          mean the world to us.
        </p>

        <p
          className="thankyou-reveal mx-auto mt-4
                     max-w-[280px] font-lora
                     text-[14px] italic leading-[1.8]
                     text-[#635D4D]"
        >
          We look forward to celebrating
          our special day with you.
        </p>

        {/* Closing */}

        <p
          className="thankyou-reveal mt-9
                     font-lora text-[11px]
                     italic tracking-[2px]
                     text-[#A58B61]"
        >
          With love &amp; gratitude
        </p>

        {/* Couple Names */}

        <h3
          className="thankyou-reveal mt-4
                     whitespace-nowrap font-dancing
                     text-[clamp(26px,8vw,42px)]
                     font-bold leading-tight
                     text-[#657452]"
        >
          Shubh
          <span className="mx-2 font-lora text-[22px]
                           font-normal italic text-[#AD895C]">
            &amp;
          </span>
          Samiksha
        </h3>

      </div>

    </section>
  );
}