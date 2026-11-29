/** Content stays in cv-data.js; this file renders the portfolio and navigation. */
(() => {
  const data = window.cvData;
  const achievementSections = new Set(['publications', 'conferences', 'standards', 'awards']);
  const achievementGroup = document.querySelector('.achievement-group');
  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[character]);
  const boldText = (value = '') => escapeHtml(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const renderLinks = (links = []) => {
    const usable = links.filter(link => link.tab || link.url);
    if (!usable.length) return '';
    return `<div class="item-links">${usable.map(link => link.tab
      ? `<button type="button" data-go="${escapeHtml(link.tab)}">${escapeHtml(link.label)}</button>`
      : `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"${link.download ? ' download' : ''}>${escapeHtml(link.label)}</a>`
    ).join('')}</div>`;
  };
  const renderTags = (tags = []) => tags.length
    ? `<div class="tags">${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div>` : '';
  const heading = (name, section) => `
    ${achievementSections.has(name) ? '<p class="section-category">Achievements</p>' : ''}
    <h1>${escapeHtml(section.title)}</h1>
    ${section.intro ? `<p class="section-intro">${escapeHtml(section.intro)}</p>` : ''}
    ${renderLinks(section.introLinks)}`;
  const renderOrganizationLogo = item => {
    if (!item.logo) return '';
    const img = `<img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.logoAlt || item.organization || 'Organization')}" loading="lazy">`;
    return item.logoUrl
      ? `<a class="organization-logo${item.logoPadded ? ' logo-padded' : ''}" href="${escapeHtml(item.logoUrl)}" target="_blank" rel="noopener noreferrer">${img}</a>`
      : `<div class="organization-logo${item.logoPadded ? ' logo-padded' : ''}">${img}</div>`;
  };
  const renderItem = item => `
    <article${item.logo ? ' class="institution-item"' : ''}>
      ${renderOrganizationLogo(item)}
      <div class="item-content">
        ${item.period ? `<p class="period">${escapeHtml(item.period)}</p>` : ''}
        <h3>${escapeHtml(item.title)}</h3>
        ${item.organization ? `<p class="organization">${escapeHtml(item.organization)}</p>` : ''}
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}
        ${renderTags(item.tags)}${renderLinks(item.links)}
      </div>
    </article>`;
  const renderInstitution = (item, sectionName) => {
    const education = sectionName === 'education';
    return `<article class="institution-item${item.logo ? '' : ' institution-no-logo'}">
      ${renderOrganizationLogo(item)}
      <div class="item-content">
        <header class="institution-header">
          <h3>${escapeHtml(education ? item.organization : item.title)}</h3>
          <p class="institution-subtitle">${escapeHtml(education ? item.title : item.organization)}</p>
          ${item.period ? `<p class="period">${escapeHtml(item.period)}</p>` : ''}
        </header>
        ${item.description || item.tags?.length || item.links?.length ? `<div class="institution-description">
          ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}
          ${renderTags(item.tags)}${renderLinks(item.links)}
        </div>` : ''}
      </div>
    </article>`;
  };
  const renderResearch = item => `
    <article class="research-item">
      <h3><a href="research.html?id=${encodeURIComponent(item.slug)}">${escapeHtml(item.title)}</a></h3>
      ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ''}
      ${renderTags(item.tags)}${renderLinks(item.links)}
    </article>`;
  const renderPublication = item => `
    <article class="publication${item.image ? '' : ' no-image'}">
      ${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || `Preview for ${item.title}`)}" width="220" height="165" loading="lazy">` : ''}
      <div>
        ${item.period ? `<div class="publication-meta"><span class="period">${escapeHtml(item.period)}</span></div>` : ''}
        <h3>${escapeHtml(item.title)}</h3>
        ${item.authors ? `<p class="publication-authors">${boldText(item.authors)}</p>` : ''}
        ${renderLinks(item.links)}
      </div>
    </article>`;
  const renderStandard = item => `
    <article class="standard-item">
      <p class="period">${escapeHtml(item.period)}</p>
      <h3>${escapeHtml(item.originalTitle || item.title)}</h3>
      ${item.originalTitle ? `<p>${escapeHtml(item.title)}</p>` : ''}
      ${item.proposer ? `<ul class="standard-details">
        <li>Standard number: ${escapeHtml(item.standardNumber)}</li>
        <li>Proposer: ${escapeHtml(item.proposer)}</li>
        <li>Technical committee: ${escapeHtml(item.committee)}</li>
        <li>Standardization project: ${escapeHtml(item.projectNumber)}</li>
      </ul>` : `<p>${escapeHtml(item.description || '')}</p>`}
      ${renderLinks(item.links)}
    </article>`;
  const renderNews = items => `<ul class="news">${items.map(item => `
    <li><time>${escapeHtml(item.date)}</time>${item.tab
      ? `<button type="button" class="news-link" data-go="${escapeHtml(item.tab)}">${escapeHtml(item.title)}</button>`
      : `<span>${escapeHtml(item.title)}</span>`}</li>`).join('')}</ul>`;
  const renderVideo = video => {
    if (!video?.url) return '';
    const match = video.url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
    return `<details class="research-video">
      <summary>Research video</summary>
      <h3>${escapeHtml(video.title)}</h3><p>${escapeHtml(video.description)}</p>
      ${match ? `<div class="youtube-frame"><iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(match[1])}" title="${escapeHtml(video.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : ''}
      ${renderLinks([{label: video.buttonLabel || 'Watch video', url: video.url}])}
    </details>`;
  };
  const overview = data.highlights;
  document.querySelector('#highlights .content-list').innerHTML = `
    <h1>About</h1>
    ${(overview.introParagraphs || [overview.intro]).map(text => `<p class="section-intro">${escapeHtml(text)}</p>`).join('')}
    <h2 class="section-subheading">News</h2>
    ${renderNews(overview.news.slice(0, 3))}
    ${overview.news.length > 3 ? `<details class="earlier-news"><summary>Earlier news</summary>${renderNews(overview.news.slice(3))}</details>` : ''}
    <h2 class="section-subheading">Selected publication</h2>
    ${data.publications.items.slice(0, 1).map(renderPublication).join('')}
    <h2 class="section-subheading">Current research</h2>
    ${data.research.items.slice(0, 2).map(renderResearch).join('')}
    ${renderVideo(overview.featuredVideo)}`;
  for (const name of ['research', 'publications', 'standards', 'conferences', 'awards', 'experience', 'education', 'skills']) {
    const section = data[name];
    const renderer = name === 'publications' ? renderPublication : name === 'research' ? renderResearch : name === 'standards' ? renderStandard : ['education', 'experience'].includes(name) ? item => renderInstitution(item, name) : renderItem;
    document.querySelector(`#${name} .content-list`).innerHTML = heading(name, section) + section.items.map(renderer).join('');
  }
  const resolveSection = name => ({overview: 'highlights', achievements: 'publications'}[name] || name);
  const openSection = (requestedName, updateHash = true, scroll = true) => {
    const name = resolveSection(requestedName);
    const panel = document.getElementById(name);
    if (!panel || !panel.matches('.panels > section')) return;
    document.querySelectorAll('[data-tab]').forEach(button => button.setAttribute('aria-current', button.dataset.tab === name ? 'page' : 'false'));
    document.querySelectorAll('.panels > section').forEach(section => { section.hidden = section !== panel; });
    const isAchievement = achievementSections.has(name);
    achievementGroup.dataset.active = String(isAchievement);
    if (isAchievement) achievementGroup.open = true;
    if (updateHash && location.hash !== `#${name}`) history.pushState(null, '', `#${name}`);
    if (scroll) {
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      if (matchMedia('(max-width: 600px)').matches) document.querySelector('.panels').scrollIntoView({behavior, block: 'start'});
      else window.scrollTo({top: 0, behavior});
    }
  };
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-tab], [data-go]');
    if (!target) return;
    event.preventDefault();
    openSection(target.dataset.tab || target.dataset.go);
  });
  window.addEventListener('hashchange', () => openSection(location.hash.slice(1) || 'highlights', false, false));
  openSection(location.hash.slice(1) || 'highlights', false, false);
  const emailDialog = document.getElementById('email-dialog');
  const copyStatus = document.getElementById('copy-status');
  document.getElementById('email-trigger').addEventListener('click', () => {
    copyStatus.textContent = '';
    emailDialog.showModal();
  });
  document.getElementById('copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('email-address').textContent);
      copyStatus.textContent = 'Email address copied.';
    } catch { copyStatus.textContent = 'Select the address above to copy it.'; }
  });
  emailDialog.addEventListener('click', event => {
    const bounds = emailDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) emailDialog.close();
  });
})();
