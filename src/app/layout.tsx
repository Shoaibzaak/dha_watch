import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/ui";
import ChatAssistant from "@/components/ChatAssistant";
import { getGujranwalaSectors } from "@/lib/prices";

const TITLE = "DHA Watch | DHA Pakistan Maps, Prices & Plots for Overseas Buyers";
const DESCRIPTION =
  "DHA Watch explains DHA Pakistan for overseas buyers: interactive maps, DHA Gujranwala sector prices in PKR and approximate USD, sample plots, and plain-English guides on files, transfers, Power of Attorney and possession. By Zaak, Teach with Zaak.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "DHA Pakistan",
    "DHA Gujranwala prices",
    "DHA sector prices PKR USD",
    "buy DHA plot from abroad",
    "overseas Pakistani property",
    "DHA Lahore",
    "DHA Islamabad",
    "DHA Karachi",
    "file vs plot DHA",
    "DHA Watch",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    siteName: "DHA Watch",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const sectors = await getGujranwalaSectors();
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatAssistant sectors={sectors} />
      </body>
    </html>
  );
}
