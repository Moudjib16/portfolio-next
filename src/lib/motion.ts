/**
 * Every animation on the page. Framework-free: the Next.js site calls it from a
 * client component, the Astro site from a <script>. It returns a cleanup that
 * reverts all tweens, ScrollTriggers and SplitText instances.
 *
 * Nothing runs when the visitor prefers reduced motion; the page is fully
 * readable without it.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const q = <T extends Element = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T & Element>(sel)) as T[];

export function initMotion(root: HTMLElement): () => void {
  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 900px)",
      finePointer: "(pointer: fine)",
    },
    (ctx) => {
      const { motion, desktop, finePointer } = ctx.conditions as Record<string, boolean>;
      if (!motion) {
        gsap.set(q(root, "[data-hero-hide]"), { visibility: "visible" });
        return;
      }

      const cleanups: (() => void)[] = [];

      header(root);
      hero(root);
      headings(root);
      reveals(root);
      areas(root, desktop);
      work(root, desktop);
      timeline(root);
      cleanups.push(marquee(root));
      cleanups.push(contact(root, finePointer));

      return () => cleanups.forEach((fn) => fn());
    },
  );

  // Fonts can change line breaks after the first layout.
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);

  return () => {
    window.removeEventListener("load", refresh);
    mm.revert();
  };
}

/* ---------- Header: hide on the way down, show on the way up ---------- */

function header(root: HTMLElement) {
  const bar = root.querySelector<HTMLElement>(".site-header");
  const progress = root.querySelector<HTMLElement>(".progress");
  if (progress) {
    gsap.to(progress, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  }
  if (!bar) return;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate(self) {
      const y = self.scroll();
      bar.classList.toggle("is-scrolled", y > 40);
      bar.classList.toggle("is-hidden", y > 400 && self.direction === 1);
    },
  });
}

/* ---------- Hero: the bridge builds itself, the name assembles ---------- */

function hero(root: HTMLElement) {
  const section = root.querySelector<HTMLElement>("[data-hero]");
  if (!section) return;
  const svg = section.querySelector<SVGElement>("[data-bridge-root]");
  const b = (part: string) => (svg ? q<SVGElement>(svg, `[data-bridge="${part}"]`) : []);

  const name = section.querySelector<HTMLElement>("[data-hero-name]");
  const split = name
    ? SplitText.create(q(name, ".hero-line"), { type: "chars", mask: "chars", charsClass: "split-char" })
    : null;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.set(q(section, "[data-hero-hide]"), { visibility: "visible" });

  if (split) {
    // Starts far enough down to clear the mask's extra descender room.
    tl.from(split.chars, { yPercent: 130, duration: 1.1, stagger: 0.028, ease: "power4.out" }, 0.1);
    tl.fromTo(name, { letterSpacing: "0.12em" }, { letterSpacing: "-0.03em", duration: 1.8, ease: "power3.out" }, 0.1);
  }

  tl.from(b("cliff"), { drawSVG: 0, duration: 1.4, ease: "power2.inOut" }, 0.2)
    .from(b("river"), { drawSVG: "50% 50%", duration: 1.6, ease: "power2.inOut" }, 0.5)
    .from(b("tower"), { drawSVG: 0, duration: 0.9, stagger: 0.06 }, 0.5)
    .from(b("deck"), { drawSVG: "50% 50%", duration: 1.2, ease: "power2.inOut" }, 0.8)
    .from(b("cable"), { drawSVG: 0, duration: 1.4, stagger: 0.12, ease: "power2.inOut" }, 1.0)
    .from(b("hanger"), { drawSVG: 0, duration: 0.45, stagger: { each: 0.012, from: "center" } }, 1.5)
    .from(b("lamp"), { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: { each: 0.07, from: "edges" }, ease: "back.out(3)" }, 2.1)
    .from(q(section, "[data-hero-fade]"), { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 1.2);

  // The lamps breathe once the bridge is built.
  tl.add(() => {
    gsap.to(q<SVGElement>(section, ".lamp-glow"), {
      opacity: 0.35,
      duration: 1.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      stagger: { each: 0.2, from: "random" },
    });
  });

  rotator(section, tl);

  // Leaving the hero: the bridge sinks and the name drifts up.
  // fromTo with explicit start values: the hero is still hidden by CSS when this is created.
  const out = { trigger: section, start: "top top", end: "bottom top", scrub: true };
  gsap.fromTo(svg, { yPercent: 0 }, { yPercent: 14, ease: "none", immediateRender: false, scrollTrigger: out });
  // The text under the bridge sinks with it, so the river never crosses it.
  const foot = section.querySelector<HTMLElement>(".hero-foot");
  if (svg && foot) {
    gsap.fromTo(
      foot,
      { y: 0 },
      {
        y: () => svg.getBoundingClientRect().height * 0.14,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { ...out, invalidateOnRefresh: true },
      },
    );
  }
  if (name) {
    gsap.fromTo(
      name,
      { yPercent: 0, opacity: 1 },
      { yPercent: -18, opacity: 0.15, ease: "none", immediateRender: false, scrollTrigger: { ...out } },
    );
  }
}

function rotator(section: HTMLElement, intro: gsap.core.Timeline) {
  const box = section.querySelector<HTMLElement>("[data-rotator]");
  if (!box) return;
  const words = q(box, "span");
  if (words.length < 2) return;
  gsap.set(words.slice(1), { yPercent: 110, autoAlpha: 0 });

  const loop = gsap.timeline({ repeat: -1, paused: true });
  words.forEach((word, i) => {
    const next = words[(i + 1) % words.length];
    loop
      .to(word, { yPercent: -110, autoAlpha: 0, duration: 0.55, ease: "power3.in" }, "+=2.2")
      .fromTo(
        next,
        { yPercent: 110, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out", immediateRender: false },
        "<0.3",
      );
  });
  intro.add(() => {
    loop.play();
  }, ">");
}

/* ---------- Section titles rise line by line ---------- */

function headings(root: HTMLElement) {
  q(root, "[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 125,
          duration: 1.1,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  });
}

/* ---------- Blocks fade up as they arrive ---------- */

function reveals(root: HTMLElement) {
  const els = q(root, "[data-reveal]");
  if (!els.length) return;
  gsap.set(els, { autoAlpha: 0, y: 44 });
  ScrollTrigger.batch(els, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out", overwrite: true }),
  });
}

