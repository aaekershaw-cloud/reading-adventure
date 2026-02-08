import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reading Adventure - Learn to Read!",
  description: "A fun, game-based reading adventure for kids",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-body">
        <div className="relative z-10 min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
