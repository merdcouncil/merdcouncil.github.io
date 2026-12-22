const asset = name => `DETAILS/${name}`;
const folderContentReady = window.MERD_FOLDER_BOOK_CONTENT ? Promise.resolve() : new Promise(resolve => { const script = document.createElement('script'); script.src = 'book-folder-content.js'; script.onload = resolve; script.onerror = resolve; document.head.append(script); });
const sharedHeader = document.querySelector('.site-header');
const topLineMarkup = `<div class="top-line-track"><div class="top-line-group"><span>Multitude Educational Research &amp; Development Council</span><span lang="bn">বহুমুখী শিক্ষা, গবেষণা ও উন্নয়ন পরিষদ</span><span lang="ar" dir="rtl">مجلس التعليم والبحث والتطوير المتعدد</span></div><div class="top-line-group" aria-hidden="true"><span>Multitude Educational Research &amp; Development Council</span><span lang="bn">বহুমুখী শিক্ষা, গবেষণা ও উন্নয়ন পরিষদ</span><span lang="ar" dir="rtl">مجلس التعليم والبحث والتطوير المتعدد</span></div></div>`;
if (sharedHeader) { let topLine = document.querySelector('.top-line'); if (!topLine) { topLine = document.createElement('div'); topLine.className = 'top-line'; sharedHeader.before(topLine); } topLine.innerHTML = topLineMarkup; }
if (document.querySelector('#blog-grid')) document.body.classList.add('blog-list-page');
if (document.querySelector('#article')) document.body.classList.add('blog-detail-page');
if (!document.querySelector('link[href="pages.css"]')) { const pageStyles = document.createElement('link'); pageStyles.rel = 'stylesheet'; pageStyles.href = 'pages.css'; document.head.append(pageStyles); }
if (document.querySelector('#blog-grid, #article') && !document.querySelector('link[href="blog.css"]')) { const blogStyles = document.createElement('link'); blogStyles.rel = 'stylesheet'; blogStyles.href = 'blog.css'; document.head.append(blogStyles); }
if (document.body.classList.contains('gallery-page') && !document.querySelector('link[href="gallery.css"]')) { const galleryStyles = document.createElement('link'); galleryStyles.rel = 'stylesheet'; galleryStyles.href = 'gallery.css'; document.head.append(galleryStyles); }
if (document.body.classList.contains('gallery-page') && typeof MERD_GALLERY_ARCHIVE !== 'undefined') { const programGalleryFiles = ['program-IMG-20261210-WA0014.jpg','program-IMG-20261210-WA0017.jpg','program-IMG-20261210-WA0018.jpg','program-IMG-20261210-WA0025.jpg','program-IMG-20261210-WA0027.jpg','program-IMG-20261210-WA0028.jpg','program-IMG-20261210-WA0033.jpg','program-IMG-20261210-WA0034.jpg','program-IMG-20261210-WA0039.jpg','program-IMG-20261210-WA0044.jpg','program-IMG-20261210-WA0050.jpg','program-IMG-20261210-WA0052.jpg','program-IMG-20261210-WA0055.jpg','program-IMG-20261210-WA0056.jpg','program-IMG-20261210-WA0060.jpg','program-IMG-20261210-WA0061.jpg','program-IMG-20261210-WA0062.jpg','program-IMG-20261210-WA0064.jpg','program-IMG-20261210-WA0065.jpg','program-IMG-20261210-WA0066.jpg','program-IMG-20261210-WA0067.jpg','program-IMG-20261210-WA0068.jpg','program-IMG-20261210-WA0071.jpg','program-IMG-20261210-WA0072.jpg','program-IMG-20261210-WA0074.jpg','program-IMG-20261210-WA0075.jpg','program-IMG-20261210-WA0076.jpg','program-IMG-20261210-WA0077.jpg','program-IMG-20261210-WA0081.jpg','program-IMG-20261210-WA0082.jpg','program-IMG-20261210-WA0083.jpg','program-IMG-20261210-WA0084.jpg','program-IMG-20261210-WA0085.jpg','program-IMG-20261210-WA0086.jpg','program-IMG-20261210-WA0092.jpg','program-IMG-20261210-WA0093.jpg','program-IMG-20261210-WA0096.jpg','program-IMG-20261210-WA0097.jpg','program-IMG-20261210-WA0099.jpg','program-IMG-20261210-WA0102.jpg','program-IMG-20261210-WA0105.jpg','program-IMG-20261210-WA0106.jpg','program-IMG-20261210-WA0107.jpg','program-IMG-20261210-WA0108.jpg','program-IMG-20261210-WA0109.jpg','program-IMG-20261210-WA0110.jpg','program-IMG-20261210-WA0113.jpg','program-IMG-20261210-WA0118.jpg','program-IMG-20261210-WA0119.jpg','program-IMG-20261210-WA0121.jpg','program-IMG-20261210-WA0122.jpg','program-IMG-20261210-WA0125.jpg','program-IMG-20261210-WA0126.jpg','program-IMG-20261210-WA0130.jpg','program-IMG-20261210-WA0131.jpg','program-IMG-20261210-WA0132.jpg','program-IMG-20261210-WA0133.jpg','program-IMG-20261210-WA0134.jpg','program-IMG-20261210-WA0136.jpg','program-IMG-20261210-WA0137.jpg','program-IMG-20261210-WA0138.jpg','program-IMG-20261210-WA0139.jpg','program-IMG-20261210-WA0140.jpg','program-IMG-20261210-WA0141.jpg','program-IMG-20261210-WA0145.jpg','program-IMG-20261210-WA0146.jpg','program-IMG-20261210-WA0147.jpg','program-IMG-20261210-WA0148.jpg','program-IMG-20261210-WA0149.jpg','program-IMG-20261210-WA0150.jpg','program-IMG-20261210-WA0151.jpg','program-IMG-20261210-WA0156.jpg','program-IMG-20261210-WA0157.jpg','program-IMG-20261210-WA0158.jpg','program-IMG-20261210-WA0159.jpg','program-IMG-20261210-WA0160.jpg','program-IMG-20261210-WA0161.jpg','program-IMG-20261210-WA0162.jpg','program-IMG-20261210-WA0163.jpg','program-IMG-20261210-WA0164.jpg']; programGalleryFiles.forEach(file => { const filename = `../news/program-photos/${file}`; if (!MERD_GALLERY_ARCHIVE.some(item => item.filename === filename)) MERD_GALLERY_ARCHIVE.unshift({ filename, title: 'MERD programme photograph', category: 'Programmes', alt: 'MERD Council programme photograph', rights_status: 'client-supplied' }); }); }
if (document.body.classList.contains('gallery-page')) { const normalizeGalleryImage = image => { const source = image.getAttribute('src'); if (source?.startsWith('DETAILS/') && source.includes(' ')) image.src = `DETAILS/${encodeURIComponent(source.slice(8))}`; }; new MutationObserver(() => document.querySelectorAll('.gallery-card img, .gallery-lightbox img').forEach(normalizeGalleryImage)).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['src'] }); }
if (document.body.classList.contains('gallery-page')) { const galleryModal = document.querySelector('#gallery-modal'); const galleryGrid = document.querySelector('#full-gallery'); const galleryImage = galleryModal?.querySelector('img'); const galleryCaption = galleryModal?.querySelector('.gallery-lightbox-caption'); const excludedGalleryFiles = new Set(['IMG-20261112-WA0005.jpg','IMG-20261112-WA0006.jpg','IMG-20261125-WA0020.jpg','IMG-20261202-WA0004.jpg','IMG-20261212-WA0002.jpg']); const galleryItems = typeof MERD_GALLERY_ARCHIVE !== 'undefined' ? MERD_GALLERY_ARCHIVE.filter(item => !excludedGalleryFiles.has(item.filename)) : []; let galleryIndex = 0; let touchStartX = 0; const makeNav = (direction, label) => { const button = document.createElement('button'); button.type = 'button'; button.className = `gallery-lightbox-nav gallery-lightbox-nav-${direction}`; button.setAttribute('aria-label', label); button.textContent = direction === 'previous' ? '‹' : '›'; galleryModal?.append(button); return button; }; const previousButton = galleryModal ? makeNav('previous', 'Previous photo') : null; const nextButton = galleryModal ? makeNav('next', 'Next photo') : null; const showGalleryItem = nextIndex => { if (!galleryModal || !galleryImage || !galleryItems.length) return; galleryIndex = (nextIndex + galleryItems.length) % galleryItems.length; const item = galleryItems[galleryIndex]; galleryImage.src = `DETAILS/${item.filename}`; galleryImage.alt = item.alt; if (galleryCaption) galleryCaption.innerHTML = `<strong>${item.title}</strong><span>${item.category} · ${item.rights_status}</span>`; if (!galleryModal.open) galleryModal.showModal(); }; galleryGrid?.addEventListener('click', event => { const button = event.target.closest('[data-index]'); if (button) galleryIndex = Number(button.dataset.index) || 0; }, true); previousButton?.addEventListener('click', () => showGalleryItem(galleryIndex - 1)); nextButton?.addEventListener('click', () => showGalleryItem(galleryIndex + 1)); galleryModal?.addEventListener('keydown', event => { if (event.key === 'ArrowLeft') { event.preventDefault(); showGalleryItem(galleryIndex - 1); } if (event.key === 'ArrowRight') { event.preventDefault(); showGalleryItem(galleryIndex + 1); } }); galleryModal?.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true }); galleryModal?.addEventListener('touchend', event => { const distance = event.changedTouches[0].clientX - touchStartX; if (Math.abs(distance) > 45) showGalleryItem(galleryIndex + (distance < 0 ? 1 : -1)); }, { passive: true }); }
document.querySelectorAll('.nav, .main-nav').forEach(nav => { if (nav.querySelector('[data-mobile-cart]')) return; const actions = document.createElement('div'); actions.className = 'mobile-nav-actions'; const cartLink = document.createElement('a'); cartLink.href = 'cart.html'; cartLink.textContent = 'Cart'; cartLink.className = 'mobile-cart-link'; cartLink.dataset.mobileCart = 'true'; const donateLink = document.createElement('a'); donateLink.href = 'contact.html'; donateLink.textContent = 'Donate'; donateLink.className = 'mobile-donate-link'; donateLink.dataset.mobileDonate = 'true'; actions.append(cartLink, donateLink); nav.append(actions); });
document.querySelectorAll('.nav, .main-nav').forEach(nav => {
  if (nav.querySelector('.nav-explore')) return;
  nav.querySelectorAll('a[href="mlra.html"], a[href="ahigu.html"], a[href="aquanova.html"]').forEach(link => link.remove());
  const explore = document.createElement('details');
  explore.className = 'nav-explore';
  explore.innerHTML = '<summary>Explore</summary><div class="nav-explore-menu"><a href="mlra.html"><strong>MLRA</strong><span>Literature &amp; Research</span></a><a href="ahigu.html"><strong>AHIGU</strong><span>Global University</span></a><a href="aquanova.html"><strong>AQUANOVA</strong><span>Fisheries &amp; Aquaculture</span></a></div>';
  const contact = nav.querySelector('a[href="contact.html"]');
  nav.insertBefore(explore, contact || null);
});
const getCart = () => JSON.parse(localStorage.getItem('merd-cart') || '[]');
const saveCart = cart => localStorage.setItem('merd-cart', JSON.stringify(cart));

