import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const establishments = [
  "Sitaram Shreenarayan Agrawal",
  "Manish Trading Company",
  "R.J. Marketing pvt Ltd",
  "M.R. Agro overseas pvt ltd",
  "Trimurthy Developers",
  "Trimurthy Developers and Investors",
  "Shikhar Housing Development pvt ltd",
];

const MAP_LINK =
  "https://maps.app.goo.gl/JsCFD4KSoEcP9g669?g_st=iw";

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
            duration: 1.2,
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
      className="member-section"
    >

      {/* Top Right Floral Artwork */}

      <img
        src="/countdown-corner.png"
        alt=""
        className="member-corner member-corner-top"
      />

      {/* Bottom Left Floral Artwork */}

      <img
        src="/countdown-corner.png"
        alt=""
        className="member-corner member-corner-bottom"
      />

      <div className="member-content">

        {/* Main Heading */}

        <header className="member-reveal member-header">

          <img
            src="/divider.png"
            alt=""
            className="member-main-divider"
          />

          <h2 className="member-title">
            Sita Shree Family
          </h2>

        </header>

        {/* Blessings */}

        <div className="member-reveal member-blessings">

          <div className="member-ornamental-line">
            <span />
            <i />
            <span />
          </div>

          <h3 className="member-label">
            Warm Regards and Blessings from
          </h3>

          <p className="member-blessing-name">
            Shri Rajababu Ushadevi Agrawal
          </p>

          <div className="member-ornamental-line">
            <span />
            <i />
            <span />
          </div>

        </div>

        {/* Family Members */}

        <div className="member-reveal member-family-grid">

          <div className="member-family-column">

            <h3 className="member-label">
              Warm Well Wishers
            </h3>

            <span className="member-small-rule" />

            <div className="member-names">

              <p>Dinesh Agrawal</p>
              <p>Suresh Agrawal</p>
              <p>Mahesh Agrawal</p>

            </div>

          </div>

          <div className="member-family-column">

            <h3 className="member-label">
              Awaiting Your Gracious Presence
            </h3>

            <span className="member-small-rule" />

            <div className="member-names">

              <p>Manish Manisha Agrawal</p>
              <p>Rupesh Ruchi Agrawal</p>

            </div>

          </div>

        </div>

        {/* Little Ones */}

        <div className="member-reveal member-little-ones">

          <h3 className="member-script-heading">
            With Love from Little Ones
          </h3>

          <div className="member-children">

            <span>Shriya Agrawal</span>

            <span>Somya Agrawal</span>

            <span>Divy Agrawal</span>

          </div>

        </div>

        {/* Floral Separator */}

        <img
          src="/divider.png"
          alt=""
          className="member-reveal member-middle-divider"
        />

        {/* Maternal Side */}

        <div className="member-reveal member-maternal">

          <h3 className="member-label">
            Maternal Side
          </h3>

          <p className="member-maternal-name">
            Babulalji Prahaladasji Agrawal
          </p>

          <p className="member-location">
            Narsinghbazar, Indore
          </p>

        </div>

        {/* Establishments */}

        <div className="member-reveal member-establishments">

          <h3 className="member-establishment-title">

            <span />

            Establishments

            <span />

          </h3>

          <div className="member-business-grid">

            {establishments.map((name) => (

              <p
                key={name}
                className="member-business"
              >
                {name}
              </p>

            ))}

          </div>

        </div>

        {/* Address & Contact Details */}

        <div className="member-reveal member-contact">

          <div className="member-ornamental-line">
            <span />
            <i />
            <span />
          </div>

          <h3 className="member-label">
            Address
          </h3>

          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="member-address"
          >
            B3-B4 Oscar Township,
            <br />
            Bicholi Hapsee, A.B. Road Bypass
          </a>

          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="member-map-link"
          >
            View on Map ↗
          </a>

          <h3 className="member-label member-contact-label">
            Contact Number
          </h3>

          <div className="member-phone">

            <a href="tel:+919826032727">
              9826032727
            </a>

            <span />

            <a href="tel:+919826732727">
              9826732727
            </a>

          </div>

        </div>

        {/* Closing Message */}

        <div className="member-reveal member-closing">

          <p>
            Your Presence is the only gift
            we ask for.
          </p>

          <img
            src="/divider.png"
            alt=""
            className="member-bottom-divider"
          />

        </div>

      </div>

      <style>{`

        /* Main Section */

        .member-section {

          position: relative;
          isolation: isolate;

          width: 100%;
          max-width: 500px;
          margin: 0 auto;

          padding: 22px clamp(20px, 6vw, 30px) 24px;

          background: transparent;

          overflow: hidden;

        }

        .member-content {
          position: relative;
          z-index: 2;
        }


        /* Floral Corner Decorations */

        .member-corner {

          position: absolute;

          width: clamp(75px, 22vw, 110px);

          height: auto;

          pointer-events: none;

          opacity: 0.85;

        }

        .member-corner-top {

          top: 8px;
          right: 5px;

          transform: scaleX(-1);

        }

        .member-corner-bottom {

          bottom: 5px;
          left: 5px;

          transform: scaleY(-1);

        }


        /* Heading */

        .member-header {
          text-align: center;
        }

        .member-main-divider {

          display: block;

          width: 38%;
          max-width: 155px;

          margin: 0 auto 8px;

        }

        .member-title {

          font-family: "Dancing Script", cursive;

          font-size: clamp(36px, 10vw, 53px);

          font-weight: 700;
          line-height: 1.2;

          color: #657452;

        }


        /* Antique Gold Line */

        .member-ornamental-line {

          display: flex;

          align-items: center;
          justify-content: center;

          gap: 9px;

          width: 80%;
          margin: 0 auto;

        }

        .member-ornamental-line span {

          height: 1px;
          flex: 1;

          background: linear-gradient(
            to right,
            transparent,
            #B99A69
          );

        }

        .member-ornamental-line span:last-child {

          transform: rotate(180deg);

        }

        .member-ornamental-line i {

          width: 5px;
          height: 5px;

          border: 1px solid #B99A69;

          transform: rotate(45deg);

        }


        /* Common Labels */

        .member-label {

          font-family: "Lora", serif;

          font-size: 10px;
          font-weight: 600;

          text-transform: uppercase;
          letter-spacing: 1px;

          line-height: 1.6;

          color: #8B704B;

          text-align: center;

        }


        /* Blessings */

        .member-blessings {

          margin-top: 15px;

          text-align: center;

        }

        .member-blessings h3 {
          margin-top: 12px;
        }

        .member-blessing-name {

          margin: 5px 0 12px;

          font-family: "Lora", serif;

          font-size: clamp(15px, 4vw, 19px);

          font-style: italic;
          line-height: 1.5;

          color: #657452;

        }


        /* Family Members */

        .member-family-grid {

          display: grid;

          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1fr);

          margin-top: 20px;

          text-align: center;

        }

        .member-family-column {

          min-width: 0;
          padding: 0 9px;

        }

        .member-family-column:first-child {

          border-right: 1px solid #B99A6960;

        }

        .member-family-column .member-label {

          display: flex;

          align-items: center;
          justify-content: center;

          min-height: 34px;

        }

        .member-small-rule {

          display: block;

          width: 25px;
          height: 1px;

          margin: 5px auto 9px;

          background: #B99A69;

        }

        .member-names {

          display: flex;
          flex-direction: column;

          gap: 5px;

          font-family: "Lora", serif;

          font-size: clamp(12px, 3.4vw, 15px);

          line-height: 1.6;

          color: #534D43;

        }


        /* Script Headings */

        .member-script-heading {

          font-family: "Dancing Script", cursive;

          font-size: clamp(25px, 7vw, 32px);

          font-weight: 700;
          line-height: 1.2;

          color: #657452;

        }


        /* Little Ones */

        .member-little-ones {

          margin-top: 24px;

          text-align: center;

        }

        .member-children {

          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));

          align-items: center;

          margin-top: 10px;

          font-family: "Lora", serif;

          font-size: clamp(11px, 3vw, 13px);

          line-height: 1.5;

          color: #534D43;

        }

        .member-children span {

          padding: 0 5px;

        }

        .member-children span:not(:last-child) {

          border-right: 1px solid #B99A6950;

        }

        .member-middle-divider {

          display: block;

          width: 38%;
          max-width: 150px;

          margin: 16px auto 10px;

        }


        /* Maternal Side */

        .member-maternal {

          text-align: center;

        }

        .member-maternal-name {

          margin-top: 5px;

          font-family: "Lora", serif;

          font-size: 14px;
          font-style: italic;

          line-height: 1.5;

          color: #534D43;

        }

        .member-location {

          margin-top: 3px;

          font-family: "Lora", serif;

          font-size: 12px;

          color: #786B55;

        }


        /* Establishments */

        .member-establishments {

          margin-top: 21px;

        }

        .member-establishment-title {

          display: flex;

          align-items: center;
          justify-content: center;

          gap: 12px;

          margin-bottom: 13px;

          font-family: "Dancing Script", cursive;

          font-size: 30px;

          font-weight: 700;

          color: #657452;

        }

        .member-establishment-title span {

          width: 32px;
          height: 1px;

          background: #B99A69;

        }

        .member-business-grid {

          display: grid;

          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1fr);

          gap: 0 15px;

        }

        .member-business {

          display: flex;

          align-items: center;
          justify-content: center;

          min-height: 35px;

          padding: 7px 3px;

          border-bottom: 1px solid #B99A6935;

          font-family: "Lora", serif;

          font-size: 12px;

          line-height: 1.5;

          color: #60584D;

          text-align: center;

        }

        .member-business:last-child {

          grid-column: 1 / -1;

          border-bottom: none;

        }


        /* Address */

        .member-contact {

          margin-top: 17px;

          text-align: center;

        }

        .member-contact > .member-label {

          margin-top: 12px;

        }

        .member-address {

          display: block;

          margin-top: 5px;

          font-family: "Lora", serif;

          font-size: 13px;

          line-height: 1.6;

          text-decoration: none;

          color: #534D43;

        }

        .member-map-link {

          display: inline-block;

          margin-top: 7px;

          padding: 5px 15px;

          border: 1px solid #B99A6980;
          border-radius: 30px;

          font-family: "Lora", serif;

          font-size: 10px;

          letter-spacing: 0.5px;

          color: #657452;

          text-decoration: none;

          transition: all 0.3s ease;

        }

        .member-map-link:hover {

          background: #657452;

          color: #FFF4E1;

          border-color: #657452;

        }

        .member-contact-label {

          margin-top: 13px;

        }


        /* Contact Numbers */

        .member-phone {

          display: flex;

          justify-content: center;
          align-items: center;
          flex-wrap: wrap;

          gap: 10px;

          margin-top: 6px;

          font-family: "Lora", serif;

          font-size: 14px;
          font-weight: 500;

        }

        .member-phone a {

          color: #657452;

          text-decoration: none;

        }

        .member-phone span {

          width: 1px;
          height: 11px;

          background: #B99A69;

        }


        /* Closing Message */

        .member-closing {

          margin-top: 20px;

          text-align: center;

        }

        .member-closing p {

          max-width: 320px;

          margin: 0 auto;

          font-family: "Dancing Script", cursive;

          font-size: clamp(24px, 6vw, 31px);

          line-height: 1.4;

          font-weight: 700;

          color: #657452;

        }

        .member-bottom-divider {

          display: block;

          width: 35%;
          max-width: 140px;

          margin: 10px auto 0;

        }


        /* Small Mobile Screen */

        @media (max-width: 360px) {

          .member-label {

            font-size: 9px;

            letter-spacing: 0.6px;

          }

          .member-business {
            font-size: 11px;
          }

          .member-family-column {
            padding: 0 5px;
          }

          .member-phone {
            font-size: 12px;
          }

          .member-corner {

            width: 70px;

            opacity: 0.7;

          }

        }

      `}</style>

    </section>

  );
}