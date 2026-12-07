import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <meta name="theme-color" content="#090D0C" />
        <meta property="og:title" content="Yamamo Juan — Developer Portfolio" />
        <meta
          property="og:description"
          content="Information Technology student exploring backend engineering, artificial intelligence, data, and cybersecurity."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/image/profile.jpg" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="bg-sentinel-bg text-sentinel-text antialiased selection:bg-sentinel-lime/20 selection:text-sentinel-text">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
