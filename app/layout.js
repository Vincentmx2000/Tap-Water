import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "700"],
});

export const metadata = {
  title: "Tap Water | Design Agency — Straight from the Source",
  description: "Tap Water is a high-impact brutalist design agency. We build bold UI/UX, web development, branding, and digital marketing straight from the source.",
  keywords: ["Design Agency", "Brutalist Design", "UI/UX", "Web Development", "Branding", "Tap Water"],
  openGraph: {
    title: "Tap Water | Design Agency — Straight from the Source",
    description: "Bold brutalist design and web engineering. Straight from the source.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full selection:bg-[#FFE600] selection:text-black`}
    >
      <body className="font-sans min-h-full flex flex-col bg-white text-black antialiased">
        {children}
      </body>
    </html>
  );
}

