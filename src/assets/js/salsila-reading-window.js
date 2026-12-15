document.addEventListener("DOMContentLoaded", () => {
  const openButton = document.getElementById("legacy-article-open");
  const dialog = document.getElementById("salsila-reading-window");
  const closeTop = document.getElementById("reading-window-x");
  const closeBottom = document.getElementById("reading-window-close-bottom");
  const content = document.getElementById("reading-window-content");
  const title = document.getElementById("reading-window-title");
  const subtitle = document.getElementById("reading-window-subtitle");

  if (!openButton || !dialog || !content) return;

  const articleUrl = "/salsila/legacy-of-three-homelands/";

  async function openArticle(event) {
    event.preventDefault();

    dialog.showModal();
    document.body.classList.add("reading-window-open");

    content.innerHTML = "<p>Loading article...</p>";

    try {
      const response = await fetch(articleUrl);

      if (!response.ok) {
        throw new Error("Unable to load the article.");
      }

      const html = await response.text();
      const parser = new DOMParser();
      const articleDocument = parser.parseFromString(html, "text/html");

      const articleHeading = articleDocument.querySelector(
        ".legacy-section h2"
      );

      const articleDescription = articleDocument.querySelector(
        ".legacy-section p:last-child"
      );

      const articleContent = articleDocument.querySelector(
        ".chapter-content"
      );

      if (!articleContent) {
        throw new Error("Article content was not found.");
      }

      title.textContent = articleHeading
        ? articleHeading.textContent
        : "Legacy of Three Homelands";

      subtitle.textContent = articleDescription
        ? articleDescription.textContent
        : "";

      content.innerHTML = "";
      content.appendChild(articleContent.cloneNode(true));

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

  openButton.addEventListener("click", openArticle);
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
