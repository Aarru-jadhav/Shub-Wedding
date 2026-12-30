import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RSVP_NUMBER = "918251077311";

export default function RSVP() {

  const sectionRef = useRef(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [attendance, setAttendance] = useState("");
  const [error, setError] = useState("");

  useLayoutEffect(() => {

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {

      gsap.from(".rsvp-reveal", {

        opacity: 0,
        y: 20,
        duration: 1.1,
        stagger: 0.15,
        ease: "power3.out",

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },

      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!name.trim() || !contact.trim() || !attendance) {

      setError("Please complete all the fields.");

      return;

    }

    setError("");

    const responses = {

      yes: "I would be delighted to join you and celebrate your special day. Wishing you both a lifetime of love and happiness.",

      no: "Unfortunately, I won't be able to attend the wedding, but my heartfelt blessings and best wishes are always with you.",

    };

    const message = `Dear Shubh & Samiksha,

${responses[attendance]}

With best wishes,
${name.trim()}

Contact: ${contact.trim()}`;

    window.open(
      `https://wa.me/${RSVP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

  };

  return (

    <section
      ref={sectionRef}
      className="rsvp-section relative isolate mx-auto
                 flex w-full max-w-[500px]
                 items-center justify-center
                 overflow-hidden bg-[#F5ECDD]"
    >

      {/* Left Side Decoration */}

      <img
        src="/rsvp-side.png"
        alt=""
        className="rsvp-side rsvp-side-left"
      />

      {/* Right Side Decoration */}

      <img
        src="/rsvp-side.png"
        alt=""
        className="rsvp-side rsvp-side-right"
      />

      {/* Main Content */}

      <div className="relative z-10 w-full">

        {/* Heading */}

        <div className="rsvp-reveal text-center">

          <h2
            className="font-dancing
                       text-[clamp(42px,11vw,58px)]
                       font-bold leading-tight
                       text-[#657452]"
          >
            Be Our Guest
          </h2>

          <p
            className="mt-3 font-lora text-[13px]
                       italic text-[#786B55]"
          >
            Kindly confirm your presence.
          </p>

        </div>

        {/* RSVP Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-7"
        >

          {/* Name and Contact Number */}

          <div className="rsvp-reveal grid grid-cols-2 gap-4">

            <div className="min-w-0">

              <label
                htmlFor="guest-name"
                className="rsvp-label"
              >
                Name
              </label>

              <input
                id="guest-name"
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Your name"
                autoComplete="name"
                required
                className="rsvp-input"
              />

            </div>

            <div className="min-w-0">

              <label
                htmlFor="guest-contact"
                className="rsvp-label"
              >
                Contact Number
              </label>

              <input
                id="guest-contact"
                type="tel"
                value={contact}
                onChange={(e) =>
                  setContact(e.target.value)
                }
                placeholder="Your number"
                autoComplete="tel"
                required
                className="rsvp-input"
              />

            </div>

          </div>

          {/* Attendance */}

          <fieldset className="rsvp-reveal w-full min-w-0">

            <legend className="rsvp-label mx-auto">
              Will you be joining us?
            </legend>

            <div className="mt-4 grid w-full grid-cols-2 gap-4">

              {[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ].map((option) => (

                <label
                  key={option.value}
                  className={`rsvp-option w-full ${
                    attendance === option.value
                      ? "rsvp-selected"
                      : ""
                  }`}
                >

                  <input
                    type="radio"
                    name="attendance"
                    value={option.value}
                    checked={attendance === option.value}
                    onChange={(e) =>
                      setAttendance(e.target.value)
                    }
                    required
                    className="sr-only"
                  />

                  {option.label}

                </label>

              ))}

            </div>

          </fieldset>

          {/* Error Message */}

          {error && (

            <p
              role="alert"
              className="text-center text-xs text-red-700"
            >
              {error}
            </p>

          )}

          {/* Submit Button */}

          <div className="rsvp-reveal flex justify-center">

            <button
              type="submit"
              className="rsvp-submit"
            >
              Send RSVP
            </button>

          </div>

        </form>

      </div>

      <style>{`

        /* Main Section */

        .rsvp-section {

          min-height: clamp(440px, 106vw, 520px);

          padding-top: 55px;
          padding-bottom: 48px;

          padding-left: clamp(28px, 8vw, 48px);
          padding-right: clamp(28px, 8vw, 48px);

        }


        /* Separate Transparent Side Decoration */

        .rsvp-side {

          position: absolute;

          top: 12px;

          width: 31%;

          max-width: 155px;

          height: calc(100% - 24px);

          object-fit: fill;

          pointer-events: none;

          z-index: 1;

        }

        .rsvp-side-left {

          left: 4px;

        }

        .rsvp-side-right {

          right: 4px;

          transform: scaleX(-1);

        }


        /* Labels */

        .rsvp-label {

          display: block;

          font-family: "Lora", serif;

          font-size: 12px;
          font-weight: 600;

          text-align: center;

          color: #657452;

        }


        /* Input Fields */

        .rsvp-input {

          display: block;

          width: 100%;

          margin-top: 8px;

          padding: 10px 2px;

          border: none;

          border-bottom: 1px solid #B99A69;

          border-radius: 0;

          background: transparent;

          font-family: "Lora", serif;
          font-size: 16px;

          text-align: center;

          color: #67594A;

          outline: none;

        }

        .rsvp-input::placeholder {

          color: #A79B89;

          font-size: 13px;

        }

        .rsvp-input:focus {

          border-bottom-color: #657452;

          box-shadow: 0 1px 0 #657452;

        }


        /* Attendance Options */

        .rsvp-option {

          display: flex;

          align-items: center;

          justify-content: center;

          min-height: 42px;

          padding: 8px 4px;

          border: 1px solid #B99A69;

          border-radius: 4px;

          background: transparent;

          font-family: "Lora", serif;

          font-size: 12px;

          color: #657452;

          cursor: pointer;

          transition: all 0.3s ease;

        }

        .rsvp-option:focus-within {

          outline: 2px solid #657452;

          outline-offset: 3px;

        }

        .rsvp-selected {

          background: #657452;

          border-color: #657452;

          color: #FFF4E1;

        }


        /* Submit Button */

        .rsvp-submit {

          padding: 12px 32px;

          border: 3px double #C9AF7B;

          border-radius: 5px;

          background: #657452;

          font-family: "Lora", serif;

          font-size: 12px;

          text-transform: uppercase;

          letter-spacing: 2px;

          color: #FFF4E1;

          cursor: pointer;

          transition: all 0.3s ease;

        }

        .rsvp-submit:hover {

          background: #4D5F40;

        }

        .rsvp-submit:active {

          transform: scale(0.97);

        }

        @media (max-width: 360px) {

          .rsvp-side {

            width: 27%;

            opacity: 0.8;

          }

        }

      `}</style>

    </section>

  );

}