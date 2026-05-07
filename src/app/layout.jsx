import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Repro Services | High-Quality Printing Solutions in Patna",
  description: "Repro Services is a Patna-based printing and branding company offering high-quality printing, packaging, and advertising solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
