import type { Metadata } from "next";
import "./globals.css";
import { messages } from "@/lib/messages";

export const metadata: Metadata = {
  title: {
    default: "TapCard — QR cards for Asian SMEs",
    template: "%s · TapCard",
  },
  description:
    "Show a QR. Visitors open your card in the browser, save the contact, and can leave their details. Yearly membership $58.20 paid at once.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">
          {messages.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
