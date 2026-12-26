import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const days = [
  {
    date: "26 January 2027",
    weekday: "Tuesday",
    venue: "B-3-4, Oscar Billanior, Bicholi Hapsi, Indore",
    meals: "With Lunch and Dinner",
    events: [
      {
        name: "Ganesh Pujan",
        time: "10:00 AM",
        image: "/event-ganesh.png",
      },
      {
        name: "Mehandi",
        time: "11:00 AM",
        image: "/event-mehandi.png",
      },
      {
        name: "Bhajan Sandhya",
        time: "7:30 PM",
        image: "/event-bhajan.png",
      },
    ],
  },
  {
    date: "27 January 2027",
    weekday: "Wednesday",
    venue: "B-3-4, Oscar Billanior, Hapsi, Indore",
    meals: "With Lunch and Dinner",
    events: [
      {
        name: "Sakdi Rakhi",
        time: "10:00 AM",
        image: "/event-rakhi.png",
      },
      {
        name: "Chak Bhat",
        time: "1:00 PM",
        image: "/event-bhat.png",
      },
      {
        name: "Nikashi",
        time: "7:30 PM",
        image: "/event-nikashi.png",
      },
    ],
  },
  {
    date: "28 January 2027",
    weekday: "Thursday",
    events: [
      {
        name: "The Floral Affair",
        type: "Carnival",
        time: "12:30 PM onwards",
        image: "/event-carnival.png",
        theme: "floral",
      },
      {
        name: "Glitz & Grooves",
        type: "Sangeet",
        time: "7:30 PM onwards",
        image: "/event-sangeet.png",
        theme: "sangeet",
      },
    ],
  },
  {
    date: "29 January 2027",
    weekday: "Friday",
    events: [
      {
        name: "Baarat",
        time: "10:00 AM onwards",
        image: "/event-baarat.png",
        theme: "baarat",
      },
      {
        name: "Eternal Knot",
        type: "Pheras",
        time: "12:30 PM onwards",
        image: "/event-pheras.png",
        theme: "pheras",
      },
      {
        name: "A Regal Celebration",
        type: "Reception",
        time: "7:30 PM onwards",
        image: "/event-reception.png",
        theme: "reception",
      },
    ],
  },
];

