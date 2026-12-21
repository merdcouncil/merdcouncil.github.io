const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const nodemailer = require('nodemailer');
const { MERD_BOOKS, MERD_GALLERY, MERD_BLOGS } = require('./data.js');

const root = __dirname;
const port = Number(process.env.PORT || 4173);
const devMode = process.env.MERD_DEV_MODE !== '0';
const devVersion = () => fs.readdirSync(root)
  .filter(file => /\.(html|css|js)$/i.test(file))
  .sort()
  .map(file => {
    try { const stat = fs.statSync(path.join(root, file)); return `${file}:${stat.mtimeMs}:${stat.size}`; } catch { return ''; }
  })
  .join('|');
try {
  const envPath = path.join(root, '.env');
  if (fs.existsSync(envPath)) for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['\"]|['\"]$/g, '');
  }
} catch {}
const smtpConfigured = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
const mailer = smtpConfigured ? nodemailer.createTransport({ host: process.env.SMTP_HOST || 'smtp.gmail.com', port: Number(process.env.SMTP_PORT || 465), secure: String(process.env.SMTP_SECURE || 'true') === 'true', auth: { user: process.env.SMTP_USER, pass: String(process.env.SMTP_PASS).replace(/\s+/g, '') } }) : null;
const sendMail = ({ replyTo, subject, text }) => {
  if (!mailer) return Promise.reject(new Error('SMTP is not configured'));
  return mailer.sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER, to: process.env.SMTP_TO || process.env.SMTP_USER, replyTo, subject, text });
};
const db = new DatabaseSync(path.join(root, 'merd.sqlite'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, admin_id INTEGER NOT NULL, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL, description TEXT, author TEXT, price INTEGER, stock INTEGER NOT NULL DEFAULT 0, cover TEXT, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS gallery (id INTEGER PRIMARY KEY AUTOINCREMENT, filename TEXT NOT NULL UNIQUE, title TEXT NOT NULL, category TEXT NOT NULL, alt TEXT NOT NULL, visible INTEGER NOT NULL DEFAULT 1, rights_status TEXT NOT NULL DEFAULT 'client-supplied');
CREATE TABLE IF NOT EXISTS blogs (id TEXT PRIMARY KEY, date TEXT NOT NULL, title TEXT NOT NULL, type TEXT NOT NULL, image TEXT, body TEXT NOT NULL, published INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS site_content (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, notes TEXT, status TEXT NOT NULL DEFAULT 'pending', total INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS order_items (order_id TEXT NOT NULL, book_id INTEGER NOT NULL, title TEXT NOT NULL, quantity INTEGER NOT NULL, price INTEGER, PRIMARY KEY(order_id, book_id));`);

const now = () => new Date().toISOString();
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const scrypt = (password, salt) => crypto.scryptSync(password, salt, 64).toString('hex');
const passwordHash = password => { const salt = crypto.randomBytes(16).toString('hex'); return `${salt}:${scrypt(password, salt)}`; };
const passwordMatches = (password, stored) => { const [salt, expected] = String(stored).split(':'); if (!salt || !expected) return false; const actual = scrypt(password, salt); return crypto.timingSafeEqual(Buffer.from(actual), Buffer.from(expected)); };

const adminEmail = process.env.MERD_ADMIN_EMAIL || 'admin@merdcouncil.local';
const secretFile = path.join(root, '.merd-admin-password');
let adminPassword = process.env.MERD_ADMIN_PASSWORD;
if (!adminPassword) { try { adminPassword = fs.readFileSync(secretFile, 'utf8').trim(); } catch { adminPassword = crypto.randomBytes(18).toString('base64url'); fs.writeFileSync(secretFile, adminPassword, { flag: 'wx', mode: 0o600 }); } }
if (!db.prepare('SELECT id FROM admins WHERE email=?').get(adminEmail)) db.prepare('INSERT INTO admins(email,password_hash) VALUES(?,?)').run(adminEmail, passwordHash(adminPassword));
MERD_BOOKS.forEach((book, index) => db.prepare('INSERT OR IGNORE INTO books(id,title,category,description,author,price,stock,cover,updated_at) VALUES(?,?,?,?,?,?,?,?,?)').run(book.id, book.title, book.category, book.description || '', book.author || '', book.price, 0, book.cover || '', now()));
const galleryMeta = [['IMG-20261210-WA0056.jpg','Publication event','Events','Publication event'],['IMG-20261210-WA0050.jpg','Community programme','Programmes','Community programme'],['IMG-20261210-WA0096.jpg','Publication presentation','Publications','Publication presentation'],['IMG-20261210-WA0162.jpg','Literary event','Events','Literary event'],['IMG-20261210-WA0136.jpg','Founder portrait','People','Founder portrait'],['IMG-20261211-WA0001.jpg','Press coverage','Press','Press coverage']];
galleryMeta.forEach(item => db.prepare('INSERT INTO gallery(filename,title,category,alt) VALUES(?,?,?,?) ON CONFLICT(filename) DO UPDATE SET title=excluded.title,category=excluded.category,alt=excluded.alt').run(...item));
MERD_BLOGS.forEach(post => db.prepare('INSERT OR IGNORE INTO blogs(id,date,title,type,image,body) VALUES(?,?,?,?,?,?)').run(post.id, post.date, post.title, post.type, post.image, post.body));

const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };
const readBody = req => new Promise((resolve, reject) => { let raw = ''; req.on('data', chunk => { raw += chunk; if (raw.length > 1_000_000) req.destroy(); }); req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('Invalid JSON')); } }); req.on('error', reject); });
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(';').map(item => item.trim().split('=').map(decodeURIComponent)).filter(item => item.length === 2));
const sessionAdmin = req => { const token = cookies(req).merd_session; if (!token) return null; const row = db.prepare('SELECT admins.* FROM sessions JOIN admins ON admins.id=sessions.admin_id WHERE sessions.token_hash=? AND sessions.expires_at>?').get(hash(token), Date.now()); return row || null; };
const requireAdmin = (req, res) => { const admin = sessionAdmin(req); if (!admin) { json(res, 401, { error: 'Admin authentication required' }); return null; } return admin; };
const safeText = (value, max = 5000) => String(value ?? '').trim().slice(0, max);
const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function api(req, res, pathname) {
  if (req.method === 'POST' && pathname === '/api/contact') return readBody(req).then(async body => {
    const name = safeText(body.name, 160); const email = safeText(body.email, 240); const message = safeText(body.message, 5000);
    if (!name || !validEmail(email) || !message) return json(res, 400, { error: 'Name, valid email and message are required' });
    await sendMail({ replyTo: email, subject: `MERD website enquiry from ${name}`, text: `Name: ${name}\nEmail: ${email}\n\n${message}` });
    return json(res, 200, { sent: true });
  });
  if (req.method === 'GET' && pathname === '/api/session') return json(res, 200, { authenticated: !!sessionAdmin(req) });
  if (req.method === 'POST' && pathname === '/api/auth/login') return readBody(req).then(body => { const admin = db.prepare('SELECT * FROM admins WHERE email=?').get(safeText(body.email, 200)); if (!admin || !passwordMatches(String(body.password || ''), admin.password_hash)) return json(res, 401, { error: 'Invalid credentials' }); const token = crypto.randomBytes(32).toString('base64url'); db.prepare('INSERT INTO sessions(token_hash,admin_id,expires_at) VALUES(?,?,?)').run(hash(token), admin.id, Date.now() + 8 * 60 * 60 * 1000); res.writeHead(200, { 'Content-Type': 'application/json', 'Set-Cookie': `merd_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800` }); res.end(JSON.stringify({ authenticated: true })); });
  if (req.method === 'POST' && pathname === '/api/auth/logout') { const token = cookies(req).merd_session; if (token) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(hash(token)); res.writeHead(204, { 'Set-Cookie': 'merd_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0' }); return res.end(); }
  if (req.method === 'GET' && pathname === '/api/books') return json(res, 200, db.prepare('SELECT * FROM books ORDER BY id').all());
  if (req.method === 'GET' && pathname === '/api/book-folders') {
    const bookRoot = path.join(root, 'BOOK');
    const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.jfif']);
    let folders = [];
    try {
      folders = fs.readdirSync(bookRoot, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => {
          const folderName = entry.name;
          const folderPath = path.join(bookRoot, folderName);
          const cover = fs.readdirSync(folderPath, { withFileTypes: true })
            .filter(file => file.isFile() && imageExtensions.has(path.extname(file.name).toLowerCase()))
            .map(file => file.name)
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))[0];
          return cover ? { name: folderName, cover: `BOOK/${folderName}/${cover}` } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
    } catch {}
    return json(res, 200, folders);
  }
  if (req.method === 'GET' && pathname === '/api/gallery') return json(res, 200, db.prepare('SELECT * FROM gallery WHERE visible=1 ORDER BY id DESC').all());
  if (req.method === 'GET' && pathname === '/api/blogs') return json(res, 200, db.prepare('SELECT * FROM blogs WHERE published=1 ORDER BY date DESC').all());
  if (req.method === 'GET' && pathname === '/api/content') return json(res, 200, db.prepare('SELECT key,value FROM site_content').all());
  if (req.method === 'POST' && pathname === '/api/orders') return readBody(req).then(body => {
    const name = safeText(body.name, 160); const email = safeText(body.email, 240); const notes = safeText(body.notes, 2000); const ids = Array.isArray(body.items) ? [...new Set(body.items.map(Number).filter(Number.isInteger))] : [];
    if (!name || !validEmail(email) || !ids.length) return json(res, 400, { error: 'Name, valid email and at least one book are required' });
    const books = ids.map(id => db.prepare('SELECT id,title,price,stock FROM books WHERE id=?').get(id)).filter(Boolean); if (books.length !== ids.length) return json(res, 400, { error: 'One or more books are unavailable' });
    const orderId = `MERD-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`; const total = books.reduce((sum, book) => sum + (Number(book.price) || 0), 0);
    db.exec('BEGIN'); try { db.prepare('INSERT INTO orders(id,name,email,notes,total,created_at) VALUES(?,?,?,?,?,?)').run(orderId, name, email, notes, total, now()); books.forEach(book => db.prepare('INSERT INTO order_items(order_id,book_id,title,quantity,price) VALUES(?,?,?,?,?)').run(orderId, book.id, book.title, 1, book.price)); db.exec('COMMIT'); } catch (error) { db.exec('ROLLBACK'); throw error; }
    return json(res, 201, { id: orderId, status: 'pending', total });
  });
  if (!requireAdmin(req, res)) return;
  if (req.method === 'GET' && pathname === '/api/admin/orders') return json(res, 200, db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all());
  const bookMatch = pathname.match(/^\/api\/admin\/books\/(\d+)$/); const galleryMatch = pathname.match(/^\/api\/admin\/gallery\/(\d+)$/); const blogMatch = pathname.match(/^\/api\/admin\/blogs\/([^/]+)$/);
  if (req.method === 'POST' && pathname === '/api/admin/books') return readBody(req).then(body => { const result = db.prepare('INSERT INTO books(title,category,description,author,price,stock,cover,updated_at) VALUES(?,?,?,?,?,?,?,?)').run(safeText(body.title,300),safeText(body.category,120),safeText(body.description),safeText(body.author,200),body.price === null || body.price === '' ? null : Number(body.price),Math.max(0,Number(body.stock)||0),safeText(body.cover,300),now()); return json(res,201,{id:Number(result.lastInsertRowid)}); });
  if (req.method === 'PATCH' && bookMatch) return readBody(req).then(body => { db.prepare('UPDATE books SET title=?,category=?,description=?,author=?,price=?,stock=?,cover=?,updated_at=? WHERE id=?').run(safeText(body.title,300),safeText(body.category,120),safeText(body.description),safeText(body.author,200),body.price === null || body.price === '' ? null : Number(body.price),Math.max(0,Number(body.stock)||0),safeText(body.cover,300),now(),Number(bookMatch[1])); return json(res,200,{ok:true}); });
  if (req.method === 'DELETE' && bookMatch) { db.prepare('DELETE FROM books WHERE id=?').run(Number(bookMatch[1])); return json(res,200,{ok:true}); }
  if (req.method === 'POST' && pathname === '/api/admin/gallery') return readBody(req).then(body => { db.prepare('INSERT INTO gallery(filename,title,category,alt,rights_status) VALUES(?,?,?,?,?)').run(safeText(body.filename,300),safeText(body.title,200),safeText(body.category,120),safeText(body.alt,300),safeText(body.rights_status,120)||'client-supplied'); return json(res,201,{ok:true}); });
  if (req.method === 'PATCH' && galleryMatch) return readBody(req).then(body => { db.prepare('UPDATE gallery SET title=?,category=?,alt=?,visible=?,rights_status=? WHERE id=?').run(safeText(body.title,200),safeText(body.category,120),safeText(body.alt,300),body.visible ? 1 : 0,safeText(body.rights_status,120),Number(galleryMatch[1])); return json(res,200,{ok:true}); });
  if (req.method === 'DELETE' && galleryMatch) { db.prepare('DELETE FROM gallery WHERE id=?').run(Number(galleryMatch[1])); return json(res,200,{ok:true}); }
  if (req.method === 'POST' && pathname === '/api/admin/blogs') return readBody(req).then(body => { db.prepare('INSERT INTO blogs(id,date,title,type,image,body,published) VALUES(?,?,?,?,?,?,?)').run(safeText(body.id,100),safeText(body.date,80),safeText(body.title,300),safeText(body.type,100),safeText(body.image,300),safeText(body.body),body.published === false ? 0 : 1); return json(res,201,{ok:true}); });
  if (req.method === 'PATCH' && blogMatch) return readBody(req).then(body => { db.prepare('UPDATE blogs SET date=?,title=?,type=?,image=?,body=?,published=? WHERE id=?').run(safeText(body.date,80),safeText(body.title,300),safeText(body.type,100),safeText(body.image,300),safeText(body.body),body.published ? 1 : 0,blogMatch[1]); return json(res,200,{ok:true}); });
  if (req.method === 'GET' && pathname === '/api/admin/blogs') return json(res,200,db.prepare('SELECT * FROM blogs ORDER BY date DESC').all());
  if (req.method === 'PUT' && pathname === '/api/admin/content') return readBody(req).then(body => { for (const [key,value] of Object.entries(body)) db.prepare('INSERT INTO site_content(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at').run(safeText(key,100),safeText(value,10000),now()); return json(res,200,{ok:true}); });
  const orderMatch = pathname.match(/^\/api\/admin\/orders\/([^/]+)$/); if (req.method === 'PATCH' && orderMatch) return readBody(req).then(body => { const status = ['pending','confirmed','fulfilled','cancelled'].includes(body.status) ? body.status : 'pending'; db.prepare('UPDATE orders SET status=? WHERE id=?').run(status,orderMatch[1]); return json(res,200,{ok:true}); });
  return json(res,404,{error:'Not found'});
}

function serve(req, res, pathname) {
  if (devMode && pathname === '/__dev_reload.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(`(()=>{let version;const check=async()=>{try{const response=await fetch('/__dev_version',{cache:'no-store'});const data=await response.json();if(version&&version!==data.version)return location.reload();version=data.version}catch{}};check();setInterval(check,1000)})();`);
  }
  if (devMode && pathname === '/__dev_version') return json(res, 200, { version: devVersion() });
  let file; try { file = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1)); } catch { return json(res,400,{error:'Invalid path'}); } if (file.includes('..')) return json(res,400,{error:'Invalid path'});
  const target = path.join(root, file); if (!target.startsWith(root) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) return json(res,404,{error:'Not found'});
  const types = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.pdf':'application/pdf' };
  if (devMode && path.extname(target).toLowerCase() === '.html') {
    const html = fs.readFileSync(target, 'utf8').replace(/<\/body>/i, '<script src="/__dev_reload.js"></script></body>');
    res.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-store' });
    return res.end(html);
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(target).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(target).pipe(res);
}

const server = http.createServer((req, res) => { const pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname; if (pathname.startsWith('/api/')) return Promise.resolve(api(req, res, pathname)).catch(error => { console.error(error); if (!res.headersSent) json(res,500,{error:'Server error'}); }); serve(req,res,pathname); });
server.listen(port, () => console.log(`MERD server running at http://localhost:${port}\nDEV MODE: ${devMode ? 'ON' : 'OFF'}\nAdmin email: ${adminEmail}\nAdmin password: ${adminPassword}`));
