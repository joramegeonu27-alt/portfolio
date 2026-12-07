(() => {
  const ready = () => {
    const body = document.body;
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");
    const navLinks = [...document.querySelectorAll(".nav-link")];
    const sections = [...document.querySelectorAll("main section[id]")];
    const progress = document.querySelector(".scroll-progress span");
    const pointerGlow = document.querySelector(".pointer-glow");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.body.classList.add("is-visible-fallback");
    const revealItems = document.querySelectorAll(".reveal-up, .reveal-profile");

    if (window.gsap && window.ScrollTrigger && !reducedMotion) {
      document.body.classList.remove("is-visible-fallback");
      gsap.registerPlugin(ScrollTrigger);

      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTimeline
        .fromTo(".hero-eyebrow", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55 })
        .fromTo(".hero-pretitle", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.22")
        .fromTo(".hero-title-line", { autoAlpha: 0, y: 48, rotateX: -10 }, { autoAlpha: 1, y: 0, rotateX: 0, stagger: 0.12, duration: 0.8 }, "-=0.15")
        .fromTo(".hero-description, .hero-actions, .hero-foot", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.55 }, "-=0.35")
        .fromTo(".hero-profile", { autoAlpha: 0, x: 38, y: 10 }, { autoAlpha: 1, x: 0, y: 0, duration: 0.9 }, "-=0.72");

      gsap.utils.toArray(".reveal-up").forEach((element) => {
        if (element.closest(".hero")) return;
        gsap.fromTo(element,
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0, duration: 0.78, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          }
        );
      });

      gsap.to(".portrait-card", { y: -7, rotate: 0.3, duration: 4.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".portrait-orbit.orbit-a", { rotate: 4, duration: 14, ease: "none", repeat: -1, yoyo: true });
      gsap.to(".portrait-orbit.orbit-b", { rotate: -9, duration: 18, ease: "none", repeat: -1, yoyo: true });
    } else {
      revealItems.forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "none";
      });
    }

    // Mobile menu: closes after navigation and supports Escape.
    const closeMenu = () => {
      nav?.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Open navigation");
    };

    menuButton?.addEventListener("click", () => {
      const open = nav?.classList.toggle("is-open") ?? false;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    // Highlight the current section in the floating glass navigation.
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      }, { rootMargin: "-34% 0px -55% 0px", threshold: 0 });
      sections.forEach((section) => observer.observe(section));
    }

    let scrollTicking = false;
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      if (progress) progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
      scrollTicking = false;
    };
    window.addEventListener("scroll", () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScroll);
        scrollTicking = true;
      }
    }, { passive: true });
    updateScroll();

    // Subtle pointer light and magnetic response are desktop-only.
    if (pointerGlow && window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
      window.addEventListener("pointermove", (event) => {
        pointerGlow.style.left = `${event.clientX}px`;
        pointerGlow.style.top = `${event.clientY}px`;
      }, { passive: true });
    }

    if (window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
      document.querySelectorAll(".magnetic").forEach((button) => {
        button.addEventListener("pointermove", (event) => {
          const rect = button.getBoundingClientRect();
          const dx = (event.clientX - rect.left - rect.width / 2) * 0.08;
          const dy = (event.clientY - rect.top - rect.height / 2) * 0.08;
          button.style.transform = `translate(${dx}px, ${dy - 2}px)`;
        });
        button.addEventListener("pointerleave", () => { button.style.transform = ""; });
      });

      document.querySelectorAll(".principle-card, .skill-group").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(700px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateY(-3px)`;
        });
        card.addEventListener("pointerleave", () => { card.style.transform = ""; });
      });
    }

    const year = document.getElementById("current-year");
    if (year) year.textContent = new Date().getFullYear();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready, { once: true });
  else ready();
})();
