firebase.initializeApp(firebaseConfig);
const auth = firebase.auth(), db = firebase.database();
const $ = id => document.getElementById(id);
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props || {}); e.append(...kids); return e; };
const toEmail = phone => phone + '@mysterybox.app';
const goodUid = u => /^(\d{8}|\d{10})$/.test(u);
const when = t => t ? new Date(t).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
function warn(t) {
  document.querySelector('.alert')?.remove();
  const a = el('div', { className: 'alert', textContent: t }); a.setAttribute('role', 'alert');
  document.body.append(a); setTimeout(() => a.remove(), 3500);
}
function field(label, input) { return el('label', {}, label, input); }
// Shrinks the image into a data: URL (kept in the database, no Storage needed)
function pickImage(max, done) {
  const i = el('input', { type: 'file', accept: 'image/*' });
  i.onchange = () => {
    const f = i.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { const img = new Image(); img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = el('canvas', { width: Math.round(img.width * s), height: Math.round(img.height * s) });
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      done(c.toDataURL('image/webp', .8));
    }; img.onerror = () => warn('Could not open this image'); img.src = rd.result; };
    rd.readAsDataURL(f);
  };
  return i;
}
const baseCss = `
:root{color-scheme:light;--bg:#f5f0ff;--card:#fff;--ink:#21103c;--line:#d9c9f5;box-sizing:border-box;padding-top:env(safe-area-inset-top,0)}
@media (prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#12081f;--card:#221239;--ink:#f6ecff;--line:#46286e}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 'Hind Siliguri',system-ui,sans-serif}
main{max-width:460px;margin:auto;padding:16px 16px 100px}
button,input,select,textarea{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}
button{cursor:pointer}button:disabled{opacity:.5}
label{display:block;margin-top:8px}label input,label select,label textarea{width:100%;background:var(--bg)}
.go{width:100%;margin-top:10px;background:linear-gradient(90deg,#e5338a,#7b2ff7);color:#fff;border:0}
.panel{background:var(--card);border-radius:18px;padding:14px;margin:12px 0}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
.tile{border-radius:20px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px}
.tile[aria-pressed=true]{outline:4px solid #ffc23d}
.price{font-weight:800;font-size:1.3rem;color:#e5338a}
.alert{position:fixed;top:10px;left:12px;right:12px;max-width:436px;margin:auto;background:#d32f2f;color:#fff;padding:14px;border-radius:14px;text-align:center;font-weight:600;z-index:20}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px}
.st{font-weight:600;color:#d9822b}.st.done{color:#1faa59}.st.no{color:#d32f2f}
.prev{width:110px;height:110px;object-fit:cover;border-radius:14px;display:block;margin-top:6px}
.sel{user-select:all;-webkit-user-select:all}.mini{font-size:.7rem;padding:2px 8px;border-radius:8px}
`;
document.head.append(el('style', { textContent: baseCss }));
