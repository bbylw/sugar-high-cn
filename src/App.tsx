import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Playground } from "./components/Playground";
import { FeatureGrid } from "./components/FeatureGrid";
import { LanguageAtlas } from "./components/LanguageAtlas";
import { Ecosystem } from "./components/Ecosystem";
import { Benchmarks } from "./components/Benchmarks";
import { Install } from "./components/Install";
import { Footer } from "./components/Footer";

export default function App() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Playground />
        <FeatureGrid />
        <LanguageAtlas />
        <Ecosystem />
        <Benchmarks />
        <Install />
      </main>
      <Footer />
    </>
  );
}
