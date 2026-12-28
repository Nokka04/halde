"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/animation";

let lenis = null;
const blocages = new Set();

export function bloquerDefilement(raison) {
  blocages.add(raison);
  document.documentElement.style.overflow = "hidden";
  lenis?.stop();
}

export function libererDefilement(raison) {
  blocages.delete(raison);
  if (blocages.size) return;
  document.documentElement.style.overflow = "";
  lenis?.start();
}

export function remonterEnHaut() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function useDefilementDoux() {
  useEffect(() => {
    const petitEcran = window.matchMedia("(max-width: 1000px)");
    const avancer = (temps) => lenis.raf(temps * 1000);

    const creer = () => {
      lenis?.destroy();
      const petit = petitEcran.matches;
      lenis = new Lenis({
        duration: petit ? 0.8 : 1.2,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        touchMultiplier: petit ? 1.5 : 2,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      if (blocages.size) lenis.stop();
    };

    creer();
    gsap.ticker.add(avancer);
    gsap.ticker.lagSmoothing(0);
    petitEcran.addEventListener("change", creer);
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      petitEcran.removeEventListener("change", creer);
      gsap.ticker.remove(avancer);
      lenis.destroy();
      lenis = null;
    };
  }, []);
}