/* ---------- Areas: panels pin and stack; each draws its own span ---------- */

function areas(root: HTMLElement, desktop: boolean) {
  const panels = q(root, "[data-area-panel]");
  panels.forEach((panel, i) => {
    const arc = q<SVGPathElement>(panel, ".area-arc path");
    gsap.from(arc, {
      drawSVG: 0,
      ease: "none",
      stagger: 0.01,
      scrollTrigger: { trigger: panel, start: "top 85%", end: "center center", scrub: 1 },
    });
    const title = panel.querySelector(".area-title");
    if (title) {
      gsap.from(title, {
        xPercent: i % 2 ? 8 : -8,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: panel, start: "top 70%", once: true },
      });
    }

    const next = panels[i + 1];
    if (!desktop || !next) return;
    ScrollTrigger.create({ trigger: panel, start: "top top", pin: true, pinSpacing: false, endTrigger: next, end: "top top" });
    gsap.to(panel.querySelector(".area-inner"), {
      scale: 0.9,
      autoAlpha: 0.25,
      ease: "none",
      scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
    });
  });
}

/* ---------- Work: horizontal gallery on desktop, counters everywhere ---------- */

function count(el: HTMLElement) {
  const to = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals ?? 0);
  const obj = { v: 0 };
  // The final value stays in the markup until the count actually starts.
  return () =>
    gsap.to(obj, {
      v: to,
      duration: 1.8,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = obj.v.toFixed(decimals);
      },
    });
}

