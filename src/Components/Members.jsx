import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const establishments = [
  "Sitaram Shreenarayan Agrawal",
  "Manish Trading Company",
  "R.J. Marketing pvt Ltd",
  "M.R. Agro overseas pvt ltd",
  "Trimurthi Developers",
  "Trimurthi Developers and Investors",
  "Shikhar Housing Development pvt ltd",
];

export default function Member() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const ctx = gsap.context(() => {

      gsap.utils.toArray(".member-reveal").forEach((item) => {

        gsap.fromTo(
          item,

          {
            opacity: 0,
            y: 18,
          },

          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",

            scrollTrigger: {
              trigger: item,
              start: "top 90%",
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
      className="member-section relative z-10
                 mx-auto w-full max-w-[500px]
                 overflow-visible
                 px-6 pt-5 pb-6"
    >

      {/* Soft Melt Transition */}

      <div
        aria-hidden="true"
        className="member-melt"
      />

      {/* Main Content */}

      <div className="relative z-10">

        {/* Main Heading */}

        <div className="member-reveal text-center">

          <h2
            className="font-dancing
                       text-[clamp(36px,10vw,50px)]
                       font-bold leading-tight
                       text-[#657452]"
          >

            Sita Shree Family

          </h2>

          <img
            src="/divider.png"
            alt=""
            className="mx-auto mt-1 w-[45%]
                       max-w-[150px]"
          />

        </div>

        {/* Blessings */}

        <div className="member-reveal mt-3 text-center">

          <h3 className="member-label">

            Warm Regards and Blessings from

          </h3>

          <p className="member-blessing">

            Shri Rajababu Ushadevi Agrawal

          </p>

        </div>

        {/* Family Members */}

        <div className="member-reveal member-family-grid">

          {/* Warm Well Wishers */}

          <div className="member-family-column">

            <h3 className="member-label">

              Warm Well Wishers

            </h3>

            <div className="member-names">

              <p>Dinesh Agrawal</p>

              <p>Suresh Agrawal</p>

              <p>Mahesh Agrawal</p>

            </div>

          </div>

          {/* Awaiting Your Gracious Presence */}

          <div className="member-family-column">

            <h3 className="member-label">

              Awaiting Your Gracious Presence

            </h3>

            <div className="member-names">

              <p>Manish Manisha Agrawal</p>

              <p>Rupesh Ruchi Agrawal</p>

            </div>

          </div>

        </div>

        {/* Little Ones */}

        <div className="member-reveal member-little-ones">

          <h3 className="member-small-heading">

            With Love from Little Ones

          </h3>

          <div className="member-children">

            <span>Shriya Agrawal</span>

            <span>Somya Agrawal</span>

            <span>Divy Agrawal</span>

          </div>

        </div>

        {/* Maternal Side */}

        <div className="member-reveal member-maternal">

          <h3 className="member-label">

            Maternal Side

          </h3>

          <p className="member-text">

            Babulalji Prahaladasji Agrawal

          </p>

          <p className="member-location">

            Narsighbazar, Indore

          </p>

        </div>

        {/* Establishments Heading */}

        <div className="member-reveal member-heading">

          <span />

          <h3 className="member-small-heading">

            Establishments

          </h3>

          <span />

        </div>

        {/* Establishments List */}

        <div className="member-reveal member-business-grid">

          {establishments.map((name) => (

            <p
              key={name}
              className="member-business"
            >

              {name}

            </p>

          ))}

        </div>

        {/* Address and Contact */}

        <div className="member-reveal member-contact">

          <h3 className="member-label">

            Address

          </h3>

          <p className="member-address">

            B3-B4 Oscar Township,

            <br />

            Bicholi Hapsee, A.B. Road Bypass

          </p>

          <h3 className="member-label member-contact-label">

            Contact Number

          </h3>

          <div className="member-phone">

            <a href="tel:+919826032727">

              9826032727

            </a>

            <span className="member-phone-divider" />

            <a href="tel:+919826732727">

              9826732727

            </a>

          </div>

        </div>

        {/* Closing Message */}

        <div className="member-reveal member-closing">

          <p
            className="font-dancing
                       text-[clamp(25px,7vw,32px)]
                       font-bold leading-snug
                       text-[#657452]"
          >

            Your Presence is the only gift we ask for.

          </p>

        </div>

      </div>

      <style>{`

        /* Main Section */

        .member-section {

          position: relative;

          background: #F5ECDD;

          isolation: isolate;

        }

        /* Soft Melt Effect */

        .member-melt {

          position: absolute;

          top: -45px;

          left: 0;
          right: 0;

          height: 46px;

          z-index: 5;

          pointer-events: none;

          background: linear-gradient(

            to bottom,

            rgba(245, 236, 221, 0) 0%,

            rgba(245, 236, 221, 0.20) 25%,

            rgba(245, 236, 221, 0.60) 60%,

            #F5ECDD 100%

          );

        }

        /* Common Labels */

        .member-label {

          margin: 0;

          font-family: "Lora", serif;

          font-size: 10px;
          font-weight: 600;

          line-height: 1.5;

          letter-spacing: 1.1px;

          text-transform: uppercase;

          color: #8F754E;

          text-align: center;

        }

        /* Blessings */

        .member-blessing {

          margin-top: 6px;

          font-family: "Lora", serif;

          font-size: clamp(15px, 4.1vw, 19px);

          font-weight: 500;
          font-style: italic;

          line-height: 1.5;

          color: #657452;

        }

        /* Family Grid */

        .member-family-grid {

          display: grid;

          grid-template-columns:

            minmax(0, 1fr)

            minmax(0, 1fr);

          margin-top: 18px;

          padding: 10px 0;

          border-top: 1px solid #B99A6960;

          border-bottom: 1px solid #B99A6960;

          text-align: center;

        }

        .member-family-column {

          padding: 0 8px;

        }

        .member-family-column:first-child {

          border-right: 1px solid #B99A6960;

        }

        .member-family-column .member-label {

          display: flex;

          min-height: 32px;

          align-items: center;
          justify-content: center;

        }

        /* Family Names */

        .member-names {

          display: flex;

          flex-direction: column;

          gap: 5px;

          margin-top: 8px;

          font-family: "Lora", serif;

          font-size: 13px;

          line-height: 1.5;

          color: #534D43;

        }

        /* Script Headings */

        .member-small-heading {

          font-family: "Dancing Script", cursive;

          font-size: 29px;
          font-weight: 700;

          line-height: 1.15;

          color: #657452;

          text-align: center;

        }

        /* Little Ones */

        .member-little-ones {

          margin-top: 13px;

          padding: 8px 0;

          text-align: center;

        }

        .member-children {

          display: flex;

          flex-wrap: wrap;

          justify-content: center;

          gap: 4px 12px;

          margin-top: 8px;

          font-family: "Lora", serif;

          font-size: 12px;

          line-height: 1.5;

          color: #534D43;

        }

        /* Maternal Side */

        .member-maternal {

          padding: 10px 0 15px;

          text-align: center;

        }

        .member-text {

          margin-top: 5px;

          font-family: "Lora", serif;

          font-size: 14px;
          font-style: italic;

          line-height: 1.5;

          color: #534D43;

        }

        .member-location {

          margin-top: 2px;

          font-family: "Lora", serif;

          font-size: 12px;

          color: #786B55;

        }

        /* Establishments Heading */

        .member-heading {

          display: flex;

          align-items: center;
          justify-content: center;

          gap: 10px;

          margin-bottom: 10px;

        }

        .member-heading span {

          flex: 1;

          height: 1px;

          max-width: 45px;

          background: #B99A69;

        }

        /* Establishments Layout */

        .member-business-grid {

          display: grid;

          grid-template-columns:

            minmax(0, 1fr)

            minmax(0, 1fr);

          gap: 8px 12px;

          text-align: center;

        }

        .member-business {

          display: flex;

          align-items: center;
          justify-content: center;

          padding: 5px 2px;

          border-bottom: 1px solid #B99A6935;

          font-family: "Lora", serif;

          font-size: 12px;

          line-height: 1.5;

          color: #60584D;

        }

        .member-business:last-child {

          grid-column: 1 / -1;

          border: none;

        }

        /* Address & Contact */

        .member-contact {

          margin-top: 14px;

          padding-top: 12px;

          border-top: 1px solid #B99A6960;

          text-align: center;

        }

        .member-address {

          margin-top: 5px;

          font-family: "Lora", serif;

          font-size: 12px;

          line-height: 1.6;

          color: #534D43;

        }

        .member-contact-label {

          margin-top: 10px;

        }

        /* Clickable Contact Numbers */

        .member-phone {

          display: flex;

          align-items: center;
          justify-content: center;

          flex-wrap: wrap;

          gap: 6px 10px;

          margin-top: 5px;

          font-family: "Lora", serif;

          font-size: 13px;
          font-weight: 600;

          color: #657452;

        }

        .member-phone a {

          text-decoration: none;

          color: inherit;

        }

        .member-phone a:hover {

          color: #AD895C;

        }

        .member-phone-divider {

          width: 1px;
          height: 12px;

          background: #B99A69;

        }

        /* Closing Message */

        .member-closing {

          margin-top: 17px;

          text-align: center;

          padding: 0 5px;

        }

        /* Small Mobile Screens */

        @media (max-width: 360px) {

          .member-label {

            font-size: 9px;
            letter-spacing: 0.7px;

          }

          .member-names {

            font-size: 12px;

          }

          .member-business {

            font-size: 11px;

          }

          .member-small-heading {

            font-size: 26px;

          }

          .member-children {

            font-size: 11px;

          }

          .member-melt {

            top: -35px;

            height: 36px;

          }

        }

      `}</style>

    </section>
  );
}