import { BRAND } from "../../config/brand.js";
// import CubeMark from "../ui/CubeMark.jsx";
import Navbar from "./Navbar.jsx";

const HERO_IMAGE =
  "/images/image_1.png";

export default function Hero() {
  return (
    <section className="relative h-screen `min-h-[640px]` w-full overflow-hidden bg-ink">
      {/* The lens window everything inside opens up from the dark */}

      <div className="portal-open absolute inset-0 bg-sand-300">
        <img
          src={HERO_IMAGE}
          alt="Desert dunes under a warm sky"
          className="absolute inset-0 h-full w-full "
        />

        {/* Darkens the bottom so the headline stays readable */}
        <div className="absolute inset-0 `bg-gradient-to-t` from-ink/70 via-ink/10 to-transparent" />

        <Navbar />

        <div className="fade-in-late absolute inset-x-0 bottom-[8%] z-10 px-6 text-center">
          <h1 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-sand-100 sm:text-6xl">
            {BRAND.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-sand-100/85"></p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#start"
              className="rounded-full bg-sand-100 px-6 py-3 text-sm font-semibold text-bronze-900 transition-colors hover:bg-white"
            ></a>
          </div>
        </div>
      </div>

    </section>
  );
}
