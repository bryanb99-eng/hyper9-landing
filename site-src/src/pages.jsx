import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import Home, { head as homeHead } from "@/pages/home";
import Privacy, { head as privacyHead } from "@/pages/privacy";
import Terms, { head as termsHead } from "@/pages/terms";

export const PAGES = {
  home: { Page: Home, head: homeHead, path: "/", files: ["index.html"] },
  // The longer addresses are the ones on file for the RingCentral text registration.
  privacy: { Page: Privacy, head: privacyHead, path: "/privacy", files: ["privacy.html", "privacy-policy.html"] },
  terms: { Page: Terms, head: termsHead, path: "/terms", files: ["terms.html", "terms-of-service.html"] },
};

export function Site({ page }) {
  const { Page } = PAGES[page];
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
    </div>
  );
}
