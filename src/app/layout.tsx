import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "王燚 / Yi Wang",
  description: "私人影像档案馆",
  openGraph: {
    title: "王燚 / Yi Wang",
    description: "私人影像档案馆",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full bg-black">
      <body className="min-h-full bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
