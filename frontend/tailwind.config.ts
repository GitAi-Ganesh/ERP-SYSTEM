/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                border: "var(--border)",
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#2563EB",
                    hover: "#1D4ED8",
                    foreground: "#FFFFFF",
                },
                slate: {
                    50: "#F8FAFC",
                    200: "#E2E8F0",
                    400: "#94A3B8",
                    600: "#475569",
                    900: "#0F172A",
                },
                success: "#059669",
                warning: "#D97706",
                error: "#DC2626",
            },
            spacing: {
                'micro': '4px',
                'small': '16px',
                'medium': '32px',
                'large': '64px',
            },
            boxShadow: {
                'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            }
        },
    },
    plugins: [],
}
