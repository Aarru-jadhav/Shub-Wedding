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
            y: 25,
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
      className="relative mx-auto flex w-full
                 max-w-[500px] flex-col
                 overflow-hidden text-center
                 px-[clamp(34px,11vw,55px)]
                 pt-14 pb-16"
      style={{
        backgroundColor: "#F5ECDD",
        border: "1px solid transparent",
        borderImageSource: "url('/family-bg.png')",
        borderImageSlice: "28% 28% fill",
        borderImageWidth:
          "min(49.8vw, 249px) min(28vw, 140px)",
        borderImageRepeat: "stretch",
      }}
    >

      {/* Ganesh Ji */}

      <div className="family-reveal mb-3 flex justify-center">

        <img
          src="/Ganesh.png"
          alt="Lord Ganesha"
          width="1184"
          height="1328"
          className="h-auto w-[clamp(110px,34vw,150px)]
                     object-contain"
        />

      </div>
      <h1 className="family-reveal text-3xl font-bold text-[#657452] mb-2 font-lora">
        Shri Ganeshaya Namah
      </h1>

      {/* Invitation Heading */}

      <div className="family-reveal text-center">

        <p
          className="font-lora text-base italic
                     text-[#657452]"
        >
          With the blessings of our elders
        </p>

        <p
          className="mt-2 font-lora text-sm italic
                     leading-relaxed text-[#60584D]"
        >
          We joyfully invite you to celebrate
          <br />
          the wedding of
        </p>

      </div>

      {/* Floral Divider */}

      <div className="family-reveal my-3 flex justify-center">

        <img
          src="/divider.png"
          alt=""
          className="w-[75%] max-w-[240px]
                     object-contain"
        />

      </div>

      {/* Groom Details */}

      <div className="family-reveal relative px-2 text-center">

        <h2
          className="mb-3 font-dancing
                     text-[clamp(48px,14vw,60px)]
                     font-bold leading-none
                     text-[#657452]"
        >
          Shubh
        </h2>

        <div className="space-y-3">

          {/* Grandparents */}

          <div>

            <p
              className="mb-1 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Grandson of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-normal text-[#534D43]"
            >
              Smt. Usha Devi Rajababu Agrawal
            </p>

          </div>

          {/* Parents */}

          <div>

            <p
              className="mb-1 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Son of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-normal text-[#534D43]"
            >
              Smt. Manisha Manish Agrawal
            </p>

          </div>

        </div>

      </div>

      {/* Weds and Floral Separator */}

      <div
        className="family-reveal my-4 flex flex-col
                   items-center gap-1"
      >

        <p
          className="font-lora text-2xl italic
                     text-[#AD895C]"
        >
          Weds
        </p>

        <img
          src="/divider.png"
          alt=""
          className="w-[65%] max-w-[220px]
                     object-contain"
        />

      </div>

      {/* Bride Details */}

      <div className="family-reveal relative px-2 text-center">

        <h2
          className="mb-3 font-dancing
                     text-[clamp(48px,14vw,60px)]
                     font-bold leading-none
                     text-[#657452]"
        >
          Samiksha
        </h2>

        <div className="space-y-3">

          {/* Grandparents */}

          <div>

            <p
              className="mb-1 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Granddaughter of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-normal text-[#534D43]"
            >
              Smt. Lalita Devi
              <br />
              &amp; Late Shri Tanmalji Harbajanka
            </p>

          </div>

          {/* Parents */}

          <div>

            <p
              className="mb-1 text-[10px] uppercase
                         tracking-[2px] text-[#667451]"
            >
              Daughter of
            </p>

            <p
              className="font-lora text-[15px] italic
                         leading-normal text-[#534D43]"
            >
              Smt. Namrata Anoop Harbajanka
            </p>

          </div>

        </div>

      </div>

      {/* Bottom Floral Divider */}

      <div className="family-reveal mt-4 flex justify-center">

        <img
          src="/divider.png"
          alt=""
          className="w-[70%] max-w-[230px]
                     object-contain"
        />

      </div>

    </section>
  );
}