import type { Metadata } from "next";
import { Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";
import { baseMetadata } from "@/lib/metadata";
import { AuthWrapper } from "@/components";
import { DevPanel } from "@/components/DevPanel";

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${greatVibes.variable} ${poppins.variable} antialiased`}
      >
        <AuthWrapper>
          {children}
        </AuthWrapper>
        <DevPanel />
      </body>
    </html>
  );
}
