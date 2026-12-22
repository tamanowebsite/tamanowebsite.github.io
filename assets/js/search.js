
const repositoryItems = [
  {
    title: "My Life and Journey",
    url: "/biography/",
    category: "Biography",
    description: "Personal history, education, professional experiences, and accomplishments of Ashary Tamano."
  },
  {
    title: "Our Family Heritage",
    url: "/family/",
    category: "Family History",
    description: "Family background, ancestral lineage, family salsila, and generations."
  },
  {
    title: "Family Archives",
    url: "/archives/",
    category: "Archives",
    description: "Historical photographs, family documents, records, and memorabilia."
  },
  {
    title: "Writings and Publications",
    url: "/writings/",
    category: "Publications",
    description: "Articles, essays, historical narratives, research, and reflections."
  },
  {
    title: "Digital Heritage Projects",
    url: "/projects/",
    category: "Digital Projects",
    description: "Websites, digital repositories, preservation initiatives, and creative work."
  },
  {
    title: "Culture and Reflections",
    url: "/reflections/",
    category: "Reflections",
    description: "Faith, family, culture, identity, community, and personal philosophy."
  }
];

const searchForm = document.getElementById("repository-search");

if (searchForm) {
  const searchInput = document.getElementById("search-query");
  const resultsContainer = document.getElementById("search-results");
  const status = document.getElementById("search-status");

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";

  searchInput.value = initialQuery;

  function performSearch(query) {
    const term = query.trim().toLowerCase();

    resultsContainer.innerHTML = "";

    if (!term) {
      status.textContent = "Please enter a search keyword.";
      return;
    }

    const matches = repositoryItems.filter(item =>
      `${item.title} ${item.category} ${item.description}`
        .toLowerCase()
        .includes(term)
    );

    status.textContent = matches.length
      ? `${matches.length} matching section(s) found.`
      : "No matching sections found. Try another keyword.";

    matches.forEach(item => {
      const article = document.createElement("article");
      article.className = "search-result";

      const category = document.createElement("p");
      category.className = "result-category";
      category.textContent = item.category;

      const heading = document.createElement("h2");
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = item.title;
      heading.appendChild(link);

      const description = document.createElement("p");
      description.textContent = item.description;

      article.append(category, heading, description);
      resultsContainer.appendChild(article);
    });
  }

  searchForm.addEventListener("submit", event => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) return;

    history.replaceState(
      null,
      "",
      `/search/?q=${encodeURIComponent(query)}`
    );

    performSearch(query);
  });

  if (initialQuery) {
    performSearch(initialQuery);
  }
}
