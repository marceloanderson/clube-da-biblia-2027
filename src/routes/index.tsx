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

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: baseUrl,
    description,
  },
  {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: "Navegação do Clube da Bíblia 2027",
    hasPart: [
      {
        "@type": "WebPage",
        name: "A Metodologia",
        url: `${baseUrl}/#metodologia`,
      },
      {
        "@type": "WebPage",
        name: "Plano 2027",
        url: `${baseUrl}/#plano`,
      },
      {
        "@type": "WebPage",
        name: "Hoje",
        url: `${baseUrl}/#hoje`,
      },
      {
        "@type": "WebPage",
        name: "FAQ",
        url: `${baseUrl}/#faq`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "E se eu atrasar um dia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Não desista por causa de um dia. Retome de onde parou e distribua as leituras pendentes ao longo da semana. O objetivo é constância, não perfeição. Seu progresso fica salvo neste dispositivo.",
        },
      },
      {
        "@type": "Question",
        name: "Qual tradução da Bíblia usar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use a tradução que você compreende melhor. NVI, NAA, ARA e NVT são boas opções. O plano segue os livros e os 1.189 capítulos do cânon protestante, independentemente da tradução.",
        },
      },
      {
        "@type": "Question",
        name: "O grupo é gratuito?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A proposta do Clube é uma comunidade gratuita de leitura e encorajamento. Você só precisa da sua Bíblia e do desejo de caminhar com a gente.",
        },
      },
      {
        "@type": "Question",
        name: "Quanto tempo por dia preciso?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Em geral, reserve de 10 a 15 minutos. Cada dia mostra uma estimativa conforme os capítulos. Trechos maiores podem pedir mais tempo; leia no seu ritmo.",
        },
      },
      {
        "@type": "Question",
        name: "Por que começar pelo Novo Testamento?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Conhecer Jesus primeiro dá a lente para entender toda a história da redenção. Depois, o Antigo Testamento ganha profundidade, e o ano termina com Salmos e Provérbios.",
        },
      },
    ],
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      ...(baseUrl ? [{ rel: "canonical", href: baseUrl }] : []),
      { rel: "image_src", href: ogImageUrl },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData),
      },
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
