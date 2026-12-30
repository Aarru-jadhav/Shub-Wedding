import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Thankyou() {

  const sectionRef = useRef(null);

  useLayoutEffect(() => {

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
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

          duration: 1.3,

          stagger: 0.2,

          ease: "power3.out",

          scrollTrigger: {

            trigger: sectionRef.current,

            start: "top 85%",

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
      className="thankyou-section relative isolate
                 mx-auto flex w-full
                 max-w-[500px] flex-col
                 items-center justify-center
                 overflow-hidden bg-[#F5ECDD]
                 px-8"
    >

      {/* Top Left Floral Decoration */}

      <img
        src="/thankyou-corner.png"
        alt=""
        className="thankyou-art thankyou-top-left"
      />

      {/* Bottom Right Floral Decoration */}

      <img
        src="/thankyou-corner.png"
        alt=""
        className="thankyou-art thankyou-bottom-right"
      />

      {/* Main Content */}

      <div className="relative z-10 w-full text-center">

        {/* Main Heading */}

        <h2
          className="thankyou-reveal
                     font-dancing
                     text-[clamp(58px,15vw,80px)]
                     font-bold leading-none
                     text-[#657452]"
        >
          Thank You
        </h2>

        {/* Main Message */}

        <div
          className="thankyou-reveal mx-auto mt-7
                     max-w-[310px]
                     font-lora text-[15px]
                     italic leading-[1.9]
                     text-[#67594A]"
        >

          <p>

            As we begin this beautiful journey together,
            your love, presence and blessings mean
            the world to us.

          </p>

          <p className="mt-5">

            We look forward to celebrating
            our special day with you.

          </p>

        </div>

        {/* Closing Label */}

        <p
          className="thankyou-reveal mt-9
                     font-lora text-[10px]
                     tracking-[2.5px]
                     text-[#8B704B]"
        >
          With love &amp; gratitude
        </p>

        {/* Couple Names */}

        <h3
          className="thankyou-reveal mt-4
                     flex flex-wrap
                     items-center justify-center
                     gap-x-2
                     font-dancing
                     text-[clamp(32px,9vw,45px)]
                     font-bold leading-tight
                     text-[#657452]"
        >

          <span>Shubh</span>

          <span
            className="font-lora text-xl
                       font-normal italic
                       text-[#AD895C]"
          >
            &amp;
          </span>

          <span>Samiksha</span>

        </h3>

      </div>

      <style>{`

        /* Main Section */

        .thankyou-section {

          padding-top: clamp(70px, 18vw, 90px);

          padding-bottom: clamp(75px, 20vw, 100px);

        }


        /* Transparent Floral Artwork */

        .thankyou-art {

          position: absolute;

          width: 45%;

          max-width: 225px;

          height: auto;

          pointer-events: none;

          z-index: 1;

        }

        .thankyou-top-left {

          top: 3px;

          left: 0;

        }

        .thankyou-bottom-right {

          bottom: 3px;

          right: 0;

          transform: rotate(180deg);

        }


        /* Small Mobile Screens */

        @media (max-width: 360px) {

          .thankyou-art {

            width: 40%;

          }

          .thankyou-section {

            padding-top: 65px;

            padding-bottom: 70px;

          }

        }

      `}</style>

    </section>

  );

}