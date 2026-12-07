import type { Metadata } from "next";
import CustomersAppLinkClient from "./CustomersAppLinkClient";

/**
 * The one merchant-facing link to customer import (obizee-ops#437):
 * https://www.obizee.com/app/customers
 *
 * On Android the app's App Links filter claims /app on obizee.com and
 * www.obizee.com, so once /.well-known/assetlinks.json is served there
 * (obizee-ops#24) the app opens instead of this page. Until then, and on iPhone
 * and desktop, this page is what the merchant sees: the store badges and the
 * exact path inside the app. Copy comes only from the customer-data message
 * house (obizee-ops docs/marketing/customer-data-message-house.md).
 *
 * Not indexed: it is a hand-off page for links in blogs, reels and WhatsApp
 * messages, not an answer to a search.
 */
export const metadata: Metadata = {
  title: "Add your customers in the oBizee app",
  description:
    "Your old customers are your next orders. Get the oBizee app, then open Customers → Add customers you already have.",
  alternates: { canonical: "https://www.obizee.com/app/customers/" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Your old customers are your next orders",
    description: "Open Customers → Add customers you already have in the oBizee app.",
    url: "https://www.obizee.com/app/customers/",
    type: "website",
    siteName: "oBizee",
    images: [{ url: "/Obizee.png", alt: "oBizee" }],
  },
};

export default function CustomersAppLinkPage() {
  return <CustomersAppLinkClient />;
}
