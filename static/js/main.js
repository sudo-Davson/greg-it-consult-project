document.addEventListener("DOMContentLoaded", function() {

    // ============================
    // 1. Mobile Menu Toggle (overlay)
    // ============================
    const menuToggle = document.querySelector(".mobile-menu-button");
    const menu = document.querySelector(".mobile-menu");
    const menuIcon = menuToggle.querySelector("i");

    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("hidden");
        if (menu.classList.contains("hidden")) {
            menuIcon.classList.remove("fa-times");
            menuIcon.classList.add("fa-bars");
            document.body.style.overflow = "";
        } else {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-times");
            document.body.style.overflow = "hidden"; // empêche scroll de la page principale
        }
    });

    // Fermer le menu au clic sur un lien et scroll smooth
    document.querySelectorAll(".mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.add("hidden");
            menuIcon.classList.remove("fa-times");
            menuIcon.classList.add("fa-bars");
            document.body.style.overflow = "";
        });
    });


    // ============================
    // 2. Smooth scroll for anchor links
    // ============================
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener("click", function(e) {
            const href = this.getAttribute("href");
            if (href && href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                }

                // === Fermer le menu si mobile ===
                if (menu && !menu.classList.contains("hidden")) {
                    menu.classList.add("hidden");
                    document.body.style.overflow = "";
                    if (menuIcon) {
                        menuIcon.classList.remove("fa-times");
                        menuIcon.classList.add("fa-bars");
                    }
                }
            }
        });
    });

    // ============================
    // 3. AOS initialization
    // ============================
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100
        });

        // Refresh AOS after smooth scroll
        links.forEach(link => {
            link.addEventListener("click", () => {
                setTimeout(() => { AOS.refresh(); }, 600);
            });
        });

        // Refresh AOS on scroll
        let aosRefreshTimeout;
        window.addEventListener("scroll", () => {
            clearTimeout(aosRefreshTimeout);
            aosRefreshTimeout = setTimeout(() => { AOS.refresh(); }, 150);
        });
    }

    // ============================
    // 4. Back To Top button
    // ============================
    const backToTop = document.querySelector("#backToTop");
    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) backToTop.classList.remove("hidden");
            else backToTop.classList.add("hidden");
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ============================
    // 5. Navbar hide/show on scroll
    // ============================
    const navbar = document.querySelector("#navbar");
    let lastScrollY = window.scrollY;
    if (navbar) {
        window.addEventListener("scroll", () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                navbar.style.transform = "translateY(-100%)";
            } else if (currentScrollY < lastScrollY) {
                navbar.style.transform = "translateY(0)";
            }
            lastScrollY = currentScrollY;
        });
    }

});
