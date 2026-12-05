
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Birgül Demirden | Frontend Developer",
  description:
    "React ve Next.js ile modern, kullanıcı odaklı web deneyimleri geliştiriyorum.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="tr" className="dark">
      <body
        className={`${jakarta.className} bg-[#09070F] text-white antialiased selection:bg-[#B175FF]/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
