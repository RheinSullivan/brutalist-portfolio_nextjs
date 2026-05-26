import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Projects | Jhon Doe",
  description:
    "Learn more about Jhon Doe — who I am, my background, and my journey as a developer.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
