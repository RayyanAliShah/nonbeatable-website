import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  title: "Nonbeatable® — Creative Studio",
  description: "Art Direction, Branding, Strategy & Web Design. We craft bold digital experiences with intent, speed, and visual clarity.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-dark text-light font-body">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