function work(root: HTMLElement, desktop: boolean) {
  const section = root.querySelector<HTMLElement>("[data-work]");
  const track = section?.querySelector<HTMLElement>("[data-work-track]");
  if (!section || !track) return;
  const pin = section.querySelector<HTMLElement>("[data-work-pin]")!;
  const cards = q(track, "[data-card]");

  if (!desktop) {
    cards.forEach((card) => {
      gsap.from(card, {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 90%", once: true },
      });
      q(card, "[data-count]").forEach((el) => {
        const run = count(el);
        ScrollTrigger.create({ trigger: card, start: "top 80%", once: true, onEnter: () => run() });
      });
    });
    return;
  }

  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: pin,
      pin: true,
      scrub: 1,
      start: "top top",
      end: () => `+=${distance()}`,
      invalidateOnRefresh: true,
    },
  });

  const rail = section.querySelector<HTMLElement>(".work-rail span");
  if (rail) {
    gsap.to(rail, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: 1, invalidateOnRefresh: true },
    });
  }

  cards.forEach((card) => {
    gsap.from(card, {
      yPercent: 12,
      rotate: 2,
      autoAlpha: 0.2,
      ease: "power2.out",
      scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 100%", end: "left 65%", scrub: true },
    });
    const img = card.querySelector("img");
    if (img) {
      gsap.fromTo(
        img,
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        },
      );
    }
    // Cards already on screen when the gallery arrives count as the section enters;
    // the rest count as they slide in.
    const visibleAtStart = card.getBoundingClientRect().left < window.innerWidth * 0.9;
    q(card, "[data-count]").forEach((el) => {
      const run = count(el);
      ScrollTrigger.create(
        visibleAtStart
          ? { trigger: pin, start: "top 65%", once: true, onEnter: () => run() }
          : { trigger: card, containerAnimation: slide, start: "left 85%", once: true, onEnter: () => run() },
      );
    });
  });
}

/* ---------- Experience: the line draws as you read ---------- */

function timeline(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>("[data-timeline]");
  if (!box) return;
  const line = box.querySelector(".timeline-line span");
  if (line) {
    gsap.from(line, {
      scaleY: 0,
      ease: "none",
      scrollTrigger: { trigger: box, start: "top 70%", end: "bottom 70%", scrub: true },
    });
  }
  q(box, ".role-dot").forEach((dot) => {
    gsap.from(dot, {
      scale: 0,
      duration: 0.5,
      ease: "back.out(3)",
      scrollTrigger: { trigger: dot, start: "top 70%", toggleActions: "play none none reverse" },
    });
  });
}

/* ---------- Skills: endless rows that speed up with the scroll ---------- */

function marquee(root: HTMLElement) {
  const rows = q(root, "[data-marquee]");
  const tweens = rows.map((row, i) => {
    const track = row.querySelector(".marquee-track");
    return i % 2
      ? gsap.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: 46, ease: "none", repeat: -1 })
      : gsap.to(track, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
  });
  if (!tweens.length) return () => {};

  let settle: gsap.core.Tween | undefined;
  ScrollTrigger.create({
    trigger: rows[0].parentElement,
    start: "top bottom",
    end: "bottom top",
    onUpdate(self) {
      const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 260);
      tweens.forEach((t) => t.timeScale(boost));
      settle?.kill();
      settle = gsap.to(tweens, { timeScale: 1, duration: 1.2, ease: "power2.out", delay: 0.05 });
    },
  });
  return () => settle?.kill();
}

/* ---------- Contact: the email ripples, buttons lean toward the pointer ---------- */

function contact(root: HTMLElement, finePointer: boolean) {
  const offs: (() => void)[] = [];

  const email = root.querySelector<HTMLElement>("[data-wave]");
  if (email) {
    const split = SplitText.create(email, { type: "chars", charsClass: "char" });
    const wave = () =>
      gsap.fromTo(
        split.chars,
        { yPercent: 0 },
        { yPercent: -22, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.018, overwrite: true },
      );
    email.addEventListener("mouseenter", wave);
    email.addEventListener("focus", wave);
    offs.push(() => {
      email.removeEventListener("mouseenter", wave);
      email.removeEventListener("focus", wave);
    });
    gsap.from(split.chars, {
      yPercent: 100,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.015,
      ease: "power3.out",
      scrollTrigger: { trigger: email, start: "top 90%", once: true },
    });
  }

  const mini = root.querySelector<SVGElement>("[data-bridge-root='footer']");
  if (mini) {
    const strokes = q<SVGElement>(mini, "[data-bridge]:not([data-bridge='lamp'])");
    const tl = gsap.timeline({ scrollTrigger: { trigger: mini, start: "top 95%", end: "bottom 80%", scrub: 1 } });
    tl.from(strokes, { drawSVG: 0, ease: "none", stagger: 0.004 }).from(
      q(mini, "[data-bridge='lamp']"),
      { autoAlpha: 0, stagger: 0.05 },
      ">-0.2",
    );
  }

  if (finePointer) {
    q(root, "[data-magnetic]").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * 0.3);
        y((e.clientY - (r.top + r.height / 2)) * 0.4);
      };
      const leave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      offs.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
  }

  return () => offs.forEach((fn) => fn());
}
