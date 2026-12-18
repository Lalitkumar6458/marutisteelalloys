import Head from "next/head";
import { useRouter } from "next/router";
import { SITE_URL, websiteData } from "@/public/constantData";

const DEFAULT_IMAGE = "/Images/catalog/product-range.webp";
const DEFAULT_DESC =
  "ISO 9001:2015 certified manufacturer, stockist & supplier of stainless steel, carbon steel, alloy steel, duplex & nickel alloy pipes, tubes, fittings, flanges, sheets and fasteners in Mumbai, India.";

/**
 * Per-page SEO tags: title, description, canonical, Open Graph, Twitter
 * and optional JSON-LD structured data.
 */
const Seo = ({ title, description = DEFAULT_DESC, image = DEFAULT_IMAGE, path, keywords, jsonLd, noindex = false }) => {
  const router = useRouter();
  const cleanPath = (path ?? router.asPath ?? "/").split(/[?#]/)[0];
  const url = `${SITE_URL}${cleanPath === "/" ? "" : cleanPath}`;
  const fullTitle = title ? `${title} | ${websiteData.name}` : `${websiteData.name} – Pipes, Fittings & Flanges Manufacturer in Mumbai`;
  const img = image.startsWith("http") ? image : `${SITE_URL}${image.startsWith("/") ? "" : "/"}${image}`;
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} key="description" />
      {keywords ? <meta name="keywords" content={keywords} key="keywords" /> : null}
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} key="robots" />
      <link rel="canonical" href={url} key="canonical" />
      <meta property="og:title" content={fullTitle} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
      <meta property="og:type" content="website" key="og:type" />
      <meta property="og:url" content={url} key="og:url" />
      <meta property="og:image" content={img} key="og:image" />
      <meta property="og:site_name" content={websiteData.name} key="og:site_name" />
      <meta property="og:locale" content="en_IN" key="og:locale" />
      <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      <meta name="twitter:title" content={fullTitle} key="twitter:title" />
      <meta name="twitter:description" content={description} key="twitter:description" />
      <meta name="twitter:image" content={img} key="twitter:image" />
      {ld.map((item, i) => (
        <script
          key={`ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </Head>
  );
};

/* ---------- structured data helpers ---------- */
export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
  })),
});

export default Seo;
