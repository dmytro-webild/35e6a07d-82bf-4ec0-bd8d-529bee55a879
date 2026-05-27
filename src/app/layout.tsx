import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Green House Restaurant - Farm Fresh, Sustainably Served',
  description: 'Experience elevated dining at Green House Restaurant, where every organic, locally-sourced ingredient tells a story of environmental stewardship. Reserve your table today.',
  keywords: ["green house restaurant, sustainable dining, farm to table, organic food, local ingredients, eco-friendly restaurant, healthy eating, restaurant booking"],
  openGraph: {
    "title": "Green House Restaurant - Farm Fresh, Sustainably Served",
    "description": "Experience elevated dining at Green House Restaurant, where every organic, locally-sourced ingredient tells a story of environmental stewardship. Reserve your table today.",
    "url": "https://www.greenhouserestaurant.com",
    "siteName": "Green House Restaurant",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/unrecognizable-man-sitting-dining-table-holding-wedding-invitation-reception-hall_637285-1019.jpg",
        "alt": "Modern interior of Green House Restaurant with natural light and plants"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Green House Restaurant - Farm Fresh, Sustainably Served",
    "description": "Experience elevated dining at Green House Restaurant, where every organic, locally-sourced ingredient tells a story of environmental stewardship. Reserve your table today.",
    "images": [
      "http://img.b2bpic.net/free-photo/unrecognizable-man-sitting-dining-table-holding-wedding-invitation-reception-hall_637285-1019.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
