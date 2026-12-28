"use client";
import { useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
// Une liste filtrée peut être vide : rien à signaler.
gsap.config({ nullTargetWarn: false });

export { gsap, ScrollTrigger, SplitText };

export const useAvantAffichage = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const mouvementReduit = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lance des animations GSAP et les annule toutes au démontage.
export function useAnimation(creer) {
  useAvantAffichage(() => {
    const contexte = gsap.context(creer);
    return () => contexte.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
