import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShadCN Shop",
  description: "A simple shop built with shadcn/ui and InstantDB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
