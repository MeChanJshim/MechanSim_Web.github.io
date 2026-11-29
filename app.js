/**
 * CV RENDERER
 * -----------
 * Usually you do not need to edit this file.
 * Add and update content in cv-data.js instead.
 */
(() => {
  const data = window.cvData;

  // Escape text before inserting it into generated HTML.
  const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);

  // Use **text** in cv-data.js when a part of a label should be bold.
  const renderBoldText = (value = "") =>
    escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  const renderLinks = (links = []) => {
    links = links.filter((link) => link.tab || link.url);
    if (!links.length) return "";

    return `<div class="item-links">${links.map((link) => {
      if (link.tab) {
        return `<button type="button" data-go="${escapeHtml(link.tab)}">${escapeHtml(link.label)} →</button>`;
      }

      return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`;
    }).join("")}</div>`;
  };

  const renderTags = (tags = []) =>
    tags.length
      ? `<div class="tags">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>`
      : "";

  const sectionHeading = (section) => `
    <p class="kicker">${escapeHtml(section.kicker)}</p>
    <h2>${escapeHtml(section.title)}</h2>
    ${section.intro ? `<p class="section-intro">${escapeHtml(section.intro)}</p>` : ""}
    ${renderLinks(section.introLinks)}
  `;

  const renderOrganizationLogo = (item) => {
    if (!item.logo) return "";

    const image = `<img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.logoAlt || "Organization logo")}">`;
    return item.logoUrl
      ? `<a class="organization-logo" href="${escapeHtml(item.logoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${escapeHtml(item.logoAlt || item.organization || "organization")} website">${image}</a>`
      : `<div class="organization-logo">${image}</div>`;
  };

  const renderStandardItem = (item) => `
    <article class="${item.logo ? "institution-item" : ""}">
      ${renderOrganizationLogo(item)}
      <div class="item-content">
        ${item.period ? `<b class="period">${escapeHtml(item.period)}</b>` : ""}
        <h3>${escapeHtml(item.title)}</h3>
        ${item.organization ? `<p class="organization">${escapeHtml(item.organization)}</p>` : ""}
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        ${renderTags(item.tags)}
        ${renderLinks(item.links)}
      </div>
    </article>
  `;

  const renderResearchItem = (item) => `
    <article class="research-card">
      <a class="research-card-link" href="research.html?id=${encodeURIComponent(item.slug)}" aria-label="View research details for ${escapeHtml(item.title)}">
        <span class="research-card-action">View research →</span>
        <h3>${escapeHtml(item.title)}</h3>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        ${renderTags(item.tags)}
      </a>
    </article>
  `;

  const renderPublication = (item) => `
    <article class="publication">
      ${item.image
        ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || `Preview for ${item.title}`)}">`
        : `<div class="publication-image-placeholder" role="img" aria-label="No preview image">${item.category === "Conference Presentations" ? "Conference" : "No Image"}</div>`}
      <div>
        <div class="publication-meta">
          ${item.period ? `<b class="period">${escapeHtml(item.period)}</b>` : ""}
          ${item.category ? `<span class="category-badge">${escapeHtml(item.category)}</span>` : ""}
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        ${item.authors ? `<p>${renderBoldText(item.authors)}</p>` : ""}
        ${renderLinks(item.links)}
      </div>
    </article>
  `;

  const renderPublicationsSection = (section) => {
    const groups = section.items.reduce((result, item) => {
      const category = item.category || "Publications";
      result[category] = result[category] || [];
      result[category].push(item);
      return result;
    }, {});

    const preferredOrder = ["Journal Articles", "Conference Presentations"];
    const orderedCategories = [
      ...preferredOrder.filter((category) => groups[category]),
      ...Object.keys(groups).filter((category) => !preferredOrder.includes(category))
    ];

    return sectionHeading(section) + orderedCategories.map((category) => `
      <h2 class="publication-group">${escapeHtml(category)}</h2>
      ${groups[category].map(renderPublication).join("")}
    `).join("");
  };

  const renderHighlights = () => {
    const section = data.highlights;
    const video = section.featuredVideo;

    const youtubeMatch = (video.url || "").match(
      /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
    );
    const youtubeId = youtubeMatch ? youtubeMatch[1] : "";

    const videoContent = youtubeId
      ? `<div class="youtube-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${escapeHtml(youtubeId)}"
            title="${escapeHtml(video.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>`
      : video.url
        ? `<a class="play-button" href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer">▶ <span>${escapeHtml(video.buttonLabel)}</span></a>`
        : `<div class="play-placeholder"><i>▶</i><em>Video coming soon</em></div>`;

    document.querySelector("#highlights .content-list").innerHTML = `
      ${sectionHeading(section)}
      <div class="feature">
        <article class="video">
          <span>${escapeHtml(video.label)}</span>
          ${videoContent}
          <div><h2>${escapeHtml(video.title)}</h2><p>${escapeHtml(video.description)}</p></div>
        </article>
        <div class="focus-cards">
          ${section.focusCards.map(renderStandardItem).join("")}
        </div>
      </div>
      <h2 class="subheading">Latest news</h2>
      <ul class="news">
        ${section.news.map((item) => `<li><b>${escapeHtml(item.date)}</b>${item.tab
          ? `<button type="button" class="news-link" data-go="${escapeHtml(item.tab)}">${escapeHtml(item.title)}</button>`
          : `<span>${escapeHtml(item.title)}</span>`}</li>`).join("")}
      </ul>
    `;
  };

  const renderSection = (name) => {
    const section = data[name];
    const container = document.querySelector(`#${name} .content-list`);
    if (!section || !container) return;

    if (name === "publications") {
      container.innerHTML = renderPublicationsSection(section);
      return;
    }

    const renderer = name === "publications"
      ? renderPublication
      : name === "research"
        ? renderResearchItem
        : renderStandardItem;
    container.innerHTML = sectionHeading(section) + section.items.map(renderer).join("");
  };

  const renderAnnouncement = () => {
    const announcement = data.announcement;
    document.querySelector("#announcement").innerHTML = `
      <b>${escapeHtml(announcement.label)}</b>
      <span>${escapeHtml(announcement.text)}</span>
      <button type="button" data-go="${escapeHtml(announcement.tab)}">View →</button>
    `;
  };

  const openTab = (name, updateHash = true) => {
    const panel = document.getElementById(name);
    if (!panel) return;

    document.querySelectorAll("[data-tab]").forEach((button) => {
      const active = button.dataset.tab === name;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active);
    });

    document.querySelectorAll(".panels > section").forEach((section) => {
      section.hidden = section.id !== name;
    });

    if (updateHash) history.replaceState(null, "", `#${name}`);
    document.querySelector(".tabs").scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Render all content once when the page loads.
  renderAnnouncement();
  renderHighlights();
  ["education", "experience", "research", "publications", "standards", "conferences", "skills", "awards"].forEach(renderSection);

  // One delegated handler supports both tabs and links that open another tab.
  document.addEventListener("click", (event) => {
    const tabButton = event.target.closest("[data-tab]");
    const goButton = event.target.closest("[data-go]");

    if (tabButton) openTab(tabButton.dataset.tab);
    if (goButton) openTab(goButton.dataset.go);
  });

  const emailDialog = document.querySelector("#email-dialog");
  const emailTrigger = document.querySelector("#email-trigger");
  const copyEmailButton = document.querySelector("#copy-email");
  const copyStatus = document.querySelector("#copy-status");

  emailTrigger.addEventListener("click", () => {
    copyStatus.textContent = "";
    emailDialog.showModal();
  });

  copyEmailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector("#email-address").textContent);
      copyStatus.textContent = "Email address copied.";
    } catch {
      copyStatus.textContent = "Select the address above to copy it.";
    }
  });

  emailDialog.addEventListener("click", (event) => {
    const bounds = emailDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) emailDialog.close();
  });

  const initialTab = location.hash.slice(1);
  if (initialTab) openTab(initialTab, false);
})();
