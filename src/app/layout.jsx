import RootLayout from "@/components/RootLayout";
import { constructMetadata } from "@/config/site";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  adjustFontFallback: false,
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  adjustFontFallback: false,
});

export const metadata = constructMetadata({
  title: {
    template: "%s | Ahmad Agency",
    default: "Ahmad Agency",
  },
  description:
    "Growth systems for aesthetic clinics: better websites, faster follow-up, stronger local trust, more booked consultations.",
  image: "/agency.PNG",
});

export default function Layout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${newsreader.variable} h-full text-base antialiased`}
    >
      <body
        className="flex min-h-full flex-col bg-[var(--color-accent-deep)] text-[var(--color-text)]"
        style={{ colorScheme: "light" }}
      >
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  );
}
