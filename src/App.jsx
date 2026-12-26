import Hero from "./Components/Hero";
import Family from "./Components/Family";
import RevealDate from "./Components/RevealDate";
import Events from "./Components/Events";
import Countdown from "./Components/Countdown";
// import Rsvp from "./Components/Rsvp";
import Thankyou from "./Components/Thankyou";

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#EEE3EB]">
      <Hero />
          <Family />
           <RevealDate />
         <Events />
         <Countdown/>
          {/* <Rsvp /> */}
          <Thankyou />
    </main>
  );
}