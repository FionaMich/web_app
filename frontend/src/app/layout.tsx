import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robotics Dojo - Judge Web App",
  description: "Robotics competition judge control panel and audience visualization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />
      </head>
      <body className="bg-gray-900 text-gray-100 text-lg">
        {children}
      </body>
    </html>
  );
}
