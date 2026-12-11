import type { Metadata, Viewport } from "next";
import { Caprasimo, Bitter, Courier_Prime } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const caprasimo = Caprasimo({
  variable: "--font-display-retro",
  subsets: ["latin"],
  weight: ["400"],
});

const bitter = Bitter({
  variable: "--font-sans-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const courierPrime = Courier_Prime({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Portofolio Afriza",
  description:
    "Portfolio of M. Afriza Dwi I, a Web Developer Student & Aspiring Full-Stack Developer at SMK Negeri 4 Padalarang.",
  icons: {
    icon: "/logo-256.png",
    shortcut: "/logo-256.png",
    apple: "/logo-256.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${caprasimo.variable} ${bitter.variable} ${courierPrime.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