const menu = document.querySelector('[data-menu]');
if (menu) menu.addEventListener('click', () => document.querySelector('.nav')?.classList.toggle('open'));
if (!document.querySelector('script[src="donation.js"]')) { const donationScript = document.createElement('script'); donationScript.src = 'donation.js'; document.body.append(donationScript); }

document.querySelectorAll('[data-gallery]').forEach(gallery => gallery.addEventListener('click', event => {
  const image = event.target.closest('img');
  const modal = document.querySelector('#gallery-modal');
  if (!image || !modal) return;
  modal.querySelector('img').src = image.src;
  modal.showModal();
}));
const galleryModal = document.querySelector('#gallery-modal');
if (galleryModal) galleryModal.addEventListener('click', event => { if (event.target === galleryModal) galleryModal.close(); });

async function catalogData() { try { const response = await fetch('/api/books'); if (response.ok) return await response.json(); } catch {} return MERD_BOOKS; }
async function bookFolderData() { try { const response = await fetch('/api/book-folders'); if (response.ok) return await response.json(); } catch {} return []; }

async function renderFolderBooks() {
  const grid = document.querySelector('#book-grid');
  if (!grid) return;
  await folderContentReady;
  const fullCatalog = await catalogData();
  const folders = await bookFolderData();
  const normalize = value => String(value || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[–—-]/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const folderBookIds = { 'Zeenatul Qur’an': 1, 'The Philosophy of Science in Islamic Thought': 5, 'The Qur’an and Modern Scientific Research': 4, 'Journey Towards Allah': 12, 'The World of the Soul and the Life of the Grave': 13, 'Ramadan - A Stepping Stone to Success': 20, 'Alokkanika (Particles of Light)': 24, 'Alokbartika (Annual Magazine)': 25, 'Fraud in the Name of Pirs': 28, 'Humanity in Moral Crisis': 30, 'Humanity in the Responsibility of Civilization': 31, 'Manhaj al-Salaf': 8, 'Manhaj of the Salaf': 33, 'Perform Salah with Understanding': 45, 'Amanah and the Transfer of Responsibilities - Islamic Principles and Guidelines': 55 };
  const catalog = folders.map(folder => {
    const matched = fullCatalog.find(book => normalize(book.title) === normalize(folder.name)) || fullCatalog.find(book => book.id === folderBookIds[folder.name]);
    const content = window.MERD_FOLDER_BOOK_CONTENT?.[folder.name];
    return { ...(matched || {}), id: matched?.id || null, title: content?.displayTitle || folder.name, folderName: folder.name, category: matched?.category || 'Publication folder', cover: folder.cover, folderOnly: !matched, content };
  });
  const search = document.querySelector('#book-search');
  const filters = document.querySelector('#filters');
  const sort = document.querySelector('#book-sort');
  let category = 'All';
  const categories = ['All', ...new Set(catalog.map(book => book.category))];
  filters.innerHTML = categories.map(item => `<button class="${item === 'All' ? 'active' : ''}" data-cat="${item}">${item}</button>`).join('');
  const paint = () => {
    const query = (search.value || '').toLowerCase();
    let rows = catalog.filter(book => (category === 'All' || book.category === category) && `${book.title} ${book.category}`.toLowerCase().includes(query));
    if (sort?.value === 'title') rows = [...rows].sort((a, b) => a.title.localeCompare(b.title));
    document.querySelector('#book-count').textContent = `${rows.length} of ${catalog.length} folders with covers`;
    grid.innerHTML = rows.map((book, index) => `<article class="book-card has-cover" data-folder="${encodeURIComponent(book.folderName)}"><img src="${encodeURI(book.cover)}" alt="${book.title} cover" loading="lazy"><span class="num">${String(index + 1).padStart(2, '0')}</span><span class="cat">${book.category}</span><h3>${book.title}</h3>${book.folderOnly ? '<p class="folder-catalogue-note">Folder cover record</p>' : `<div class="book-card-commerce"><div class="book-card-rating"><span>★</span><strong>New</strong><small>Catalogue edition</small></div><div class="book-card-price">Price on request</div><div class="book-card-actions"><button type="button" data-card-action="cart">Add to cart</button><button type="button" data-card-action="buy">Buy now</button></div></div>`}</article>`).join('');
  };
  search.addEventListener('input', paint);
  sort?.addEventListener('change', paint);
  filters.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; category = button.dataset.cat; filters.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button)); paint(); });
  grid.addEventListener('click', event => {
    const action = event.target.closest('[data-card-action]');
    const card = event.target.closest('.book-card');
    if (!card) return;
    event.preventDefault();
    const book = catalog.find(item => item.folderName === decodeURIComponent(card.dataset.folder || ''));
    if (!book) return;
    if (!action) { location.href = `book.html?folder=${encodeURIComponent(book.folderName)}`; return; }
    if (!book.id) return;
    const items = JSON.parse(localStorage.getItem('merd-cart') || '[]');
    if (!items.includes(book.id)) items.push(book.id);
    localStorage.setItem('merd-cart', JSON.stringify(items));
    const cartCount = document.querySelector('#cart-count');
    if (cartCount) cartCount.textContent = items.length;
    if (action.dataset.cardAction === 'buy') location.href = 'checkout.html';
    else { action.textContent = 'Added'; action.disabled = true; }
  });
  paint();
}

