import "./globals.css";

export const metadata = {
  title: "Hedgre Institute — Career education, labs and credentials",
  description:
    "Career education, labs and credentials. Weeknights on theory, Saturdays on the lab bench. Delivered in London, certified in the UK.",
  icons: { icon: "/hedgre-logo.png", apple: "/hedgre-logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

