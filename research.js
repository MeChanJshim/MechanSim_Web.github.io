(() => {
  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);

  const projectId = new URLSearchParams(location.search).get("id");
  const project = window.cvData.research.items.find((item) => item.slug === projectId);
  const container = document.getElementById("research-detail");

  if (!project) {
    document.title = "Research not found | Jaeyun Sim";
    container.innerHTML = `<p class="kicker">RESEARCH</p><h1>Project not found</h1><p class="lead">The requested research project does not exist.</p>`;
    return;
  }

  document.title = `${project.title} | Jaeyun Sim`;
  container.innerHTML = `
    <header>
      <p class="kicker">SELECTED RESEARCH</p>
      <h1>${escapeHtml(project.title)}</h1>
      <p class="lead">${escapeHtml(project.overview || project.description)}</p>
      <div class="tags">${(project.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
    </header>
    <section class="detail-section">
      <h2>Research highlights</h2>
      <ul>${(project.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </section>
    <section class="detail-section">
      <h2>Related materials</h2>
      ${(project.links || []).length
        ? `<div class="material-list">${project.links.map((link) => `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`).join("")}</div>`
        : `<p class="empty-material">Related publications, videos, and project files will be added here.</p>`}
    </section>`;
})();