async function renderBooks() {
  const grid = document.querySelector('#book-grid');
  if (!grid) return;
  const previewModal = document.querySelector('#publication-modal');
  const previewContent = document.querySelector('#publication-modal-content');
  previewModal?.querySelector('.publication-modal-close')?.addEventListener('click', () => previewModal.close());
  previewModal?.addEventListener('click', event => { if (event.target === previewModal) previewModal.close(); });
  const catalog = await catalogData();
  const search = document.querySelector('#book-search');
  const filters = document.querySelector('#filters');
  const sort = document.querySelector('#book-sort');
  let category = 'All';
  const categories = ['All', ...new Set(catalog.map(book => book.category))];
  filters.innerHTML = categories.map(item => `<button class="${item === 'All' ? 'active' : ''}" data-cat="${item}">${item}</button>`).join('');
  const paint = () => {
    const query = (search.value || '').toLowerCase();
    let rows = catalog.filter(book => (category === 'All' || book.category === category) && `${book.title} ${book.category}`.toLowerCase().includes(query));
    if (sort?.value === 'title') rows = [...rows].sort((a, b) => a.title.localeCompare(b.title));
    if (sort?.value === 'newest') rows = [...rows].sort((a, b) => b.id - a.id);
    document.querySelector('#book-count').textContent = `${rows.length} of ${catalog.length} titles`;
    grid.innerHTML = rows.map(book => `<article class="book-card${book.cover ? ' has-cover' : ''}" data-id="${book.id}">${book.cover ? `<img src="${asset(book.cover)}" alt="${book.title} cover">` : '<div class="cover-placeholder small">Cover pending</div>'}<span class="num">${String(book.id).padStart(2, '0')}</span><span class="cat">${book.category}</span><h3>${book.title}</h3><div class="book-card-commerce"><div class="book-card-rating"><span>★</span><strong>New</strong><small>Catalogue edition</small></div><div class="book-card-price">Price on request</div><div class="book-card-actions"><button type="button" data-card-action="cart">Add to cart</button><button type="button" data-card-action="buy">Buy now</button></div></div></article>`).join('');
  };
  search.addEventListener('input', paint);
  sort?.addEventListener('change', paint);
  filters.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; category = button.dataset.cat; filters.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button)); paint(); });
  grid.addEventListener('click', event => {
    const action = event.target.closest('[data-card-action]');
    const card = event.target.closest('.book-card');
    if (!action && !card) return;
    event.preventDefault();
    const book = catalog.find(item => item.id === Number(card.dataset.id));
    if (!book) return;
    if (!action) {
      if (window.matchMedia('(max-width: 700px)').matches || !previewModal || !previewContent) {
        location.href = `book.html?id=${card.dataset.id}`;
        return;
      }
      const extra = typeof MERD_BOOK_DETAILS !== 'undefined' ? (MERD_BOOK_DETAILS[book.id - 1] || {}) : {};
      const englishDescription = extra.enDescription || book.description || extra.enSubtitle || 'Description not supplied in the verified catalogue record.';
      const englishSubtitle = extra.enSubtitle || book.description || '';
      const bengaliSubtitle = extra.bnSubtitle || '';
      const bengaliDescription = (extra.bnDescription || 'বাংলা বিবরণ সরবরাহ করা হয়নি।').replace(/^विवरण:\s*/, '').replace(/^विषयवस्तु:\s*/, '');
      previewContent.innerHTML = `<div class="publication-modal-layout"><div class="publication-modal-cover">${book.cover ? `<img src="${asset(book.cover)}" alt="${book.title} cover">` : '<div class="publication-cover-pending">MERD<br>PUBLICATION</div>'}<span>${book.category} · Publication ${String(book.id).padStart(2, '0')}</span></div><div class="publication-modal-copy"><div class="publication-modal-meta">${book.category} · Catalogue edition</div><h2>${book.title}</h2><section class="publication-language-block"><span>English overview</span><p>${englishSubtitle || englishDescription}</p></section>${bengaliSubtitle ? `<section class="publication-language-block bengali-block" lang="bn"><span>বাংলা উপশিরোনাম</span><p>${bengaliSubtitle}</p></section>` : ''}<div class="publication-modal-price">Price on request</div><section class="publication-modal-description"><span>English description</span><p>${englishDescription}</p></section><section class="publication-modal-description bengali-block" lang="bn"><span>বাংলা বিবরণ</span><p>${bengaliDescription}</p></section><div class="publication-modal-actions"><button type="button" data-modal-cart>Add to cart</button><button type="button" data-modal-buy>Buy now</button></div></div></div>`;
      if (!previewModal.open) previewModal.showModal();
      const modalCart = () => {
        const items = JSON.parse(localStorage.getItem('merd-cart') || '[]');
        if (!items.includes(book.id)) items.push(book.id);
        localStorage.setItem('merd-cart', JSON.stringify(items));
        const badge = document.querySelector('#cart-count');
        if (badge) badge.textContent = items.length;
        return items;
      };
      previewContent.querySelector('[data-modal-cart]').addEventListener('click', event => { modalCart(); event.currentTarget.textContent = 'Added to cart'; event.currentTarget.disabled = true; });
      previewContent.querySelector('[data-modal-buy]').addEventListener('click', () => { localStorage.setItem('merd-cart', JSON.stringify([book.id])); location.href = 'checkout.html'; });
      return;
    }
    const items = JSON.parse(localStorage.getItem('merd-cart') || '[]');
    if (!items.includes(book.id)) items.push(book.id);
    localStorage.setItem('merd-cart', JSON.stringify(items));
    const cartCount = document.querySelector('#cart-count');
    if (cartCount) cartCount.textContent = items.length;
    if (action.dataset.cardAction === 'buy') location.href = 'checkout.html';
    else { action.textContent = 'Added'; action.disabled = true; }
  });
  paint();
}

