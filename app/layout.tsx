import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://oc-automation.com"),
  title: {
    default: "OC Automation | Industrial Automation Parts Supplier",
    template: "%s | OC Automation",
  },
  description:
    "Global supplier of automation and control components. Access 500,000+ parts from Siemens, Mitsubishi, Omron, Fanuc & more. Fast quotes, dedicated account managers, worldwide delivery.",
  keywords: [
    "automation parts supplier",
    "industrial automation components",
    "Siemens parts",
    "Mitsubishi automation",
    "Omron distributor",
    "Fanuc parts",
    "Beckhoff supplier",
    "Schneider Electric parts",
    "PLC parts",
    "servo drive repair",
    "automation service exchange",
    "control components",
    "rare automation parts",
  ],
  authors: [{ name: "OC Automation" }],
  creator: "OC Automation",
  publisher: "OC Automation",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://oc-automation.com",
    siteName: "OC Automation",
    title: "OC Automation | Industrial Automation Parts Supplier",
    description:
      "Global supplier of 500,000+ automation and control components. Zero downtime solutions with fast turnaround.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OC Automation | Industrial Automation Parts Supplier",
    description:
      "Global supplier of 500,000+ automation and control components.",
  },
  alternates: { canonical: "https://oc-automation.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "OC Automation",
              url: "https://oc-automation.com",
              logo: "https://oc-automation.com/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+49-69-34876362",
                contactType: "sales",
                email: "contact@oc-automation.com",
                areaServed: "Worldwide",
                availableLanguage: "English",
              },
              sameAs: [],
              description:
                "Global supplier of automation and control components. Parts acquisition, service exchange, and repair services.",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
