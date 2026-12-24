import Hero from "./Components/Hero";
import Family from "./Components/Family";
import RevealDate from "./Components/RevealDate";
// import Events from "./Components/Events";

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#EEE3EB]">
      <Hero />
          <Family />
           <RevealDate />
           {/* <Events/> */}
    </main>
  );
}