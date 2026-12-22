document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("photo-lightbox");

  if (!lightbox) return;

  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const galleryImages = document.querySelectorAll(".gallery-lightbox-trigger");

  function openLightbox(image) {
    lightboxImage.src = image.dataset.full;
    lightboxImage.alt = image.alt;

    const caption = image.closest("figure")?.querySelector("figcaption");
    lightboxCaption.textContent = caption?.textContent || image.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  galleryImages.forEach((image) => {
    image.addEventListener("click", () => openLightbox(image));

    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(image);
      }
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });
});
