import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jhon Doe | Dashboard",
  description:
    "Dashboard template for Jhon Doe portfolio administration and content management.",
  icons: {
    icon: "/assets/images/jhondoe-tab.png",
  },
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