async function renderBookDetail() {
  const detail = document.querySelector('#book-detail');
  if (!detail) return;
  await folderContentReady;
  const params = new URLSearchParams(location.search);
  const folderName = params.get('folder');
  if (folderName) {
    const folder = (await bookFolderData()).find(item => item.name === folderName);
    if (!folder) { detail.innerHTML = '<p class="notice">Publication folder not found.</p>'; return; }
    const content = window.MERD_FOLDER_BOOK_CONTENT?.[folder.name];
    detail.innerHTML = `<div class="product-detail-page"><div class="product-visual"><img src="${encodeURI(folder.cover)}" alt="${content?.displayTitle || folder.name} cover"><div class="product-record">Original cover folder</div></div><div class="product-copy"><div class="meta">Publication folder</div><h1>${content?.displayTitle || folder.name}</h1>${content ? `<div class="product-language-label">English subtitle</div><p class="product-subtitle">${content.enSubtitle}</p><div class="product-language-label" lang="bn">বাংলা উপশিরোনাম</div><p class="product-subtitle bengali-copy" lang="bn">${content.bnSubtitle}</p><div class="product-language-label">Description</div><p class="product-summary" lang="bn">${content.bnDescription}</p>` : '<span class="product-badge">Cover record</span><p class="product-summary">This publication is shown from the original cover folder. Verified catalogue description and purchase details are not available for this record yet.</p>'}</div></div>`;
    return;
  }
  const catalog = await catalogData();
  const id = Number(params.get('id'));
  const book = catalog.find(item => item.id === id) || catalog[0];
  const extra = typeof MERD_BOOK_DETAILS !== 'undefined' ? (MERD_BOOK_DETAILS[book.id - 1] || {}) : {};
  const englishDescription = extra.enDescription || book.description || extra.enSubtitle || 'Publication details will be updated after verification.';
  const englishSubtitle = extra.enSubtitle || book.description || '';
  const bengaliSubtitle = extra.bnSubtitle || '';
  const bengaliDescription = (extra.bnDescription || 'বাংলা বিবরণ সরবরাহ করা হয়নি।').replace(/^विवरण:\s*/, '').replace(/^विषयवस्तु:\s*/, '');
  detail.innerHTML = `<div class="product-detail-page"><div class="product-visual"><div class="product-visual-actions"><button type="button" aria-label="Save publication">♡</button><button type="button" aria-label="Share publication">↗</button></div>${book.cover ? `<img src="${asset(book.cover)}" alt="${book.title} cover">` : '<div class="cover-placeholder">ORIGINAL COVER<br>TO BE CONFIRMED</div>'}<div class="product-record">${book.category} · Publication ${String(book.id).padStart(2, '0')}</div></div><div class="product-copy"><div class="meta">${book.category} · Publication ${String(book.id).padStart(2, '0')}</div><h1>${book.title}</h1><div class="product-language-label">English overview</div><p class="product-subtitle">${englishSubtitle || englishDescription}</p>${bengaliSubtitle ? `<div class="product-language-label" lang="bn">বাংলা উপশিরোনাম</div><p class="product-subtitle bengali-copy" lang="bn">${bengaliSubtitle}</p>` : ''}<span class="product-badge">Catalogue edition</span><div class="product-price">Price on request</div><div class="product-language-label">English description</div><p class="product-summary">${englishDescription}</p><div class="product-language-label" lang="bn">বাংলা বিবরণ</div><p class="product-summary bengali-copy" lang="bn">${bengaliDescription}</p></div><div class="product-panels"><details class="product-panel" open><summary>Product highlights <span>⌃</span></summary><div class="highlight-grid"><div><small>Category</small><strong>${book.category}</strong></div><div><small>Publication</small><strong>Record ${String(book.id).padStart(2, '0')}</strong></div><div><small>Author</small><strong>${book.author || 'Details pending'}</strong></div><div><small>Availability</small><strong>Catalogue preview</strong></div></div></details><details class="product-panel"><summary>All details <span>⌄</span></summary><p>${englishDescription}</p><p class="bengali-copy" lang="bn">${bengaliDescription}</p></details><section class="product-panel review-panel"><h2>Ratings and reviews</h2><div class="review-empty"><strong>No verified ratings yet</strong><span>Reviews will appear after publication feedback is approved.</span></div></section></div><div class="product-actions"><button class="button button-outline" data-add="${book.id}">Add to cart</button><button class="button button-buy" data-buy="${book.id}">Buy now</button></div></div>`;
  detail.querySelector('[data-add]').addEventListener('click', () => { const cart = getCart(); if (!cart.includes(book.id)) cart.push(book.id); saveCart(cart); const status = document.querySelector('#cart-status'); if (status) status.textContent = `${cart.length} item(s) in cart`; });
  detail.querySelector('[data-buy]').addEventListener('click', () => { saveCart([book.id]); location.href = 'checkout.html'; });
}

