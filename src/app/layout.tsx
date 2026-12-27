import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "MANNA PERFUMES | Find Your Signature Scent",
  description: "Discover Manna Perfumes and find your signature scent.",
  applicationName: "MANNA PERFUMES",
  openGraph: {
    title: "MANNA PERFUMES | Find Your Signature Scent",
    description: "A little luxury, in every drop.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
