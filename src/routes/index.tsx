import { createFileRoute } from "@tanstack/react-router";
import shareImageAsset from "@/assets/clube-da-biblia-og-image-1.jpg";
import { siteConfig } from "@/config/siteConfig";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ActsTimeline } from "@/components/sections/ActsTimeline";
import { ReadingHub } from "@/components/sections/ReadingHub";
import { Community } from "@/components/sections/Community";
import { Host } from "@/components/sections/Host";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

const title = "Clube da Bíblia 2027 — Lendo a Bíblia Juntos em Um Ano";
const description =
  "365 dias no seu ritmo, com lembrete diário às 5h e grupo gratuito no WhatsApp.";

const baseUrl = siteConfig.url.replace(/\/$/, "");
const ogImageUrl = baseUrl ? `${baseUrl}/clube-da-biblia-og.jpg` : shareImageAsset;

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      ...(baseUrl ? [{ rel: "canonical", href: baseUrl }] : []),
      { rel: "image_src", href: ogImageUrl },
    ],
    meta: [
      { name: "google-site-verification", content: "QQbU-YEqJjwzJo2RLBkIh7rd0WuuDf_1R7DZawp_YU0" },
      { title },
      { name: "description", content: description },

      // Open Graph / Facebook / WhatsApp
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      ...(baseUrl ? [{ property: "og:url", content: baseUrl }] : []),
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:secure_url", content: ogImageUrl },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1024" },
      { property: "og:image:height", content: "1024" },
      {
        property: "og:image:alt",
        content: "Clube da Bíblia 2027 — Lendo a Bíblia Juntos em Um Ano — Salmos 119:105",
      },

      // Twitter / X Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
      {
        name: "twitter:image:alt",
        content: "Clube da Bíblia 2027 — Lendo a Bíblia Juntos em Um Ano — Salmos 119:105",
      },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ActsTimeline />
        <ReadingHub />
        <Community />
        <Host />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
