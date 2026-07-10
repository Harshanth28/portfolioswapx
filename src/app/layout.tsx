import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "SwapX | Industry-Academia Innovation Ecosystem",
  description:
    "SwapX bridges the gap between companies, colleges and students by transforming real business challenges into structured innovation programs. Become a Founding Partner.",
  keywords: [
    "industry academia collaboration",
    "innovation ecosystem",
    "student innovation",
    "talent discovery",
    "founding partner program",
    "business challenges",
    "college partnership",
  ],
  authors: [{ name: "SwapX" }],
  icons: {
    icon: "/swapx_logo.png",
  },
  openGraph: {
    title: "SwapX | Industry-Academia Innovation Ecosystem",
    description:
      "Transforming real business challenges into student innovation. Join the Founding Partner Program.",
    url: "https://swapx.com",
    siteName: "SwapX",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwapX | Industry-Academia Innovation Ecosystem",
    description:
      "Transforming real business challenges into student innovation. Join the Founding Partner Program.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "SwapX",
              description:
                "Industry-Academia Innovation Ecosystem bridging companies, colleges and students.",
              url: "https://swapx.com",
              logo: "https://swapx.com/swapx_logo.png",
              foundingDate: "2025",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col noise-bg">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
