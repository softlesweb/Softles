import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import RelatedServices from "../components/service/RelatedServices";
import WordPressHero from "./components/WordPressHero";
import WordPressTrust from "./components/WordPressTrust";
import WordPressServices from "./components/WordPressServices";
import WordPressProcess from "./components/WordPressProcess";
import WordPressTechStack from "./components/WordPressTechStack";
import WordPressProjects from "./components/WordPressProjects";
import WordPressBenefits from "./components/WordPressBenefits";
import WordPressFAQ from "./components/WordPressFAQ";

export const metadata = {
  title: "WordPress Development Services — SoftLes",
  description: "Custom WordPress solutions built for growth. From custom themes and WooCommerce stores to headless architectures. Get scalable, secure, high-performing WordPress websites.",
  alternates: { canonical: "/wordpress-development" },
  openGraph: {
    title: "WordPress Development Services — SoftLes",
    description:
      "Custom themes, WooCommerce and headless WordPress — scalable, secure, high-performing websites built for growth.",
    url: "https://softles.in/wordpress-development",
  },
};

export default function WordPressDevelopment() {
  return (
    <main className="bg-page overflow-x-hidden">
      <WordPressHero />
      <WordPressProjects />
      <WordPressServices />
      <WordPressTrust />
      <WordPressProcess />
      <WordPressTechStack />
      <WordPressBenefits />
      <RelatedServices
        show={["custom", "shopify", "compare"]}
        copy="WordPress suits content-led sites. If you mainly sell products, or need something fully custom, we build those too."
      />
      <WordPressFAQ />
      <ContactSection />      <Footer />
    </main>
  );
}
