import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ContactDialogProvider } from "./contact-dialog";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "The Target Point | 24×7 Study Library";
const description =
  "The Target Point is a 24×7 study library in Mirpur Hindu, Uttar Pradesh, with individual desks, air conditioning and Wi-Fi for focused study and exam preparation.";
const previewImage = {
  url: "/images/exterior.jpg",
  width: 1600,
  height: 1197,
  alt: "The Target Point study library exterior",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://the-target-point.pages.dev"),
  title,
  description,
  alternates: { canonical: "/" },
  icons: { icon: { url: "/images/logo.jpg", type: "image/jpeg" } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "The Target Point",
    title,
    description,
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ContactDialogProvider>{children}</ContactDialogProvider>
      </body>
    </html>
  );
}
