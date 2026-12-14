// Scroll suave (Lenis) conectado a GSAP ScrollTrigger. Solo en escritorio y sin reducir movimiento:
// en móvil se usa el scroll nativo, que es el que la gente espera.

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis = null;
export const ALTURA_CABECERA = 84;

export const movimientoReducido = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function iniciarScroll() {
  if (lenis || movimientoReducido()) return;
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function irArriba() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

export function irA(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - ALTURA_CABECERA;
  if (lenis) lenis.scrollTo(y, { duration: 1.1 });
  else window.scrollTo({ top: y, behavior: movimientoReducido() ? "auto" : "smooth" });
}

export function bloquearScroll(bloquear) {
  document.documentElement.style.overflow = bloquear ? "hidden" : "";
  if (lenis) bloquear ? lenis.stop() : lenis.start();
}

export { gsap, ScrollTrigger };
