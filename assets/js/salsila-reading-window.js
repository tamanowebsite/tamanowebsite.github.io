document.addEventListener("DOMContentLoaded", () => {
  const articleLinks = Array.from(
    document.querySelectorAll(
      ".loks-featured-card .salsila-feature-link, .salsila-featured-card .salsila-feature-link",
    ),
  );

  const dialog = document.getElementById("salsila-reading-window");
  const closeTop = document.getElementById("reading-window-x");
  const closeBottom = document.getElementById("reading-window-close-bottom");
  const previousButton = document.getElementById("reading-window-previous");
  const nextButton = document.getElementById("reading-window-next");
  const content = document.getElementById("reading-window-content");
  const title = document.getElementById("reading-window-title");
  const subtitle = document.getElementById("reading-window-subtitle");

  if (
    !articleLinks.length ||
    !dialog ||
    !closeTop ||
    !closeBottom ||
    !previousButton ||
    !nextButton ||
    !content ||
    !title ||
    !subtitle
  ) {
    return;
  }

  let currentIndex = 0;

  async function loadArticle(index) {
    if (index < 0 || index >= articleLinks.length) return;

    currentIndex = index;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.classList.add("reading-window-open");

    content.innerHTML = "<p>Loading article...</p>";

    previousButton.disabled = index === 0;
    nextButton.disabled = index === articleLinks.length - 1;

    try {
      const response = await fetch(articleLinks[index].href);

      if (!response.ok) {
        throw new Error("Unable to load the article.");
      }

      const html = await response.text();
      const parser = new DOMParser();
      const articleDocument = parser.parseFromString(html, "text/html");

      const articleHeading =
        articleDocument.querySelector(".legacy-section h2");

      const articleDescription = articleDocument.querySelector(
        ".legacy-section p:last-child",
      );

      const articleContent = articleDocument.querySelector(".chapter-content");

      if (!articleContent) {
        throw new Error("Article content was not found.");
      }

      const card = articleLinks[index].closest(".salsila-featured-card");
      const cardHeading = card?.querySelector("h2");
      const cardDescription = card?.querySelector(
        ".salsila-feature-content > p:not(.section-label)",
      );

      title.textContent =
        articleHeading?.textContent ||
        cardHeading?.textContent ||
        "SALSILA Article";

      subtitle.textContent =
        articleDescription?.textContent || cardDescription?.textContent || "";

      content.replaceChildren(articleContent.cloneNode(true));
      content.scrollTop = 0;
    } catch (error) {
      content.innerHTML = `
        <p class="reading-window-error">
          The article could not be loaded. Please try again.
        </p>
      `;

      console.error(error);
    }
  }

  function closeArticle() {
    if (dialog.open) {
      dialog.close();
    }
  }

  articleLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      loadArticle(index);
    });
  });

  previousButton.addEventListener("click", () => {
    loadArticle(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    loadArticle(currentIndex + 1);
  });

  closeTop.addEventListener("click", closeArticle);
  closeBottom.addEventListener("click", closeArticle);

  dialog.addEventListener("close", () => {
    document.body.classList.remove("reading-window-open");
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeArticle();
    }
  });
});
