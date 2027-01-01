export default function AnimatedWaveBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 h-dvh w-full overflow-hidden bg-[#FFF7F2]"
      aria-hidden="true"
    >
      {/* Top-left delicate peach veil */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="wave-drift-slow absolute -top-2 -left-[12%] h-[28vh] w-[124%] sm:h-[34vh]"
      >
        <defs>
          <linearGradient id="topLeftRibbon" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#FF7A1A" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFF7F2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L560,0 C420,90 310,165 215,270 C145,190 65,135 0,110 Z"
          fill="url(#topLeftRibbon)"
        />
      </svg>

      {/* Top Layer 1: Softest translucent sweep */}
      <svg
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        className="wave-drift-top-1 absolute -top-1 -left-[12%] h-[24vh] w-[124%] sm:h-[30vh]"
      >
        <defs>
          <linearGradient id="topWaveGrad1" x1="15%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.04" />
            <stop offset="55%" stopColor="#FF7A1A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E94E1B" stopOpacity="0.48" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,265 C1280,245 1135,175 1015,92 C915,24 765,10 610,18 C435,28 240,65 0,40 Z"
          fill="url(#topWaveGrad1)"
        />
      </svg>

      {/* Top Layer 2: Flowing mid orange ribbon */}
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        className="wave-drift-top-2 absolute -top-1 -left-[12%] h-[20vh] w-[124%] sm:h-[26vh]"
      >
        <defs>
          <linearGradient id="topWaveGrad2" x1="35%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#FF7A1A" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#E94E1B" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <path
          d="M710,0 L1440,0 L1440,235 C1325,212 1215,158 1120,108 C1025,58 905,36 790,12 Z"
          fill="url(#topWaveGrad2)"
        />
      </svg>

      {/* Top Layer 3: Rich upper-right orange-red crest */}
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="wave-drift-top-3 absolute -top-1 -left-[12%] h-[17vh] w-[124%] sm:h-[22vh]"
      >
        <defs>
          <linearGradient id="topWaveGrad3" x1="50%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E94E1B" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#E94E1B" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <path
          d="M905,0 L1440,0 L1440,185 C1355,150 1255,122 1170,74 C1095,30 1015,12 905,0 Z"
          fill="url(#topWaveGrad3)"
        />
      </svg>

      {/* Bottom Layer 1: Soft background silk wave */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="wave-drift-bot-1 absolute -bottom-1 -left-[12%] h-[25vh] w-[124%] sm:h-[30vh]"
      >
        <defs>
          <linearGradient id="botWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#FF7A1A" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E94E1B" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <path
          d="M0,125 C175,92 315,165 495,222 C690,285 905,295 1095,228 C1225,182 1325,128 1440,145 L1440,360 L0,360 Z"
          fill="url(#botWaveGrad1)"
        />
      </svg>

      {/* Bottom Layer 2: Mid warm orange sweep dipping low in center */}
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        className="wave-drift-bot-2 absolute -bottom-1 -left-[12%] h-[21vh] w-[124%] sm:h-[26vh]"
      >
        <defs>
          <linearGradient id="botWaveGrad2" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#E94E1B" stopOpacity="0.72" />
            <stop offset="42%" stopColor="#FF7A1A" stopOpacity="0.62" />
            <stop offset="72%" stopColor="#FF7A1A" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#E94E1B" stopOpacity="0.76" />
          </linearGradient>
        </defs>
        <path
          d="M0,165 C150,120 315,192 490,255 C675,320 885,318 1065,248 C1195,196 1310,138 1440,170 L1440,340 L0,340 Z"
          fill="url(#botWaveGrad2)"
        />
      </svg>

      {/* Bottom Layer 3: Foreground orange-red wave crests */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="wave-drift-bot-3 absolute -bottom-1 -left-[12%] h-[18vh] w-[124%] sm:h-[22vh]"
      >
        <defs>
          <linearGradient id="botWaveGrad3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E94E1B" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#FF7A1A" stopOpacity="0.82" />
            <stop offset="68%" stopColor="#FF7A1A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E94E1B" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path
          d="M0,192 C145,172 280,235 455,280 C650,328 925,318 1130,248 C1260,204 1345,180 1440,202 L1440,320 L0,320 Z"
          fill="url(#botWaveGrad3)"
        />
      </svg>

      {/* Soft center radial glow ensuring crisp readability for text and product cards */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 88% 58% at 50% 50%, rgba(255, 247, 242, 0.92) 0%, rgba(255, 247, 242, 0.55) 55%, rgba(255, 247, 242, 0) 100%)',
        }}
      />
    </div>
  );
}
