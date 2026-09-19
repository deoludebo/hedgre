import "./globals.css";

export const metadata = {
  title: "Hedgre — Professional education, built for what’s next.",
  description:
    "Hedgre is an AI-native professional education institution for ambitious technology careers.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

