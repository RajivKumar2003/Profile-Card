import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rajiv Kumar — Profile",
  description: "Rajiv Kumar's personal profile and portfolio links.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
