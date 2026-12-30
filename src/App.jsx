import { useState } from "react";

import Hero from "./Components/Hero";
import Family from "./Components/Family";
import Events from "./Components/Events";
import Countdown from "./Components/Countdown";
import Rsvp from "./Components/Rsvp";
import Thankyou from "./Components/Thankyou";
import Members from "./Components/Members";
import AutoScroll from "./Components/AutoScroll";

import "./WeddingTheme.css";
import "./WeddingTheme.js";

export default function App() {

  const [isOpened, setIsOpened] = useState(false);
  const [lenis, setLenis] = useState(null);

  return (
    <main
      className="min-h-screen w-full"
      style={{
        backgroundColor: isOpened
          ? "#EEE3EB"
          : "#89916E",
      }}
    >

      <Hero
        onOpen={() => setIsOpened(true)}
        onLenisReady={setLenis}
      />

      {isOpened && (
        <>

          <Family />
          <Events />
          <Countdown />
          <Rsvp />
          <Members />
          <Thankyou />

          <AutoScroll lenis={lenis} />

        </>
      )}

    </main>
  );
}