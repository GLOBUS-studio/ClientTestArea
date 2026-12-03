(() => {
    const body = document.body;
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-nav");

    const closeNav = () => {
        if (!toggle) return;
        toggle.setAttribute("aria-expanded", "false");
        body.classList.remove("nav-open");
    };

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const isOpen = toggle.getAttribute("aria-expanded") === "true";
            toggle.setAttribute("aria-expanded", String(!isOpen));
            body.classList.toggle("nav-open", !isOpen);
        });

        nav.addEventListener("click", (event) => {
            if (event.target.closest("a")) closeNav();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeNav();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) closeNav();
        });
    }

    const items = document.querySelectorAll("[data-reveal]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduced) {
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
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((item) => observer.observe(item));
})();
