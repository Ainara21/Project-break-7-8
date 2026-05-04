(function () {
  const mountNode = document.getElementById("links-widget");

  if (!mountNode) {
    return;
  }

  const storageKey = "project-break-links";

  mountNode.innerHTML = `
    <article class="links-card">
      <form class="widget form-grid" data-links-form>
        <div class="field-stack">
          <label for="link-title">Título del link</label>
          <input class="neo-input" id="link-title" name="title" type="text" placeholder="Ejemplo: The Bridge" />
        </div>
        <div class="field-stack">
          <label for="link-url">URL</label>
          <input class="neo-input" id="link-url" name="url" type="url" placeholder="https://ejemplo.com" />
        </div>
        <button class="action-button" type="submit">Añadir link</button>
      </form>
      <div class="links-list" data-links-list></div>
    </article>
  `;

  const linksForm = mountNode.querySelector("[data-links-form]");
  const linksList = mountNode.querySelector("[data-links-list]");

  function readLinks() {
    const savedLinks = localStorage.getItem(storageKey);

    if (!savedLinks) {
      return [];
    }

    try {
      return JSON.parse(savedLinks);
    } catch (error) {
      return [];
    }
  }

  function saveLinks(links) {
    localStorage.setItem(storageKey, JSON.stringify(links));
  }

  function normalizeUrl(url) {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }

    return `https://${url}`;
  }

  function renderLinks() {
    const links = readLinks();

    if (!links.length) {
      linksList.innerHTML =
        '<p class="empty-state">Todavía no has guardado links. Añade uno para tenerlo siempre a mano.</p>';
      return;
    }

    linksList.innerHTML = links
      .map(
        (link) => `
          <article class="link-item">
            <a class="link-anchor" href="${link.url}" target="_blank" rel="noreferrer">
              <span class="link-title">${link.title}</span>
              <span class="link-url">${link.url}</span>
            </a>
            <button class="remove-button" type="button" data-remove-link="${link.id}" aria-label="Eliminar link">
              X
            </button>
          </article>
        `
      )
      .join("");
  }

  linksForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(linksForm);
    const title = String(formData.get("title") || "").trim();
    const url = String(formData.get("url") || "").trim();

    if (!title || !url) {
      return;
    }

    const nextLinks = [
      ...readLinks(),
      {
        id: Date.now().toString(),
        title,
        url: normalizeUrl(url),
      },
    ];

    saveLinks(nextLinks);
    linksForm.reset();
    renderLinks();
  });

  linksList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-link]");

    if (!button) {
      return;
    }

    const currentLinks = readLinks().filter((link) => link.id !== button.dataset.removeLink);
    saveLinks(currentLinks);
    renderLinks();
  });

  renderLinks();
})();
