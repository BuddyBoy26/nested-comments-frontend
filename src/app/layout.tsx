import "./globals.css";
import NavbarClient from "@/components/NavbarClient";

export const metadata = {
  title: "Inter IIT Comments",
  description: "Next.js + TypeScript Comment Tree Frontend",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <NavbarClient />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