function renderBlog() {
  const grid = document.querySelector('#blog-grid');
  if (!grid) return;
  grid.innerHTML = MERD_BLOGS.map(post => `<a class="blog-card" href="blog-detail.html?id=${post.id}"><span class="blog-card-media"><img src="${asset(post.image)}" alt="${post.title}" loading="lazy"></span><div class="inside"><span class="kicker">${post.type} · ${post.date}</span><h3>${post.title}</h3><p>${post.body}</p><span class="blog-card-link">Open story <span aria-hidden="true">↗</span></span></div></a>`).join('');
}

function renderBlogDetail() {
  const article = document.querySelector('#article');
  if (!article) return;
  const post = MERD_BLOGS.find(item => item.id === new URLSearchParams(location.search).get('id')) || MERD_BLOGS[0];
  const shareMarkup = `<div class="article-share" aria-label="Share this story"><span class="article-share-label">Share this story</span><div class="article-share-icons"><button type="button" class="share-icon share-whatsapp" data-share-platform="whatsapp" aria-label="Share on WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.9 8.9 0 0 1-13.2 7.7L3 20l.9-4.1A8.9 8.9 0 1 1 20.5 11.5Z"/><path d="M8.4 7.8c.2-.3.4-.3.7-.2l1 .5c.2.1.3.3.2.5l-.4.8c-.1.2 0 .4.1.6.4.6 1.1 1.3 1.8 1.7.2.1.4.1.6 0l.7-.4c.2-.1.4 0 .5.1l.7.8c.2.2.2.4 0 .6-.3.4-.8.7-1.3.7-.7 0-1.9-.6-3-1.6-1.1-1-1.8-2.1-1.9-2.9-.1-.5.1-1 .3-1.2Z"/></svg></button><button type="button" class="share-icon share-facebook" data-share-platform="facebook" aria-label="Share on Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V4a20 20 0 0 0-2.5-.2c-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.7v8h3.5Z"/></svg></button><button type="button" class="share-icon share-instagram" data-share-platform="instagram" aria-label="Open Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.7" r="1" class="share-dot"/></svg></button><button type="button" class="share-icon share-twitter" data-share-platform="twitter" aria-label="Share on Twitter" title="Twitter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 6.2 7.1L4.4 20h2.8l4.3-5.4 4.7 5.4H20l-6.5-7.5L19.2 4h-2.8l-3.9 4.9L8.2 4H4Z"/></svg></button><button type="button" class="share-icon share-native" data-share-platform="native" aria-label="Share this story" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="m8 11 8-5M8 13l8 5"/></svg></button></div></div>`;
  article.innerHTML = `<header class="article-header"><span class="kicker">${post.type} · ${post.date}</span><h1>${post.title}</h1></header>${shareMarkup}<div class="article-layout"><figure class="article-media"><img src="${asset(post.image)}" alt="${post.title}" fetchpriority="high"><figcaption>MERD source record · ${post.type}</figcaption></figure><div class="article-copy"><p>${post.body}</p><div class="article-source"><span>Editorial note</span><strong>Source-based institutional record</strong></div></div></div><nav class="article-actions" aria-label="Article navigation"><a href="blog.html">← Back to all stories</a><a href="contact.html">Contact MERD <span aria-hidden="true">↗</span></a></nav>${shareMarkup}`;
  const shareUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(`${post.title} · MERD Council`);
  article.querySelectorAll('[data-share-platform]').forEach(button => button.addEventListener('click', async () => {
    const platform = button.dataset.sharePlatform;
    if (platform === 'native') {
      try {
        if (navigator.share) await navigator.share({ title: post.title, text: post.body, url: window.location.href });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(window.location.href); button.title = 'Link copied'; }
      } catch (error) { if (error.name !== 'AbortError') window.prompt('Copy this link to share:', window.location.href); }
      return;
    }
    const shareLinks = { whatsapp: `https://wa.me/?text=${shareText}%20${shareUrl}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`, instagram: 'https://www.instagram.com/' };
    window.open(shareLinks[platform], '_blank', 'noopener,noreferrer');
  }));
}

