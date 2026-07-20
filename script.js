document.addEventListener("DOMContentLoaded", () => {
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
    const filterButtons = document.querySelectorAll(".filter-buttons .btn");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.querySelector(".close-btn");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    let activeItems = [...galleryItems]; // Keeps track of currently filtered items
    let currentIndex = 0;

    // --- Category Filter Logic ---
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Toggle active button state
            document.querySelector(".filter-buttons .active").classList.remove("active");
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            // Filter items in the grid
            galleryItems.forEach(item => {
                if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });

            // Update visible item array for lightbox navigation
            activeItems = galleryItems.filter(item => !item.classList.contains("hide"));
        });
    });

    // --- Lightbox Functions ---
    function openLightbox(index) {
        currentIndex = index;
        const targetItem = activeItems[currentIndex];
        const imgUrl = targetItem.querySelector("img").getAttribute("src");
        const captionText = targetItem.querySelector(".caption").textContent;

        lightboxImg.setAttribute("src", imgUrl);
        lightboxCaption.textContent = captionText;
        lightbox.style.display = "flex";
    }

    function closeLightbox() {
        lightbox.style.display = "none";
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % activeItems.length;
        openLightbox(currentIndex);
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
        openLightbox(currentIndex);
    }

    // --- Event Listeners ---
    // Open lightbox when item is clicked
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const itemIndex = activeItems.indexOf(item);
            if (itemIndex !== -1) openLightbox(itemIndex);
        });
    });

    closeBtn.addEventListener("click", closeLightbox);
    nextBtn.addEventListener("click", showNext);
    prevBtn.addEventListener("click", showPrev);

    // Close on clicking backdrop layout
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard controls support
    document.addEventListener("keydown", (e) => {
        if (lightbox.style.display === "flex") {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") showNext();
            if (e.key === "ArrowLeft") showPrev();
        }
    });
});
