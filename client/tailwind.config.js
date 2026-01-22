/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      width: {
        16: "4rem",
      },
      colors: {
        // 金融 Dashboard 颜色体系
        "bg-main": "#FFFFFF",
        "bg-sidebar": "#1F1F1F",
        "bg-card": "#FFFFFF",
        "primary-blue": "#8FAADC",
        "primary-blue-dark": "#7A9BC7",
        "accent-yellow": "#F1D58A",
        "text-main": "#2E2E2E",
        "text-secondary": "#8B8B8B",
        "text-tertiary": "#B8B8B8",
        "border-light": "#E8E8E8",
        // 保留 iOS 颜色作为备用
        ios: {
          bg: {
            primary: "#F2F2F7",
            secondary: "#FFFFFF",
            tertiary: "#E5E5EA",
            grouped: "#F2F2F7",
          },
          text: {
            primary: "#000000",
            secondary: "#8E8E93",
            tertiary: "#C7C7CC",
          },
          blue: {
            DEFAULT: "#007AFF",
            light: "#5AC8FA",
          },
          gray: {
            100: "#F2F2F7",
            200: "#E5E5EA",
            300: "#D1D1D6",
            400: "#C7C7CC",
            500: "#AEAEB2",
            600: "#8E8E93",
            700: "#636366",
            800: "#48484A",
            900: "#3A3A3C",
          },
          yellow: {
            100: "#FFF9C4",
            700: "#F57F17",
          },
          separator: "#C6C6C8",
          overlay: "rgba(0, 0, 0, 0.4)",
        },
      },
      borderRadius: {
        card: "16px",
        "card-lg": "24px",
        ios: "12px",
        "ios-lg": "16px",
        "ios-xl": "20px",
      },
      boxShadow: {
        card: "0 8px 24px rgba(0, 0, 0, 0.04)",
        "card-hover": "0 12px 32px rgba(0, 0, 0, 0.08)",
        ios: "0 2px 8px rgba(0, 0, 0, 0.08)",
        "ios-card": "0 1px 3px rgba(0, 0, 0, 0.1)",
        "ios-elevated": "0 4px 16px rgba(0, 0, 0, 0.12)",
      },
      fontSize: {
        welcome: ["28px", "32px"],
        number: ["32px", "40px"],
        title: ["16px", "18px"],
        body: ["14px", "15px"],
        caption: "12px",
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "Poppins", "system-ui", "sans-serif"],
        sf: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        roboto: ["Roboto", "system-ui", "sans-serif"],
        opensans: ["Open Sans", "system-ui", "sans-serif"],
      },
      spacing: {
        card: "24px",
        "card-lg": "32px",
        section: "32px",
      },
      backdropBlur: {
        ios: "20px",
      },
    },
  },
  plugins: [],
};
