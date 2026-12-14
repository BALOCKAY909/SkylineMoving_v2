document.addEventListener("DOMContentLoaded", function () {

    const topBar = document.querySelector(".locations-top-bar");
    function updateNavOffset() {
        const barHeight = topBar ? topBar.offsetHeight : 0;
        const offset = Math.max(0, barHeight - window.scrollY);
        document.documentElement.style.setProperty("--nav-top", offset + "px");
    }
    updateNavOffset();
    window.addEventListener("scroll", updateNavOffset, { passive: true });
    window.addEventListener("resize", updateNavOffset);

    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const servicesToggle = document.getElementById("mobileServicesToggle");
    const servicesSubmenu = document.getElementById("mobileServicesMenu");

    function collapseServicesSubmenu() {
        if (!servicesToggle || !servicesSubmenu) return;
        servicesToggle.classList.remove("open");
        servicesSubmenu.classList.remove("open");
        servicesToggle.setAttribute("aria-expanded", "false");
    }

    if (servicesToggle && servicesSubmenu) {
        servicesToggle.addEventListener("click", function () {
            const isOpen = servicesSubmenu.classList.toggle("open");
            servicesToggle.classList.toggle("open", isOpen);
            servicesToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    }

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", function () {
            mobileMenu.classList.toggle("open");
            hamburger.classList.toggle("open");
            if (!mobileMenu.classList.contains("open")) {
                collapseServicesSubmenu();
            }
        });
        document.addEventListener("click", function (e) {
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove("open");
                hamburger.classList.remove("open");
                collapseServicesSubmenu();
            }
        });
        mobileMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mobileMenu.classList.remove("open");
                hamburger.classList.remove("open");
                collapseServicesSubmenu();
            });
        });
        window.addEventListener("resize", function () {
            if (window.innerWidth > 1200) {
                mobileMenu.classList.remove("open");
                hamburger.classList.remove("open");
                collapseServicesSubmenu();
            }
        });
    }

    const successMsg = document.querySelector(".success-message");
    if (successMsg) {
        setTimeout(function () {
            successMsg.style.transition = "opacity 0.8s ease";
            successMsg.style.opacity = "0";
            setTimeout(function () {
                successMsg.remove();
            }, 800);
        }, 5000);
    }

    const currentPath = window.location.pathname;

    document.querySelectorAll(".navigation-bar a").forEach(function (link) {
        const button = link.querySelector("button");
        if (!button) return;

        if (link.getAttribute("href") === currentPath) {
            link.addEventListener("click", function (e) {
                e.preventDefault(); // stops page refresh
            });

        }
        button.classList.remove("active");
        button.classList.add("inactive");
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

                entry.target.addEventListener("transitionend", function onDone() {
                    entry.target.classList.add("done");
                    entry.target.removeEventListener("transitionend", onDone);
                });
            }
        });
    }, { threshold: 0 });

    document.querySelectorAll(".fade-in, .fade-in-right").forEach(function (el) {
        observer.observe(el);
    });
});
