import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/**
 * The design's tokens. Type sizes and gaps are fluid: `cqw` is 1% of the width
 * of the `page` container (the wrapper in src/app/layout.tsx), so they scale
 * with the page between the two fixed ends of each clamp().
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d1d1f",
        muted: "#6e6e73",
        paper: "#f5f5f7",
        rule: { DEFAULT: "#d2d2d7", soft: "#e3e3e8", dark: "#38383a" },
        action: "#0071ec",
        link: { DEFAULT: "#0062ce", dark: "#3f9eff" },
        // Surfaces and secondary text on the black sections.
        night: { card: "#1c1c1e", button: "#2c2c2e", text: "#a1a1a6" },
        device: { DEFAULT: "#111112", edge: "#4a4a4d" },
      },
      fontFamily: {
        // San Francisco on Apple devices, Inter everywhere else.
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "var(--font-inter)",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        section: [
          "clamp(40px, 5.6cqw, 80px)",
          { lineHeight: "1.04", letterSpacing: "-0.042em", fontWeight: "600" },
        ],
        // The heading of a group inside a section.
        feature: [
          "clamp(38px, 4.4cqw, 62px)",
          { lineHeight: "1.05", letterSpacing: "-0.04em", fontWeight: "600" },
        ],
        title: [
          "26px",
          { lineHeight: "1.2", letterSpacing: "-0.025em", fontWeight: "600" },
        ],
        // The sentence under a card's title.
        lead: [
          "21px",
          { lineHeight: "1.3", letterSpacing: "-0.018em", fontWeight: "600" },
        ],
      },
      spacing: {
        // Side padding of a section, and the space above and below one.
        gutter: "clamp(20px, 5cqw, 72px)",
        section: "clamp(64px, 4.9cqw, 96px)",
        // Space above a section the nav links to, so its heading clears the
        // floating nav, which ends 68px from the top.
        anchor: "clamp(88px, 4.9cqw, 96px)",
      },
      borderRadius: {
        card: "32px",
      },
    },
  },
  plugins: [
    // narrow:… applies on phones and tiny:… on the smallest ones, by the width
    // of the page container.
    plugin(({ addVariant }) => {
      addVariant("narrow", "@container page (max-width: 640px)");
      addVariant("tiny", "@container page (max-width: 359px)");
    }),
  ],
};

export default config;
