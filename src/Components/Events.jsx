import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const days = [
  {
    date: "26 January 2027",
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
    events: [
      {
        name: "The Floral Affair",
        type: "Carnival",
        time: "12:30 PM onwards",
        image: "/event-carnival.png",
      },
      {
        name: "Glitz & Grooves",
        type: "Sangeet",
        time: "7:30 PM onwards",
        image: "/event-sangeet.png",
      },
    ],
  },
  {
    date: "29 January 2027",
    events: [
      {
        name: "Baarat",
        time: "10:00 AM onwards",
        image: "/event-baarat.png",
      },
      {
        name: "Eternal Knot",
        type: "Pheras",
        time: "12:30 PM onwards",
        image: "/event-pheras.png",
      },
      {
        name: "A Regal Celebration",
        type: "Reception",
        time: "7:30 PM onwards",
        image: "/event-reception.png",
      },
    ],
  },
];

// Flower from existing divider image

const flowerStyle = {
  backgroundImage: "url('/divider.png')",
  backgroundSize: "580% auto",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

export default function Events() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observers = [];

    const ctx = gsap.context(() => {

      // Golden Zig-Zag Rope Animation

      gsap.utils.toArray(".event-timeline").forEach((timeline) => {

        const svg = timeline.querySelector(".rope-svg");

        const basePath =
          timeline.querySelector(".rope-base");

        const activePath =
          timeline.querySelector(".rope-active");

        const flower =
          timeline.querySelector(".moving-flower");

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

        // Main Flower and Falling Flowers

        const updateFlower = () => {
          if (!pathLength) return;

          const distance =
            pathLength * animation.progress;

          const point =
            activePath.getPointAtLength(distance);

          activePath.style.strokeDashoffset =
            pathLength - distance;

          // Main flower follows golden rope

          flower.style.transform =
            `translate3d(${point.x}px, ${point.y}px, 0)
             translate(-50%, -50%)`;

          if (reduceMotion) return;

          // Release flowers from every knot

          fallingFlowers.forEach((petal) => {

            const rowIndex =
              Number(petal.dataset.row);

            const dropIndex =
              Number(petal.dataset.drop);

            const row = rows[rowIndex];

            if (!row) return;

            const knotX =
              Number(row.dataset.knot);

            const knotY =
              row.offsetTop + row.offsetHeight / 2;

            // Release each flower separately

            const delay = dropIndex * 18;

            const travel = Math.max(
              1,
              Math.min(
                140,
                timeline.clientHeight -
                  knotY -
                  delay -
                  5
              )
            );

            const progress = gsap.utils.clamp(
              0,
              1,
              (point.y - knotY - delay) / travel
            );

            const direction =
              dropIndex % 2 === 0 ? -1 : 1;

            // Natural flower movement

            const sway =
              Math.sin(progress * Math.PI * 1.5) *
              22 *
              direction;

            const x = knotX + sway;

            const y =
              knotY + progress * travel * 0.9;

            const rotation =
              direction * progress * 120;

            const scale =
              0.5 + progress * 0.35;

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

        // Generate Zig-Zag Rope

        const createPath = () => {

          const height = timeline.clientHeight;

          if (!height) return;

          svg.setAttribute(
            "viewBox",
            `0 0 50 ${height}`
          );

          const points = [
            {
              x: 25,
              y: 5,
            },

            ...rows.map((row) => ({
              x: Number(row.dataset.knot),
              y: row.offsetTop + row.offsetHeight / 2,
            })),

            {
              x: 25,
              y: height - 5,
            },
          ];

          let d =
            `M ${points[0].x} ${points[0].y}`;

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

          pathLength =
            activePath.getTotalLength();

          activePath.style.strokeDasharray =
            pathLength;

          updateFlower();
        };

        createPath();

        // Responsive layout

        const observer = new ResizeObserver(() => {
          createPath();
        });

        observer.observe(timeline);

        rows.forEach((row) => {
          observer.observe(row);
        });

        observers.push(observer);

        // Scroll-controlled Golden Rope

        if (!reduceMotion) {
          gsap.to(animation, {
            progress: 1,
            ease: "none",
            onUpdate: updateFlower,

            scrollTrigger: {
              trigger: timeline,
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.7,
            },
          });
        }

      });

      if (reduceMotion) return;

      // Event Images and Text Reveal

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

      // Date Heading Animation

      gsap.utils.toArray(".date-heading").forEach((date) => {

        gsap.from(date, {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: date,
            start: "top 88%",
            once: true,
          },
        });

      });

    }, sectionRef);

    return () => {
      observers.forEach((observer) =>
        observer.disconnect()
      );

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
                   text-[clamp(48px,12vw,66px)]
                   font-bold leading-none
                   text-[#657452]"
      >
        Wedding Schedule
      </h2>

      <img
        src="/divider.png"
        alt=""
        className="mx-auto mb-12 mt-3
                   w-[65%] max-w-[240px]"
      />

      {/* Date Wise Event Groups */}

      {days.map((day, dayIndex) => (

        <div
          key={day.date}
          className="mb-20 last:mb-0"
        >

          {/* Highlighted Date Heading */}

          <div
            className="date-heading mb-8 flex
                       items-center justify-center
                       gap-3"
          >

            <div className="h-px flex-1 bg-[#B99A69]" />

            <div
              className="flex items-center gap-3
                         rounded-full border-2
                         border-[#B99A69]
                         bg-[#657452] px-5 py-3
                         text-[#F5ECDD] shadow-sm"
            >

              <span
                className="font-lora text-[38px]
                           leading-none"
              >
                {day.date.split(" ")[0]}
              </span>

              <div className="h-9 w-px bg-[#CBB58E]" />

              <div className="text-left">

                <p
                  className="font-lora text-[10px]
                             uppercase tracking-[2px]"
                >
                  January
                </p>

                <p
                  className="font-lora text-[18px]
                             tracking-[2px]"
                >
                  2027
                </p>

              </div>

            </div>

            <div className="h-px flex-1 bg-[#B99A69]" />

          </div>

          {/* Timeline Container */}

          <div className="event-timeline relative">

            {/* Golden Zig-Zag Rope */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute
                         bottom-0 left-1/2 top-0
                         z-40 w-[50px]
                         -translate-x-1/2"
            >

              <svg
                className="rope-svg absolute inset-0
                           h-full w-full overflow-visible"
                preserveAspectRatio="none"
                fill="none"
              >

                {/* Base Rope */}

                <path
                  className="rope-base"
                  stroke="#D6C6A7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Active Golden Rope */}

                <path
                  className="rope-active"
                  stroke="#B18C52"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

              </svg>

              {/* Main Moving Flower */}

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

            {/* Event Rows */}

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

              // Zig-Zag Knot Position

              const knotPosition =
                textOnRight ? 40 : 10;

              return (

                <div
                  key={event.name}
                  data-knot={knotPosition}
                  className="event-row relative grid
                             min-h-[155px]
                             grid-cols-[minmax(0,1fr)_50px_minmax(0,1fr)]
                             items-center gap-x-1"
                >

                  {/* Event Illustration */}

                  <div
                    className={`event-reveal flex justify-center
                      ${textOnRight
                        ? "order-1"
                        : "order-3"
                      }`}
                  >

                    <img
                      src={event.image}
                      alt=""
                      width="384"
                      height="384"
                      loading="lazy"
                      className="aspect-square w-full
                                 max-w-[140px]
                                 object-contain"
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

                  {/* Event Information */}

                  <div
                    className={`event-reveal min-w-0 py-4
                      ${textOnRight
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

                    {event.type && (

                      <p
                        className="mt-1 text-[10px]
                                   uppercase
                                   tracking-[2px]
                                   text-[#8B704B]"
                      >
                        {event.type}
                      </p>

                    )}

                    <p
                      className="mt-2 font-lora
                                 text-[13px]
                                 leading-relaxed
                                 text-[#67594A]"
                    >
                      {event.time}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

          {/* Lunch and Dinner */}

          {(day.meals || day.venue) && (

            <div
              className="mx-auto mt-8 flex
                         max-w-[320px] flex-col
                         items-center px-5 text-center"
            >

              {day.meals && (

                <>

                  <img
                    src="/event-meal.png"
                    alt=""
                    className="h-16 w-16 object-contain"
                  />

                  <p
                    className="font-lora text-sm
                               italic text-[#657452]"
                  >
                    {day.meals}
                  </p>

                </>

              )}

              {/* Venue Details */}

              {day.venue && (

                <div className="mt-4">

                  <p
                    className="mb-2 text-[10px]
                               uppercase
                               tracking-[3px]
                               text-[#987748]"
                  >
                    Venue
                  </p>

                  <p
                    className="font-lora text-sm
                               leading-relaxed
                               text-[#67594A]"
                  >
                    {day.venue}
                  </p>

                </div>

              )}

            </div>

          )}

        </div>

      ))}

    </section>
  );
}