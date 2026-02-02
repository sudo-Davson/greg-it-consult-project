    // ============================================================
    // 6. PORTFOLIO — GALERIE DANS LE MODAL + ANIMATION D’OUVERTURE
    // ============================================================
document.addEventListener("DOMContentLoaded", function() {

    // ==== Modal individuel ====
    const modal = document.querySelector("#portfolioModal");
    const modalContent = document.querySelector("#portfolioContent");
    const modalImage = document.querySelector("#projectImage");
    const modalTitle = document.querySelector("#projectTitle");
    const modalDesc = document.querySelector("#projectDescription");
    const closeModal = document.querySelector("#closeModal");
    const nextBtn = document.querySelector("#nextImage");
    const prevBtn = document.querySelector("#prevImage");

    let currentIndex = 0;
    let images = [];

    const viewButtons = document.querySelectorAll(".open-project");

    viewButtons.forEach(button => {
        button.addEventListener("click", function(e) {
            e.preventDefault();
            images = JSON.parse(this.getAttribute("data-images"));
            currentIndex = 0;
            modalTitle.textContent = this.getAttribute("data-title") || "";
            modalDesc.textContent = this.getAttribute("data-description") || "";

            openModal();
            setTimeout(() => updateImage(), 100);
        });
    });

    function openModal() {
        modal.classList.remove("hidden");
        modalContent.classList.add("opacity-0", "scale-90");
        modalContent.offsetWidth;
        modalContent.classList.remove("opacity-0", "scale-90");
        modalContent.classList.add("opacity-100", "scale-100");
    }

    function closeModalFunction() {
        modalContent.classList.add("opacity-0", "scale-90");
        setTimeout(() => {
            modal.classList.add("hidden");
            modalContent.classList.remove("opacity-0", "scale-90", "opacity-100", "scale-100");
        }, 300);
    }

    closeModal.addEventListener("click", closeModalFunction);
    modal.addEventListener("click", (e) => { if(e.target === modal) closeModalFunction(); });

    function updateImage(direction="next") {
        modalImage.classList.add("opacity-0");
        if(direction==="next") modalImage.classList.add("translate-x-10");
        else if(direction==="prev") modalImage.classList.add("-translate-x-10");

        setTimeout(() => {
            modalImage.src = images[currentIndex].trim();
            modalImage.classList.remove("translate-x-10", "-translate-x-10", "opacity-0");
            modalImage.classList.add("opacity-100");
        }, 150);
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % images.length;
        updateImage("next");
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage("prev");
    });

    // ==== Mega Modal All Projects ====
    const allProjectsModal = document.querySelector("#allProjectsModal");
    const allProjectsContent = document.querySelector("#allProjectsContent");
    const allProjectsGallery = document.querySelector("#allProjectsGallery");
    const closeAllProjects = document.querySelector("#closeAllProjects");
    const viewAllBtn = document.querySelector("#viewAllProjectsBtn");


    viewAllBtn.addEventListener("click", (e) => {
        e.preventDefault();
        allProjectsGallery.innerHTML = "";

        // Bloquer le scroll horizontal/vertical du body
        document.body.style.overflowX = "hidden";

        viewButtons.forEach(link => {
            const imgs = JSON.parse(link.getAttribute("data-images"));
            const title = link.getAttribute("data-title");
            const desc = link.getAttribute("data-description");

            imgs.forEach(src => {
                const wrapper = document.createElement("div");
                wrapper.className = "relative group overflow-hidden rounded-lg cursor-pointer";
                wrapper.setAttribute("data-aos", "zoom-in");
                wrapper.setAttribute("data-aos-duration", "600");

                const img = document.createElement("img");
                img.src = src.trim();
                img.alt = title;
                img.className = "w-full h-48 object-cover transform transition-transform duration-300 group-hover:scale-105";

                wrapper.appendChild(img);
                allProjectsGallery.appendChild(wrapper);

                wrapper.addEventListener("click", () => {
                    images = imgs;
                    currentIndex = imgs.indexOf(src.trim());
                    modalTitle.textContent = title;
                    modalDesc.textContent = desc;
                    openModal();
                    updateImage();
                });
            });
        });

        allProjectsModal.classList.remove("hidden");
        allProjectsContent.classList.add("opacity-0", "scale-90");
        allProjectsContent.offsetWidth;
        allProjectsContent.classList.remove("opacity-0", "scale-90");
        allProjectsContent.classList.add("opacity-100", "scale-100");

        AOS.refresh();
    });

    closeAllProjects.addEventListener("click", () => {
        allProjectsContent.classList.add("opacity-0", "scale-90");
        setTimeout(() => {
            allProjectsModal.classList.add("hidden");
            allProjectsContent.classList.remove("opacity-0", "scale-90", "opacity-100", "scale-100");
        }, 300);
    });

    allProjectsModal.addEventListener("click", (e) => {
        if(e.target === allProjectsModal){
            allProjectsContent.classList.add("opacity-0", "scale-90");
            setTimeout(() => {
                allProjectsModal.classList.add("hidden");
                allProjectsContent.classList.remove("opacity-0", "scale-90", "opacity-100", "scale-100");
            }, 300);
        }
    });

    // ==== Smooth scroll & Back to Top ====
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => link.addEventListener("click", e => {
        if(link.getAttribute("href") !== "#"){
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            if(target) target.scrollIntoView({behavior:"smooth"});
        }
    }));

    const backToTop = document.querySelector("#backToTop");
    if(backToTop){
        window.addEventListener("scroll", () => backToTop.classList.toggle("hidden", window.scrollY <= 300));
        backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
    }

    // ==== AOS ====
    AOS.init({
        duration: 800,
        once: false,
        offset: 100
    });

});
