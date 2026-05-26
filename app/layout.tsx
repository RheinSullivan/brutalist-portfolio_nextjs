import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jhon Doe | Student and Junior Fullstack Developer",
  description:
    "Hello, I'm Jhon Doe, a budding Fullstack Developer, UI/UX Designer, Mobile Developer, 3D Model, and Content Creator who has a passion for building responsive, beautiful, and dynamic web applications.",
  icons: {
    icon: "/assets/images/jhondoe-tab.png",
  },
  openGraph: {
    type: "website",
    url: "https://example.com/",
    title: "Jhon Doe | Student and Junior Fullstack Developer",
    description:
      "Hello, I'm Jhon Doe, a budding Fullstack Developer, UI/UX Designer, Mobile Developer, 3D Model, and Content Creator who has a passion for building responsive, beautiful, and dynamic web applications.",
    images: [
      {
        url: "https://example.com/webku.png",
        width: 1200,
        height: 630,
        alt: "Jhon Doe Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jhon Doe | Student and Junior Fullstack Developer",
    description:
      "Hello, I'm Jhon Doe, a budding Fullstack Developer, UI/UX Designer, Mobile Developer, 3D Model, and Content Creator who has a passion for building responsive, beautiful, and dynamic web applications.",
    images: "https://example.com/webku.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