async function renderCart() {
  const box = document.querySelector('#cart-list');
  if (!box) return;
  const catalog = await catalogData();
  const items = getCart().map(id => catalog.find(book => book.id === id)).filter(Boolean);
  box.innerHTML = items.length ? items.map(book => `<div class="cart-item"><span>${book.title}</span><a href="book.html?id=${book.id}">View book →</a></div>`).join('') : '<p class="notice">Your cart is empty.</p>';
  const count = document.querySelector('#cart-count');
  const checkout = document.querySelector('#checkout-link');
  if (count) count.textContent = items.length;
  if (checkout) checkout.style.display = items.length ? 'inline-flex' : 'none';
}

async function renderCheckout() {
  const box = document.querySelector('#checkout-summary-list');
  if (!box) return;
  const catalog = await catalogData();
  const items = getCart().map(id => catalog.find(book => book.id === id)).filter(Boolean);
  const count = document.querySelector('#checkout-count');
  if (count) count.textContent = items.length;
  box.innerHTML = items.length ? items.map(book => `<div class="checkout-summary-item">${book.cover ? `<img src="${asset(book.cover)}" alt="${book.title} cover">` : '<div class="checkout-summary-cover"></div>'}<div><h3>${book.title}</h3><small>${book.category}</small></div></div>`).join('') : '<p class="checkout-summary-empty">Your cart is empty. Return to the catalogue to select a publication.</p>';
}

