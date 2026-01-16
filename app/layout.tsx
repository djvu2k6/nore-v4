import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="bg-parchment antialiased">
        {/* Wrap everything inside SmoothScroll */}
        <SmoothScroll>
          <Navbar />
          {children}
          <CustomCursor />
        </SmoothScroll>
      </body>
    </html>
  );
}