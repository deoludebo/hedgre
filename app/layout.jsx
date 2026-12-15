import "./globals.css";

export const metadata = {
  title: "Hedgre Institute London — Career education, labs and credentials",
  description:
    "Career education, labs and credentials. Practical cybersecurity training online, in Abuja and in Lagos, certified in the UK. Next batch starts 25 January 2027.",
  icons: { icon: "/hedgre-logo.png", apple: "/hedgre-logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