function renderOrders() {
  const table = document.querySelector('#orders');
  if (!table) return;
  const orders = JSON.parse(localStorage.getItem('merd-orders') || '[]');
  const count = document.querySelector('#admin-order-count');
  if (count) count.textContent = `${orders.length} ${orders.length === 1 ? 'request' : 'requests'}`;
  table.innerHTML = orders.length ? orders.map(order => `<tr><td data-label="Order">${order.id}</td><td data-label="Name">${order.name}</td><td data-label="Email">${order.email}</td><td data-label="Items">${order.items} item(s)</td><td data-label="Status"><span class="admin-status">Preview / pending payment</span></td></tr>`).join('') : '<tr><td colspan="5"><div class="admin-empty"><span class="admin-empty-icon">0</span><h3>No local preview orders yet.</h3><p>Orders submitted through checkout will appear here for review.</p><a class="button" href="publications.html">Browse publications <span aria-hidden="true">&rarr;</span></a></div></td></tr>';
}

const checkout = document.querySelector('#checkout-form');
if (checkout) checkout.addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(checkout);
  try { const response = await fetch('/api/orders', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ name: form.get('name'), email: form.get('email'), notes: form.get('notes'), items: getCart() }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Order could not be created'); saveCart([]); document.querySelector('#checkout-message').textContent = `Order ${result.id} received. Payment gateway is pending client confirmation.`; checkout.reset(); } catch (error) { document.querySelector('#checkout-message').textContent = error.message; }
});

