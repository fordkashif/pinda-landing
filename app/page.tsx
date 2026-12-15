import { readFileSync } from "node:fs";
import path from "node:path";
import Script from "next/script";

// The landing page markup lives in content/landing.html and its behaviour in public/landing.js.
// It is read once at build time, so the page is fully static.
const markup = readFileSync(path.join(process.cwd(), "content", "landing.html"), "utf8");

export default function Home() {
  return (
    <>
      <div id="pinda" dangerouslySetInnerHTML={{ __html: markup }} />
      <Script src="/landing.js" strategy="afterInteractive" />
    </>
  );
}
