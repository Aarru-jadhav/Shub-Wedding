import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Family() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray(".family-reveal");

      elements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 35,
            filter: "blur(6px)",
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.3,
            ease: "power3.out",

            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
  ref={sectionRef}
  className="relative mx-auto flex min-h-[100svh]
             w-full max-w-[500px] flex-col
             justify-center overflow-hidden
             px-[clamp(34px,11vw,55px)] py-24"

  style={{
    backgroundColor: "#F5ECDD",

    border: "1px solid transparent",

    borderImageSource: "url('/family-bg.png')",

    borderImageSlice: "28% 28% fill",

    borderImageWidth: "min(49.8vw, 249px) min(28vw, 140px)",

    borderImageRepeat: "stretch",
  }}
>

      {/* Invitation Heading */}

      <div className="family-reveal text-center">

        <p
          className="font-lora text-base italic
                     text-[#657452]"
        >
          With the blessings of our elders
        </p>

        <p
          className="mt-4 font-lora text-sm italic
                     leading-relaxed text-[#60584D]"
        >
          We joyfully invite you to celebrate
          <br />
          the wedding of
        </p>

      </div>

      {/* Floral Divider */}

      <div className="family-reveal my-6 flex justify-center">

        <img
          src="/divider.png"
          alt=""
          className="w-[80%] max-w-[280px]
                     object-contain"
        />

      </div>

      {/* Groom Details */}

      <div className="family-reveal relative px-2 text-left">

        <h2
          className="mb-6 font-dancing text-[64px]
                     font-bold leading-none
                     text-[#657452]"
        >
          Shubh
        </h2>

        <div className="space-y-5">

          {/* Grandparents */}

          <div>

            <p
              className="mb-2 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Grandson of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-relaxed text-[#534D43]"
            >
              Smt. Usha Devi
              <br />
              &amp; Shri Rajababu Agrawal
            </p>

          </div>

          {/* Parents */}

          <div>

            <p
              className="mb-2 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Son of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-relaxed text-[#534D43]"
            >
              Manisha &amp; Manish Agrawal
            </p>

          </div>

        </div>

      </div>

      {/* Weds and Floral Separator */}

      <div
        className="family-reveal my-7 flex flex-col
                   items-center gap-3"
      >

        <p
          className="font-lora text-3xl italic
                     text-[#AD895C]"
        >
          Weds
        </p>

        <img
          src="/divider.png"
          alt=""
          className="w-[75%] max-w-[260px]
                     object-contain"
        />

      </div>

      {/* Bride Details */}

      <div className="family-reveal relative px-2 text-right">

        <h2
          className="mb-6 font-dancing text-[64px]
                     font-bold leading-none
                     text-[#657452]"
        >
          Samiksha
        </h2>

        <div className="space-y-5">

          {/* Grandparents */}

          <div>

            <p
              className="mb-2 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Granddaughter of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-relaxed text-[#534D43]"
            >
              Smt. Lalita Devi
              <br />
              &amp; Late Shri Tanmalji Harbhajanka
            </p>

          </div>

          {/* Parents */}

          <div>

            <p
              className="mb-2 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Daughter of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-relaxed text-[#534D43]"
            >
              Namrata &amp; Anoop Harbajanka
            </p>

          </div>

        </div>

      </div>

      {/* Bottom Floral Divider */}

      <div className="family-reveal mt-8 flex justify-center">

        <img
          src="/divider.png"
          alt=""
          className="w-[80%] max-w-[280px]
                     object-contain"
        />

      </div>

    </section>
  );
}