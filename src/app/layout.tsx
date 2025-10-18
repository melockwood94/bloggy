import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.css"
import "./global.css";
import { Roboto } from "next/font/google"
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const roboto = Roboto({
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: "[R,A] Blog",
  description: "Just a blog about things I want to blog about.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.className} data-bs-theme="dark">
      <body>
        <div id="app">
          <NavBar />

          <main>
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
