import { Metadata } from "next";

// setup SEO here
const SITE_URL = "https://25.sitachynrsybirthday.com/";
const title = "Sita's 25 Birthday";
const description =
  "A special birthday website to celebrate Sita Cahyani Arasy, filled with love, memories, and surprises from those who cherish her most.";

export const baseMetadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}`),
  title: {
    default: `${title}`,
    template: `${title} | %s`,
  },
  openGraph: {
    type: "website",
    title: `${title}`,
    description: `${description}`,
    siteName: `${title}`,
    images: [
      {
        url: `/icons/richlink.jpg`,
      },
    ],
  },

  // use this format if the logo has only one variant
  icons: [
    { rel: "icon", url: "/icons/favicon-96x96.png" },
    { rel: "apple-touch-icon", url: "/icons/apple-touch-icon.png" },
  ],
  twitter: {
    card: "summary_large_image",
    site: `${title}`,
    creator: "Antikode",
    images: `/icons/richlink.jpg`,
  },
  description: `${description}`,
  authors: [{ name: "Fatan Aminullah", url: "https://fatanaminullah.com" }],
  robots: "noindex, nofollow",
};
