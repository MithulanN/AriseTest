/* ═══════════════════════════════════════════
   ARISE: newsletter reader (v4, print-style front page)
   Mirrors the design of the Canva newsletter:
   NEWSLETTER masthead, olive intro box, steel-blue headings,
   event card, photo + notes, quote card, THANK YOU footer band.
   - issues carry type: "monthly" | "weekly"
   - opens on the newest MONTHLY issue
   - 1 issue = paper only; 2+ = sidebar with filter
   Assumes the array is ordered newest first.
   Data lives in newsletterData.js (edit that file, not this one).
═══════════════════════════════════════════ */
function initNewsletter(issues) {
  const viewer  = document.getElementById('newsletterViewer');
  const paper   = document.getElementById('issueReader');
  const sidebar = document.getElementById('newsletterSidebar');
  const tabList = document.getElementById('issueTabList');
  if (!viewer || !paper || !issues || !issues.length) return;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const typeOf = it => (it.type === 'weekly' ? 'weekly' : 'monthly');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  const defaultIntro = 'ARISE is dedicated to fostering a deeper understanding of scientific research and its empowerment to undergrad students. We aim to inspire students to explore academic research and professional opportunities while creating a community of curious minds committed to learning, growth, and advocacy.';

  /* monthly takes priority for the main view */
  const firstMonthly = issues.findIndex(it => typeOf(it) === 'monthly');
  const featured = firstMonthly === -1 ? 0 : firstMonthly;

  /* adaptive layout */
  const many = issues.length > 1;
  viewer.dataset.count = many ? 'many' : 'one';
  if (sidebar) sidebar.hidden = !many;

  /* sidebar: filter + list */
  let filter = 'all';
  const hasBoth = issues.some(i => typeOf(i) === 'weekly') && issues.some(i => typeOf(i) === 'monthly');
  let active = featured;

  function buildTabs() {
    if (!tabList) return;
    tabList.innerHTML = issues.map((it, i) => {
      if (filter !== 'all' && typeOf(it) !== filter) return '';
      return `
      <li>
        <button type="button" class="issueTab${i === active ? ' isActive' : ''}"
                data-issue="${i}" aria-pressed="${i === active}">
          <span class="issueTabDate">${esc(it.date)} &nbsp;/&nbsp; ${cap(typeOf(it))}</span>
          <span class="issueTabTitle">${esc(it.title)}</span>
        </button>
      </li>`;
    }).join('');
  }

  if (many && hasBoth && tabList) {
    const bar = document.createElement('div');
    bar.className = 'issueFilter';
    bar.innerHTML = ['all', 'monthly', 'weekly'].map(f =>
      `<button type="button" data-filter="${f}" class="${f === 'all' ? 'isOn' : ''}">${cap(f)}</button>`).join('');
    tabList.before(bar);
    bar.addEventListener('click', e => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;
      filter = b.dataset.filter;
      bar.querySelectorAll('button').forEach(x => x.classList.toggle('isOn', x === b));
      buildTabs();
    });
  }
  if (many) buildTabs();

  /* small building blocks */
  const block = (s, cls = '') => s && (s.heading || s.text) ? `
    <section class="nlBlock ${cls}">
      ${s.heading ? `<h3 class="nlHeading">${esc(s.heading)}</h3>` : ''}
      ${s.text ? `<p>${esc(s.text)}</p>` : ''}
    </section>` : '';

  const eventCard = ev => ev && ev.name ? `
    <section class="nlEvent">
      <span class="nlEventIcon material-icons" aria-hidden="true">event</span>
      <h3 class="nlEventName">${esc(ev.name)}</h3>
      <dl>
        ${ev.date ? `<div><dt>Date:</dt><dd>${esc(ev.date)}</dd></div>` : ''}
        ${ev.time ? `<div><dt>Time:</dt><dd>${esc(ev.time)}</dd></div>` : ''}
        ${ev.location ? `<div><dt>Location:</dt><dd>${esc(ev.location)}</dd></div>` : ''}
      </dl>
      ${ev.note ? `<p class="nlEventNote">${esc(ev.note)}</p>` : ''}
    </section>` : '';

  /* render one issue */
  function render(i) {
    const it = issues[i];
    if (!it) return;
    const type = typeOf(it);
    const secs = (it.sections && it.sections.length)
      ? it.sections
      : (it.highlights || []).map(t => ({ heading: '', text: t }));   // older issues
    const [leftSec, ...rightSecs] = secs.slice(0, 3);

    paper.dataset.type = type;
    paper.innerHTML = `
      <header class="nlMast">
        <div class="nlDateRow"><span class="nlDate">${esc(it.date)}</span></div>
        <h2 class="nlWordmark" aria-label="${cap(type)} newsletter">
          <span class="nlNews">NEWS</span><span class="nlLetter">LETTER</span>
        </h2>
        <p class="nlTagline">Innovation<i>•</i> Research<i>•</i> Scientific${type === 'weekly' ? ' <b>Bi-weekly edition</b>' : ''}</p>
      </header>

      <div class="nlGrid">
        <div class="nlLeft">
          <section class="nlIntro">
            <h3>Academic Research for Innovation and Scientific Engagement</h3>
            <p>${esc(it.intro || defaultIntro)}</p>
          </section>
          ${block(leftSec, 'nlBlockPurple')}
        </div>

        <div class="nlRight">
          <section class="nlLead">
            <span class="nlKicker">${i === featured ? 'Latest issue' : 'Past issue'}</span>
            <h3 class="nlLeadTitle" id="issueTitle">${esc(it.title)}</h3>
            <p>${esc(it.summary)}</p>
          </section>

          <div class="nlCols">
            <div class="nlCol">
              ${rightSecs.map(s => block(s)).join('')}
              ${eventCard(it.event)}
            </div>
            <div class="nlCol">
              ${it.image ? `<figure class="nlFig"><img src="${esc(it.image)}" alt="${esc(it.caption || '')}" loading="lazy" /></figure>` : ''}
              ${block({ heading: it.caption, text: it.imageText }, 'nlBlockPurple')}
              ${it.quote && it.quote.text ? `
                <blockquote class="nlQuote">
                  <p>${esc(it.quote.text)}</p>
                  ${it.quote.by ? `<cite>${esc(it.quote.by)}</cite>` : ''}
                </blockquote>` : ''}
            </div>
          </div>
        </div>
      </div>

      <footer class="nlFoot">
        <p class="nlThanks"><b>Thank<br>you!</b><span>... for reading and being part of our community.</span></p>
        <div class="nlFootRight">
          <p>Stay inspired. Stay Engaged.<br><a href="mailto:utsc.arise@studentorg.utoronto.ca">utsc.arise@studentorg.utoronto.ca</a></p>
          ${it.pdf
            ? `<a href="${esc(it.pdf)}" target="_blank" rel="noopener" class="nlPdfBtn">
                Read the full issue <span class="material-icons" aria-hidden="true">open_in_new</span>
              </a>`
            : `<span class="nlPdfBtn isSoon">Full issue coming soon</span>`}
        </div>
      </footer>`;

    paper.style.animation = 'none';
    void paper.offsetWidth;
    paper.style.animation = '';
  }

  render(featured);

  const stacked = window.matchMedia('(max-width: 1024px)');
  if (tabList) {
    tabList.addEventListener('click', e => {
      const tab = e.target.closest('.issueTab');
      if (!tab) return;
      active = Number(tab.dataset.issue);
      tabList.querySelectorAll('.issueTab').forEach(b => {
        const on = b === tab;
        b.classList.toggle('isActive', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render(active);
      if (stacked.matches) paper.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

/* start automatically once the page has loaded */
document.addEventListener('DOMContentLoaded', () => initNewsletter(window.ARISE_NEWSLETTERS));
