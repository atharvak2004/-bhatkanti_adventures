import { sahyadriRidge } from "@/lib/ridge";
import { Fort } from "./Fort";

// Hand-drawn Sahyadri skyline with a flat-topped fort hill in the middle (viewBox 600 × 200)
const LINE =
  "M0,172 L40,160 L70,162 L104,132 L150,128 L176,140 L214,136 L236,110 L252,104 L262,70 L344,66 L356,96 L388,100 L420,128 L470,124 L500,146 L548,150 L600,166";
const FILL = `${LINE} L600,200 L0,200 Z`;

// Mountain-shaped top edge the curtain carries as it sinks away
const EDGE = sahyadriRidge({ seed: 211, width: 1440, height: 200, base: 200, variance: 150 }).d;

export const LOADER_STATUS = ["Lacing up boots", "Packing the chai", "Finding the trail", "Chala, let's go"];

/** Markup for the intro curtain. Hero animates it (see Hero.tsx). */
export function Loader() {
  return (
    <div data-loader className="loader-fallback fixed inset-0 z-[100]" aria-hidden>
      {/* Ridge edge sits just above the curtain and comes into view as it sinks */}
      <svg
        className="absolute bottom-full left-0 h-[24vh] w-full"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path d={EDGE} fill="#0c0a09" />
      </svg>
      <div className="absolute inset-0 bg-forest" />

      <div data-loader-content className="relative flex h-full flex-col items-center justify-center px-6 text-sand">
        <svg viewBox="0 0 600 200" className="w-[min(80vw,560px)] overflow-visible">
          <defs>
            <radialGradient id="loader-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#fff4d6" />
              <stop offset="0.6" stopColor="#ffd890" />
              <stop offset="1" stopColor="#f6a95b" />
            </radialGradient>
          </defs>
          <circle data-loader-glow cx="302" cy="44" r="70" fill="#ffb21e" opacity="0" style={{ filter: "blur(18px)" }} />
          <circle data-loader-sun cx="302" cy="44" r="30" fill="url(#loader-sun)" transform="translate(0 90)" opacity="0" />
          <path data-loader-fill d={FILL} fill="#1c1410" opacity="0" />
          <g data-loader-fort>
            <Fort x={303} y={68} width={52} height={12} fill="#1c1410" flagClassName="loader-flag" />
          </g>
          <path
            data-loader-line
            d={LINE}
            fill="none"
            stroke="#ff6a13"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0 10000"
          />
          <circle data-loader-dot r="5" cx="0" cy="172" fill="#ffb21e" style={{ filter: "drop-shadow(0 0 6px #ffb21e)" }} />
        </svg>

        <p
          data-loader-word
          className="mt-8 font-marathi text-6xl text-bone md:text-8xl"
          style={{ clipPath: "inset(-20% 100% -20% 0)" }}
        >
          भटकंती
        </p>
        <p data-loader-sub className="mt-4 font-marathi text-lg text-ember md:text-xl">
          स्वराज्याच्या वाटेवर, सह्याद्रीच्या कुशीत
        </p>
      </div>

      <div data-loader-foot className="absolute inset-x-0 bottom-0 px-6 pb-6 md:px-10 md:pb-8">
        <div className="flex items-end justify-between gap-6">
          <p className="h-4 overflow-hidden text-xs uppercase tracking-[0.3em] text-sand/60">
            <span data-loader-status className="block">
              {LOADER_STATUS[0]}
            </span>
          </p>
          <p className="font-display leading-none text-bone">
            <span data-loader-count className="text-6xl tabular-nums md:text-8xl">
              0
            </span>
            <span className="text-3xl text-ember md:text-5xl">%</span>
          </p>
        </div>
        <div className="mt-4 h-px bg-sand/15">
          <div data-loader-bar className="h-full origin-left scale-x-0 bg-ember" />
        </div>
      </div>
    </div>
  );
}
