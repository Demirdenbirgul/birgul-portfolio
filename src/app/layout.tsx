import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Birgül Demirden | FullStack Developer",
  description:
    "I build modern, user-focused web experiences with React and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${jakarta.className} bg-[#09070F] text-white antialiased selection:bg-[#B175FF]/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}