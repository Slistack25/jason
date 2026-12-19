/* Curtin Litigation: site animations (GSAP 3 + ScrollTrigger) */
document.getElementById("year").textContent = new Date().getFullYear();

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  // Split the statement into words so it can reveal word by word.
  const statement = document.querySelector(".statement-text");
  if (statement) {
    statement.innerHTML = statement.textContent
      .split(" ")
      .map((w) => `<span class="w">${w}</span>`)
      .join(" ");
  }

  const mm = gsap.matchMedia();

  mm.add(
    { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
    (ctx) => {
      if (ctx.conditions.reduce) {
        document.documentElement.classList.add("reduce");
        return;
      }

      // Hero intro: copy reveals, then the poster assembles itself
      const intro = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
      intro
        .from(".hero-eyebrow", { y: 16, autoAlpha: 0, duration: 0.7 })
        .from(".hero-title .line > span", { yPercent: 110, duration: 1.1, stagger: 0.14, ease: "power4.out" }, "<0.1")
        .from(".hero .lede", { y: 24, autoAlpha: 0 }, "-=0.6")
        .from(".hero-actions > *", { y: 20, autoAlpha: 0, stagger: 0.1 }, "-=0.7")
        .addLabel("poster", 0.2)
        .from(".poster", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "power4.inOut" }, "poster")
        .from(".p-sun", { y: 140, duration: 1.6, ease: "power2.out" }, "poster+=0.5")
        .from(".p-bldg", { yPercent: 100, duration: 1.1, stagger: { each: 0.09, from: "random" }, ease: "power3.out" }, "poster+=0.7")
        .from(".p-river", { y: 200, duration: 1 }, "poster+=0.8")
        .from(".p-boat", { x: -220, autoAlpha: 0, duration: 1.6, stagger: 0.25 }, "poster+=1.3")
        .from(".p-star", { scale: 0, rotation: -180, transformOrigin: "50% 50%", duration: 1, ease: "back.out(2)", stagger: 0.2 }, "poster+=1.6")
        .from(".p-birds path", { y: 20, autoAlpha: 0, stagger: 0.15, duration: 0.8 }, "poster+=1.8")
        .from([".p-glass", ".p-glass-gems rect", ".p-caption"], { autoAlpha: 0, duration: 0.6, stagger: 0.06 }, "poster+=1.4")
        .from(".stat", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.8 }, "poster+=1");

      // Ambient life in the poster
      gsap.to(".p-waves path", { x: 40, duration: 4, ease: "none", repeat: -1 });
      gsap.to(".p-boat", { y: "-=4", rotation: 2, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.8 });
      gsap.to(".p-star", { rotation: "+=360", transformOrigin: "50% 50%", duration: 40, ease: "none", repeat: -1 });
      gsap.to(".p-birds", { x: 30, y: -8, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 });

      // Poster parallax on scroll
      gsap.to(".p-sun", {
        y: 60, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      // Ticker loop
      const ticker = gsap.to(".ticker-track", { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
      const tk = document.querySelector(".ticker");
      tk.addEventListener("mouseenter", () => gsap.to(ticker, { timeScale: 0.15, duration: 0.6 }));
      tk.addEventListener("mouseleave", () => gsap.to(ticker, { timeScale: 1, duration: 0.6 }));

      // Section headings and generic reveals
      gsap.utils.toArray(".section-head, .split > div:first-child, .facts, .contact-list").forEach((el) => {
        gsap.from(el, {
          y: 40, autoAlpha: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // Practice cards
      gsap.from(".card", {
        y: 50, autoAlpha: 0, duration: 0.9, ease: "power3.out",
        stagger: { each: 0.08, grid: "auto", from: "start" },
        scrollTrigger: { trigger: ".cards", start: "top 80%" },
      });

      // Principles
      gsap.from(".principles li", {
        x: 40, autoAlpha: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".principles", start: "top 80%" },
      });

      // Process: the line draws once, then each step settles in
      gsap.timeline({ scrollTrigger: { trigger: ".steps", start: "top 80%" }, defaults: { ease: "power3.out" } })
        .fromTo(".steps-line span", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power2.inOut" })
        .from(".step-dot", { scale: 0, stagger: 0.25, duration: 0.5, ease: "back.out(2)" }, 0.1)
        .from(".step > :not(.step-dot)", { y: 24, autoAlpha: 0, stagger: 0.06, duration: 0.7 }, 0.2);

      // Statement: words settle in once
      gsap.from(".statement-text .w", {
        y: 14, autoAlpha: 0.15, stagger: 0.025, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: ".statement", start: "top 70%" },
      });

      // Portrait
      gsap.from(".portrait", {
        clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "power4.inOut",
        scrollTrigger: { trigger: ".about", start: "top 75%" },
      });

      // Contact form fields
      gsap.from(".form > *", {
        y: 24, autoAlpha: 0, stagger: 0.07, duration: 0.7, ease: "power2.out",
        scrollTrigger: { trigger: ".form", start: "top 85%" },
      });
    }
  );

}
