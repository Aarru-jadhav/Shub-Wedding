import { useEffect, useRef, useState } from "react";

export default function AutoScroll({ lenis = null }) {

  // AutoScroll ON by default
  const [isScrolling, setIsScrolling] = useState(
    () => !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );

  const frameRef = useRef(null);

  // Scrolling Speed
  const SPEED = 40;


  // Automatic Smooth Scroll

  useEffect(() => {

    if (!isScrolling) return;

    let lastTime = null;
    let position = window.scrollY;

    const animate = (time) => {

      if (lastTime === null) {
        lastTime = time;
      }

      const delta = Math.min(time - lastTime, 50);

      lastTime = time;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
        window.innerHeight
      );

      position = Math.min(
        position + (SPEED * delta) / 1000,
        maxScroll
      );

      if (lenis) {

        lenis.scrollTo(position, {
          immediate: true,
        });

      } else {

        window.scrollTo({
          top: position,
          behavior: "instant",
        });

      }


      // Stop Automatically at Page End

      if (position >= maxScroll - 1) {

        setIsScrolling(false);

        return;

      }

      frameRef.current =
        requestAnimationFrame(animate);

    };

    frameRef.current =
      requestAnimationFrame(animate);

    return () => {

      cancelAnimationFrame(frameRef.current);

    };

  }, [isScrolling, lenis]);


  // Floating Pause / Resume Button

  return (
    <>

      <button
        type="button"
        className={`auto-scroll-button ${
          isScrolling ? "scroll-active" : ""
        }`}
        onClick={() => {
          setIsScrolling((previous) => !previous);
        }}
        aria-label={
          isScrolling
            ? "Pause automatic scrolling"
            : "Resume automatic scrolling"
        }
        aria-pressed={isScrolling}
      >

        {isScrolling ? "Ⅱ" : "↓"}

      </button>


      <style>{`

        .auto-scroll-button {

          position: fixed;

          left: max(
            18px,
            calc((100vw - 500px) / 2 + 18px)
          );

          bottom: calc(
            24px + env(safe-area-inset-bottom)
          );

          z-index: 999;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 46px;
          height: 46px;

          border: 1px solid #B99A69;
          border-radius: 50%;

          background: #657452;
          color: #FFF4E1;

          font-size: 21px;

          cursor: pointer;

          box-shadow: 0 3px 12px #00000020;

          transition: all 0.3s ease;

        }

        .auto-scroll-button:active {
          transform: scale(0.93);
        }

        .scroll-active {

          animation: scrollPulse 2s infinite;

        }

        @keyframes scrollPulse {

          0%, 100% {

            box-shadow: 0 0 0 0 #65745230;

          }

          50% {

            box-shadow: 0 0 0 7px #65745215;

          }

        }

        @media (prefers-reduced-motion: reduce) {

          .scroll-active {
            animation: none;
          }

        }

      `}</style>

    </>
  );
}