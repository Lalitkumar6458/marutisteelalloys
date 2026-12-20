import { Html, Head, Main, NextScript } from "next/document";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": "https://www.marutisteelalloys.com/#organization",
  name: "Maruti Steel Alloys",
  alternateName: "MSA",
  url: "https://www.marutisteelalloys.com",
  logo: "https://www.marutisteelalloys.com/Images/logo.png",
  image: "https://www.marutisteelalloys.com/Images/catalog/product-range.webp",
  description:
    "ISO 9001:2015 certified manufacturer, stockist and supplier of stainless steel, carbon steel, alloy steel, duplex and nickel alloy pipes, tubes, buttweld & forged fittings, flanges, sheets, plates, fasteners and dairy fittings. Fabrication jobs as per drawing.",
  email: "marutisteela@gmail.com",
  telephone: ["+91-9769962083", "+91-9328158053", "+91-22-66393892"],
  taxID: "27BREPG1665F1ZY",
  founder: { "@type": "Person", name: "Bharat Modi" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "42, Devidas Mansion, 1st Carpenter Street, C.P. Tank",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400004",
    addressCountry: "IN",
  },
  areaServed: "IN",
  sameAs: ["https://www.facebook.com/profile.php?id=100064562211511"],
  hasCredential: ["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2015", "PED", "CE"],
};

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        <meta name="google-site-verification" content="l2dqagnyl7mYUoZZB5vMCaUhM78GeegUXAZGaI2Jdsg" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/Images/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
