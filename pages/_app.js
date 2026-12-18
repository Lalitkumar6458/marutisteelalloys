import Layout from "@/components/Base/Layout";
import "@/styles/globals.css";
import Head from "next/head";

export default function App({ Component, pageProps }) {
  // Note: the old full-screen loader was removed – it hid all page content
  // from Google (server HTML only contained the loader).
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Maruti Steel Alloys" />
        <meta name="theme-color" content="#0066AA" />
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Mumbai" />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
