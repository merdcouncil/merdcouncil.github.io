const asset = name => `DETAILS/${name}`;
const sharedHeader = document.querySelector('.site-header');
const topLineMarkup = `<div class="top-line-track"><div class="top-line-group"><span>Multitude Educational Research &amp; Development Council</span><span lang="bn">বহুমুখী শিক্ষা, গবেষণা ও উন্নয়ন পরিষদ</span><span lang="ar" dir="rtl">مجلس التعليم والبحث والتطوير المتعدد</span></div><div class="top-line-group" aria-hidden="true"><span>Multitude Educational Research &amp; Development Council</span><span lang="bn">বহুমুখী শিক্ষা, গবেষণা ও উন্নয়ন পরিষদ</span><span lang="ar" dir="rtl">مجلس التعليم والبحث والتطوير المتعدد</span></div></div>`;
if (sharedHeader) { let topLine = document.querySelector('.top-line'); if (!topLine) { topLine = document.createElement('div'); topLine.className = 'top-line'; sharedHeader.before(topLine); } topLine.innerHTML = topLineMarkup; }
if (!document.querySelector('link[href="pages.css"]')) { const pageStyles = document.createElement('link'); pageStyles.rel = 'stylesheet'; pageStyles.href = 'pages.css'; document.head.append(pageStyles); }
const getCart = () => JSON.parse(localStorage.getItem('merd-cart') || '[]');
const saveCart = cart => localStorage.setItem('merd-cart', JSON.stringify(cart));

const menu = document.querySelector('[data-menu]');
if (menu) menu.addEventListener('click', () => document.querySelector('.nav')?.classList.toggle('open'));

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

async function renderBooks() {
  const grid = document.querySelector('#book-grid');
  if (!grid) return;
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
    grid.innerHTML = rows.map(book => `<a class="book-card" href="book.html?id=${book.id}">${book.cover ? `<img src="${asset(book.cover)}" alt="${book.title} cover">` : '<div class="cover-placeholder small">Cover pending</div>'}<span class="num">${String(book.id).padStart(2, '0')}</span><span class="cat">${book.category}</span><h3>${book.title}</h3></a>`).join('');
  };
  search.addEventListener('input', paint);
  sort?.addEventListener('change', paint);
  filters.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; category = button.dataset.cat; filters.querySelectorAll('button').forEach(item => item.classList.toggle('active', item === button)); paint(); });
  paint();
}

async function renderBookDetail() {
  const detail = document.querySelector('#book-detail');
  if (!detail) return;
  const catalog = await catalogData();
  const id = Number(new URLSearchParams(location.search).get('id'));
  const book = catalog.find(item => item.id === id) || catalog[0];
  detail.innerHTML = `${book.cover ? `<img src="${asset(book.cover)}" alt="${book.title} cover">` : '<div class="cover-placeholder">ORIGINAL COVER<br>TO BE CONFIRMED</div>'}<div><div class="meta">${book.category} · Publication ${String(book.id).padStart(2, '0')}</div><h1>${book.title}</h1><p>${book.description || 'Description not supplied in the verified public record.'}</p><p><strong>Author:</strong> ${book.author}</p><p><strong>Price:</strong> ${book.price === null ? 'To be confirmed' : `₹${book.price}`}</p><button class="button" data-add="${book.id}">Add to cart</button><div class="notice" style="margin-top:18px">Orders are stored securely for fulfilment. Payment gateway integration will be enabled after client confirmation.</div></div>`;
  detail.querySelector('[data-add]').addEventListener('click', () => { const cart = getCart(); if (!cart.includes(book.id)) cart.push(book.id); saveCart(cart); const status = document.querySelector('#cart-status'); if (status) status.textContent = `${cart.length} item(s) in cart`; });
}

function renderBlog() {
  const grid = document.querySelector('#blog-grid');
  if (!grid) return;
  grid.innerHTML = MERD_BLOGS.map(post => `<a class="blog-card" href="blog-detail.html?id=${post.id}"><img src="${asset(post.image)}" alt="${post.title}"><div class="inside"><span class="kicker">${post.type} · ${post.date}</span><h3>${post.title}</h3><p>Read the source-based story →</p></div></a>`).join('');
}

function renderBlogDetail() {
  const article = document.querySelector('#article');
  if (!article) return;
  const post = MERD_BLOGS.find(item => item.id === new URLSearchParams(location.search).get('id')) || MERD_BLOGS[0];
  article.innerHTML = `<span class="kicker">${post.type} · ${post.date}</span><h1>${post.title}</h1><img src="${asset(post.image)}" alt="${post.title}"><p>${post.body}</p>`;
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

function renderOrders() {
  const table = document.querySelector('#orders');
  if (!table) return;
  const orders = JSON.parse(localStorage.getItem('merd-orders') || '[]');
  table.innerHTML = orders.length ? orders.map(order => `<tr><td>${order.id}</td><td>${order.name}</td><td>${order.email}</td><td>${order.items} item(s)</td><td>Preview / pending payment</td></tr>`).join('') : '<tr><td colspan="5">No local preview orders yet.</td></tr>';
}

const checkout = document.querySelector('#checkout-form');
if (checkout) checkout.addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(checkout);
  try { const response = await fetch('/api/orders', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ name: form.get('name'), email: form.get('email'), notes: form.get('notes'), items: getCart() }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Order could not be created'); saveCart([]); document.querySelector('#checkout-message').textContent = `Order ${result.id} received. Payment gateway is pending client confirmation.`; checkout.reset(); } catch (error) { document.querySelector('#checkout-message').textContent = error.message; }
});

renderBooks();
renderBookDetail();
renderBlog();
renderBlogDetail();
renderCart();
renderOrders();
const checkoutLabel = document.querySelector('.page-hero .eyebrow');
if (checkoutLabel?.textContent.includes('Checkout preview')) { checkoutLabel.textContent = 'Secure checkout'; const copy = checkoutLabel.parentElement.querySelector('p'); if (copy) copy.textContent = 'Your order request is securely stored for fulfilment. Payment gateway integration will be added after client confirmation.'; }
