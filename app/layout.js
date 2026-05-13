import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "The Market Prophet — Mobile gaming intelligence, distilled",
  description: "Daily briefs and weekly deep dives on mobile gaming — financials, top charts, M&A, and game launches.",
  metadataBase: new URL(process.env.SITE_URL || "https://marketprophet.vercel.app"),
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
