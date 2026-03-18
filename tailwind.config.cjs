/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
    },
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Arial"],
        display: ["ui-serif", "Georgia", "serif"],
      },

      colors: {
        brand: {
          ink: "#0B0F19",
          sand: "#FFF6E8",
          clay: "#C65A3A",
          saffron: "#F4B400",
          mint: "#1DBA9A",
          majorelle: "#3B5BFF",
          date: "#7A4E2D",
          rose: "#FF4D7D",
        },
      },

      backgroundImage: {
        "brand-hero":
          "radial-gradient(1200px circle at 10% 10%, rgba(244,180,0,.25), transparent 40%), radial-gradient(900px circle at 90% 30%, rgba(29,186,154,.22), transparent 40%), radial-gradient(900px circle at 30% 90%, rgba(59,91,255,.20), transparent 45%)",
        "brand-glow":
          "radial-gradient(600px circle at 50% 0%, rgba(255,77,125,.18), transparent 55%)",
      },

      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,.08)",
        glow: "0 0 0 6px rgba(244,180,0,.10)",
        lift: "0 18px 50px rgba(0,0,0,.12)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },

      letterSpacing: {
        tightish: "-0.02em",
      },
    },
  },
  plugins: [],
};