renderFolderBooks();
renderBookDetail();
renderBlog();
renderBlogDetail();
renderCart();
renderCheckout();
renderOrders();
const checkoutLabel = document.querySelector('.page-hero .eyebrow');
if (checkoutLabel?.textContent.includes('Checkout preview')) { checkoutLabel.textContent = 'Secure checkout'; const copy = checkoutLabel.parentElement.querySelector('p'); if (copy) copy.textContent = 'Your order request is securely stored for fulfilment. Payment gateway integration will be added after client confirmation.'; }
const unifiedTopLineMarkup = '<div class="top-line-track"><div class="top-line-group"><span>Multitude Educational Research &amp; Development Council</span><span lang="bn">बहुमुखी शिक्षा, अनुसन्धान और उन्नयन परिषद</span><span lang="ar" dir="rtl">مجلس التعليم والبحث والتطوير المتعدد</span></div><div class="top-line-group" aria-hidden="true"><span>Multitude Educational Research &amp; Development Council</span><span lang="bn">बहुमुखी शिक्षा, अनुसन्धान और उन्नयन परिषद</span><span lang="ar" dir="rtl">مجلس التعليم والبحث والتطوير المتعدد</span></div></div>';
document.querySelector('.top-line')?.replaceChildren();
if (document.querySelector('.top-line')) document.querySelector('.top-line').innerHTML = unifiedTopLineMarkup;

// Keep the founder's official name consistent across every page and viewport.
const founderOfficialName = 'A.K.M. Kamil Hussain Talukder Al-Imdadi';
const founderNamePattern = /A\.K\.M\. Kamil Hussain Talukder(?:\s+Al[- ]Imdadi)?/g;
const founderTextWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const founderTextNodes = [];
while (founderTextWalker.nextNode()) founderTextNodes.push(founderTextWalker.currentNode);
founderTextNodes.forEach(node => {
  if (founderNamePattern.test(node.nodeValue)) node.nodeValue = node.nodeValue.replace(founderNamePattern, founderOfficialName);
  founderNamePattern.lastIndex = 0;
});
document.querySelectorAll('[alt]').forEach(image => {
  image.alt = image.alt.replace(founderNamePattern, founderOfficialName);
  founderNamePattern.lastIndex = 0;
});