const flowerStyle = {
  backgroundImage: "url('/divider.png')",
  backgroundSize: "580% auto",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const archPath = `
  M 180 12
  C 160 32, 136 38, 112 48
  C 98 54, 92 60, 85 71
  C 73 65, 62 72, 57 84
  C 38 81, 25 97, 25 116
  L 25 490
  Q 25 508, 43 508
  L 317 508
  Q 335 508, 335 490
  L 335 116
  C 335 97, 322 81, 303 84
  C 298 72, 287 65, 275 71
  C 268 60, 262 54, 248 48
  C 224 38, 200 32, 180 12
  Z
`;

export default function Events() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observers = [];

    const ctx = gsap.context(() => {

      // 26 & 27 January Golden Rope Animation

      gsap.utils.toArray(".event-timeline").forEach((timeline) => {
        const svg = timeline.querySelector(".rope-svg");
        const basePath = timeline.querySelector(".rope-base");
        const activePath = timeline.querySelector(".rope-active");
        const flower = timeline.querySelector(".moving-flower");

        const rows = Array.from(
          timeline.querySelectorAll(".event-row")
        );

        const fallingFlowers = Array.from(
          timeline.querySelectorAll(".falling-flower")
        );

        const animation = {
          progress: reduceMotion ? 1 : 0,
        };

        let pathLength = 0;
        let pauseStops = [];
        let scrollSpan = 1;
        let edgePad = 0;

        // Increase this value for longer pauses

        const HOLD_RATIO = 0.55;

        const clamp01 = (value) =>
          gsap.utils.clamp(0, 1, value);

        const smoothStep = (value) => {
          const t = clamp01(value);
          return t * t * (3 - 2 * t);
        };

        // Find exact knot position on the rope

        const findKnotProgress = (targetY) => {
          let low = 0;
          let high = pathLength;

          for (let i = 0; i < 24; i++) {
            const mid = (low + high) / 2;

            if (
              activePath.getPointAtLength(mid).y < targetY
            ) {
              low = mid;
            } else {
              high = mid;
            }
          }

          return pathLength
            ? (low + high) / (2 * pathLength)
            : 0;
        };

        // Slow movement and pause at every knot

        const getFlowerProgress = (scrollProgress) => {
          if (reduceMotion) return 1;

          const raw = clamp01(scrollProgress);

          let previousTime = 0;
          let previousProgress = 0;

          for (const stop of pauseStops) {

            // Smooth movement towards next event

            if (raw < stop.start) {
              const t = smoothStep(
                (raw - previousTime) /
                  Math.max(
                    0.0001,
                    stop.start - previousTime
                  )
              );

              return (
                previousProgress +
                (stop.progress - previousProgress) * t
              );
            }

            // Pause at the event knot

            if (raw <= stop.end) {
              return stop.progress;
            }

            previousTime = stop.end;
            previousProgress = stop.progress;
          }

          const t = smoothStep(
            (raw - previousTime) /
              Math.max(0.0001, 1 - previousTime)
          );

          return (
            previousProgress +
            (1 - previousProgress) * t
          );
        };

        // Moving Flower

        const updateFlower = () => {
          if (!pathLength) return;

          const distance =
            pathLength *
            getFlowerProgress(animation.progress);

          const point =
            activePath.getPointAtLength(distance);

          activePath.style.strokeDashoffset =
            pathLength - distance;

          flower.style.transform =
            `translate3d(${point.x}px, ${point.y}px, 0)
             translate(-50%, -50%)`;

          if (reduceMotion) return;

          // Petals continue falling during the pause

          const scrollY = gsap.utils.clamp(
            0,
            timeline.clientHeight,
            animation.progress * scrollSpan - edgePad
          );

          fallingFlowers.forEach((petal) => {
            const rowIndex = Number(petal.dataset.row);
            const dropIndex = Number(petal.dataset.drop);

            const row = rows[rowIndex];

            if (!row) return;

            const knotX = Number(row.dataset.knot);

            const knotY =
              row.offsetTop + row.offsetHeight / 2;

            const delay = dropIndex * 18;

            const travel = Math.max(
              1,
              Math.min(
                140,
                timeline.clientHeight -
                  knotY - delay - 5
              )
            );

            const progress = gsap.utils.clamp(
              0,
              1,
              (scrollY - knotY - delay) / travel
            );

            const direction =
              dropIndex % 2 === 0 ? -1 : 1;

            const sway =
              Math.sin(progress * Math.PI * 1.5) *
              22 *
              direction;

            const x = knotX + sway;

            const y =
              knotY + progress * travel * 0.9;

            const rotation =
              direction * progress * 120;

            const scale = 0.5 + progress * 0.35;

            const opacity =
              Math.sin(progress * Math.PI);

            petal.style.opacity = opacity;

            petal.style.transform =
              `translate3d(${x}px, ${y}px, 0)
               translate(-50%, -50%)
               rotate(${rotation}deg)
               scale(${scale})`;
          });
        };

        // Generate Golden Zig-Zag Rope

        const createPath = () => {
          const height = timeline.clientHeight;

          if (!height) return;

          svg.setAttribute(
            "viewBox",
            `0 0 50 ${height}`
          );

          const points = [
            { x: 25, y: 5 },

            ...rows.map((row) => ({
              x: Number(row.dataset.knot),
              y: row.offsetTop + row.offsetHeight / 2,
            })),

            { x: 25, y: height - 5 },
          ];

          let d = `M ${points[0].x} ${points[0].y}`;

          for (let i = 1; i < points.length; i++) {
            const previous = points[i - 1];
            const current = points[i];

            const middleY =
              (previous.y + current.y) / 2;

            d += `
              C ${previous.x} ${middleY},
                ${current.x} ${middleY},
                ${current.x} ${current.y}
            `;
          }

          basePath.setAttribute("d", d);
          activePath.setAttribute("d", d);

          pathLength = activePath.getTotalLength();

          activePath.style.strokeDasharray = pathLength;

          // Calculate pause duration for every event

          const extraScroll = window.innerHeight * 0.30;

          scrollSpan = height + extraScroll;
          edgePad = extraScroll / 2;

          pauseStops = rows.map((row) => {

            const knotY =
              row.offsetTop + row.offsetHeight / 2;

            const centre =
              (knotY + edgePad) / scrollSpan;

            const halfHold =
              (row.offsetHeight * HOLD_RATIO) /
              (2 * scrollSpan);

            return {
              start: clamp01(centre - halfHold),
              end: clamp01(centre + halfHold),
              progress: findKnotProgress(knotY),
            };
          });

          updateFlower();
        };

        createPath();

        const observer = new ResizeObserver(createPath);

        observer.observe(timeline);

        rows.forEach((row) => observer.observe(row));

        observers.push(observer);

        // Slow Scroll Animation

        if (!reduceMotion) {
          gsap.to(animation, {
            progress: 1,
            ease: "none",

            onUpdate: updateFlower,

            scrollTrigger: {
              trigger: timeline,
              start: "top 75%",
              end: "bottom 45%",
              scrub: 1.8,
              onRefresh: createPath,
            },
          });
        }
      });

      if (reduceMotion) return;

      // Timeline Event Reveal

      gsap.utils.toArray(".event-row").forEach((row) => {
        gsap.fromTo(
          row.querySelectorAll(".event-reveal"),
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power3.out",

            scrollTrigger: {
              trigger: row,
              start: "top 87%",
              once: true,
            },
          }
        );
      });

      // Date and Main Heading Animation

      gsap.utils
        .toArray(".date-heading, .grand-reveal")
        .forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: 25,
            duration: 1,
            ease: "power3.out",

            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });

      // 28 & 29 January Main Event Cards Reveal

      gsap.utils.toArray(".grand-card").forEach((card) => {

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(
          card.querySelector(".grand-frame"),
          {
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
          }
        )

        .from(
          card.querySelector(".grand-art img"),
          {
            opacity: 0,
            y: 25,
            scale: 0.85,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.5"
        )

        .from(
          card.querySelectorAll(".grand-details > *"),
          {
            opacity: 0,
            y: 15,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.65"
        );
      });

    }, sectionRef);

    return () => {
      observers.forEach((observer) => observer.disconnect());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[500px]
                 bg-[#F5ECDD] px-4 py-16 sm:px-7"
    >

      {/* Main Heading */}

      <h2
        className="text-center font-dancing
                   text-[clamp(40px,10vw,58px)]
                   font-bold leading-tight
                   text-[#657452]"
      >
        Wedding Festivities
      </h2>

      <img
        src="/divider.png"
        alt=""
        className="mx-auto mb-12 mt-3
                   w-[65%] max-w-[240px]"
      />

      {/* 26 & 27 January Timeline */}

      {days.slice(0, 2).map((day, dayIndex) => (

        <div key={day.date} className="mb-20">

          {/* Date Heading */}

          <div className="date-heading mb-8 text-center">

            <p
              className="mb-2 font-lora text-[10px]
                         uppercase tracking-[4px]
                         text-[#927B58]"
            >
              {day.weekday}
            </p>

            <h3
              className="font-lora
                         text-[clamp(30px,8vw,38px)]
                         italic leading-tight
                         text-[#657452]"
            >
              {day.date.split(" ")[0]}

              <sup className="ml-0.5 align-super text-[14px]">
                th
              </sup>

              {" "}January
            </h3>

            <div
              className="mt-3 flex items-center
                         justify-center gap-4"
            >

              <div className="h-px w-14 bg-[#B99A69]" />

              <span
                className="font-lora text-[13px]
                           tracking-[4px] text-[#927B58]"
              >
                2027
              </span>

              <div className="h-px w-14 bg-[#B99A69]" />

            </div>

          </div>

          {/* Timeline Container */}

          <div className="event-timeline relative">

            {/* Golden Rope */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
                         bottom-0 left-1/2 top-0
                         z-40 w-[50px] -translate-x-1/2"
            >

              <svg
                className="rope-svg absolute inset-0
                           h-full w-full overflow-visible"
                preserveAspectRatio="none"
                fill="none"
              >

                <path
                  className="rope-base"
                  stroke="#D6C6A7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                <path
                  className="rope-active"
                  stroke="#B18C52"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

              </svg>

              {/* Moving Flower */}

              <div
                className="moving-flower absolute
                           left-0 top-0 z-30
                           h-11 w-11 rounded-full"
                style={flowerStyle}
              />

              {/* Falling Flowers */}

              {day.events.flatMap((event, rowIndex) =>

                [0, 1, 2].map((dropIndex) => (

                  <div
                    key={`${rowIndex}-${dropIndex}`}
                    data-row={rowIndex}
                    data-drop={dropIndex}
                    className="falling-flower absolute
                               left-0 top-0 z-40
                               h-7 w-7"
                    style={{
                      ...flowerStyle,
                      opacity: 0,
                    }}
                  />

                ))
              )}

            </div>

            {/* Individual Events */}

            {day.events.map((event, index) => {

              const previousEvents = days
                .slice(0, dayIndex)
                .reduce(
                  (total, item) =>
                    total + item.events.length,
                  0
                );

              const textOnRight =
                (previousEvents + index) % 2 === 0;

              const knotPosition =
                textOnRight ? 40 : 10;

              return (
                <div
                  key={event.name}
                  data-knot={knotPosition}
                  className="event-row relative grid
                             min-h-[185px]
                             grid-cols-[minmax(0,1fr)_50px_minmax(0,1fr)]
                             items-center gap-x-1"
                >

                  {/* Event Illustration */}

                  <div
                    className={`event-reveal flex justify-center
                      ${textOnRight ? "order-1" : "order-3"}`}
                  >

                    <img
                      src={event.image}
                      alt=""
                      width="384"
                      height="384"
                      loading="lazy"
                      className="aspect-square w-full
                                 max-w-[140px] object-contain"
                    />

                  </div>

                  {/* Floral Knot */}

                  <div
                    className="order-2 flex justify-center"
                    aria-hidden="true"
                  >

                    <div
                      className="relative z-10 h-6 w-6
                                 rounded-full bg-[#F5ECDD]"
                      style={{
                        ...flowerStyle,
                        transform:
                          `translateX(${knotPosition - 25}px)`,
                      }}
                    />

                  </div>

                  {/* Event Details */}

                  <div
                    className={`event-reveal min-w-0 py-4
                      ${
                        textOnRight
                          ? "order-3 text-left"
                          : "order-1 text-right"
                      }`}
                  >

                    <h4
                      className="break-words font-dancing
                                 text-[clamp(23px,6.8vw,36px)]
                                 font-bold leading-tight
                                 text-[#657452]"
                    >
                      {event.name}
                    </h4>

                    <p
                      className="mt-2 font-lora text-[13px]
                                 leading-relaxed text-[#67594A]"
                    >
                      {event.time}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Lunch and Dinner */}

          <div
            className="mx-auto mt-8 flex max-w-[320px]
                       flex-col items-center px-5 text-center"
          >

            <img
              src="/event-meal.png"
              alt=""
              className="h-16 w-16 object-contain"
            />

            <p
              className="font-lora text-sm italic
                         text-[#657452]"
            >
              {day.meals}
            </p>

            {/* Venue */}

            <div className="mt-4">

              <p
                className="mb-2 text-[10px] uppercase
                           tracking-[3px] text-[#987748]"
              >
                Venue
              </p>

              <p
                className="font-lora text-sm leading-relaxed
                           text-[#67594A]"
              >
                {day.venue}
              </p>

            </div>

          </div>

        </div>

      ))}

      {/* 28 & 29 January Main Celebrations */}

      <div className="pt-4">

        <div className="grand-reveal text-center">

          <h2
            className="font-dancing
                       text-[clamp(43px,11vw,58px)]
                       font-bold leading-tight
                       text-[#657452]"
          >
            The Grand Celebrations
          </h2>

          <img
            src="/divider.png"
            alt=""
            className="mx-auto mb-8 mt-4
                       w-[65%] max-w-[240px]"
          />

        </div>

        {/* Individual Event Cards */}

        <div className="space-y-5">

          {days.slice(2).flatMap((day) =>

            day.events.map((event) => (

              <article
                key={event.name}
                className={`grand-card grand-card--${event.theme}`}
              >

                {/* Royal Arch Frame */}

                <svg
                  viewBox="0 0 360 520"
                  preserveAspectRatio="none"
                  className="grand-frame"
                  aria-hidden="true"
                >

                  <path
                    d={archPath}
                    className="grand-frame-paper"
                    stroke="#AD9368"
                    strokeWidth="7"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />

                  <path
                    d={archPath}
                    fill="none"
                    stroke="#E2CDA7"
                    strokeWidth="5"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />

                  <path
                    d={archPath}
                    fill="none"
                    stroke="#B49A73"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />

                  <path
                    d={archPath}
                    fill="none"
                    stroke="#FFF4DB"
                    strokeWidth="1.5"
                    strokeDasharray="1 3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />

                </svg>

                {/* Floral Decorations */}

                <div
                  aria-hidden="true"
                  className="grand-flower grand-flower-top"
                  style={flowerStyle}
                />

                <div
                  aria-hidden="true"
                  className="grand-flower grand-flower-bottom"
                  style={flowerStyle}
                />

                {/* 3D Illustration */}

                <div className="grand-art">

                  <img
                    src={event.image}
                    alt=""
                    width="512"
                    height="512"
                    loading="lazy"
                  />

                </div>

                {/* Event Information */}

                <div className="grand-details">

                  <h3 className="grand-title">
                    {event.name}
                  </h3>

                  {event.type && (
                    <p className="grand-type">
                      {event.type}
                    </p>
                  )}

                  <img
                    src="/divider.png"
                    alt=""
                    className="grand-divider"
                  />

                  <p className="grand-weekday">
                    {day.weekday}
                  </p>

                  <p className="grand-date">
                    {day.date}
                  </p>

                  <p className="grand-time">
                    {event.time}
                  </p>

                </div>

              </article>

            ))
          )}

        </div>

      </div>

      {/* Main Event Cards CSS */}

      <style>{`

        .grand-card {
          --paper: #FAEFE1;
          --heading: #74614D;

          position: relative;
          display: grid;
          grid-template-rows: 46% 1fr;
          align-items: center;
          justify-items: center;

          width: 100%;
          max-width: 420px;
          height: 520px;

          margin-left: auto;
          margin-right: auto;

          padding: 64px 40px 33px;
          isolation: isolate;
        }

        .grand-frame {
          position: absolute;
          inset: 0;

          width: 100%;
          height: 100%;

          overflow: visible;
          z-index: -1;

          filter: drop-shadow(1px 4px 5px #8B755B25);
        }

        .grand-frame-paper {
          fill: var(--paper);
        }

        .grand-flower {
          position: absolute;
          width: 46px;
          height: 46px;
          pointer-events: none;
          z-index: 2;
        }

        .grand-flower-top {
          top: 12%;
          left: 7%;
          transform: rotate(-25deg);
        }

        .grand-flower-bottom {
          bottom: 0;
          right: 7%;
          transform: rotate(25deg);
        }

        .grand-art {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        .grand-art img {
          width: 195px;
          height: 195px;
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;

          filter: drop-shadow(0 5px 6px #78654815);
        }

        .grand-details {
          display: grid;

          grid-template-rows:
            80px
            17px
            28px
            17px
            25px
            24px;

          align-items: center;
          justify-items: center;
          width: 100%;
          text-align: center;
        }

        .grand-title {
          grid-row: 1;

          font-family: "Dancing Script", cursive;
          font-size: clamp(32px, 9vw, 44px);
          font-weight: 700;
          line-height: 1.05;

          color: var(--heading);
          margin: 0;
        }

        .grand-type {
          grid-row: 2;
          font-family: "Lora", serif;
          font-size: 10px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: #907755;
        }

        .grand-divider {
          grid-row: 3;
          width: 110px;
          height: 28px;
          object-fit: contain;
        }

        .grand-weekday {
          grid-row: 4;
          font-family: "Lora", serif;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: #907755;
        }

        .grand-date {
          grid-row: 5;
          font-family: "Lora", serif;
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #67513C;
        }

        .grand-time {
          grid-row: 6;
          font-family: "Lora", serif;
          font-size: 13px;
          color: #78654D;
        }

        .grand-card--floral {
          --paper: #F4EFDF;
          --heading: #657452;
        }

        .grand-card--sangeet {
          --paper: #F7EBDA;
          --heading: #77654B;
        }

        .grand-card--baarat {
          --paper: #F8EBD5;
          --heading: #78613E;
        }

        .grand-card--pheras {
          --paper: #FCF0E1;
          --heading: #657452;
        }

        .grand-card--reception {
          --paper: #F1EBDC;
          --heading: #657452;
        }

        @media (max-width: 360px) {

          .grand-card {
            height: 470px;
            padding: 58px 34px 28px;
          }

          .grand-art img {
            width: 158px;
            height: 158px;
          }

          .grand-title {
            font-size: 33px;
          }

          .grand-details {
            grid-template-rows:
              68px
              17px
              25px
              17px
              23px
              21px;
          }

          .grand-date {
            font-size: 12px;
          }

          .grand-time {
            font-size: 11px;
          }

        }

      `}</style>

    </section>
  );
}