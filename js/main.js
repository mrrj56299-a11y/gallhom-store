/* ============================================================
   GALLHOM Store — main.js
   i18n (AR/EN) + currency switcher + content rendering
   Content lives in /content/*.json (editable via Decap CMS)
   ============================================================ */

/* ---------------- State ---------------- */
const LS = {
  get(k, d) { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};

let LANG = LS.get('gallhom_lang', 'ar');       // 'ar' | 'en'
let CUR = LS.get('gallhom_cur', 'EGP');        // 'EGP' | 'SAR' | 'USD'
let SITE = null, PRODUCTS = [], POSTS = [];

/* ---------------- i18n dictionary ---------------- */
const T = {
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.products': { ar: 'المنتجات', en: 'Products' },
  'nav.about': { ar: 'من نحن', en: 'About' },
  'nav.blog': { ar: 'المدوّنة', en: 'Blog' },
  'nav.contact': { ar: 'تواصل معنا', en: 'Contact' },
  'hero.kicker': { ar: 'GALLHOM — تشكيلة منتقاة بعناية', en: 'GALLHOM — A curated collection' },
  'hero.title': { ar: 'جودة تليق بذوقك، وفخامة في كل تفصيلة', en: 'Quality worthy of your taste, luxury in every detail' },
  'hero.sub': { ar: 'منتجات مادية منتقاة بعناية، تصميم راقٍ، وتوصيل يصلك أينما كنت. تسوّق بثقة من GALLHOM.', en: 'Thoughtfully selected products, refined design, and delivery that reaches you wherever you are. Shop with confidence at GALLHOM.' },
  'hero.shop': { ar: 'تصفّح المنتجات', en: 'Browse products' },
  'hero.ask': { ar: 'اسألنا', en: 'Ask us' },
  'home.featured': { ar: 'منتجات مختارة', en: 'Featured products' },
  'home.featuredSub': { ar: 'تقاريرنا الأعلى طلبًا، مختارة لتمدّك بأفضل ما لدينا', en: 'Our most requested pieces, hand-picked for you' },
  'home.viewAll': { ar: 'عرض كل المنتجات', en: 'View all products' },
  'home.valuesTitle': { ar: 'ليش GALLHOM؟', en: 'Why GALLHOM?' },
  'v1.title': { ar: 'جودة مضمونة', en: 'Assured quality' },
  'v1.text': { ar: 'ننتقي كل منتج بأنفسنا ونتأكد إنه بيليق بمعاييرنا قبل ما يوصلك', en: 'We hand-select every product and verify it meets our standards before it reaches you' },
  'v2.title': { ar: 'توصيل لكل مكان', en: 'Delivery everywhere' },
  'v2.text': { ar: 'نوصّل لمصر والخليج وخارجهم — عملة ومصاريف شحن واضحة قبل ما تطلب', en: 'We deliver across Egypt, the Gulf and beyond — currency and shipping costs clear before you order' },
  'v3.title': { ar: 'خدمة بعد البيع', en: 'After-sales service' },
  'v3.text': { ar: 'فريقنا متصل معاك على واتساب قبل وبعد الشراء — مش بيع وانتهينا', en: 'Our team stays with you on WhatsApp before and after your purchase — no disappearing acts' },
  'v4.title': { ar: 'دفع مرن', en: 'Flexible payment' },
  'v4.text': { ar: 'حوالة أو كاش عند الاستلام حسب منطقتك — الترتيب معانا على الواتساب', en: 'Bank transfer or cash on delivery depending on your region — arrange it with us on WhatsApp' },
  'home.ctaTitle': { ar: 'محتاج مساعدة في اختيار منتجك؟', en: 'Need help choosing your product?' },
  'home.ctaText': { ar: 'ابعتلنا استفسارك وهيوصلك رد سريع من فريقنا على واتساب', en: 'Send us your question and our team will reply fast on WhatsApp' },
  'products.title': { ar: 'المنتجات', en: 'Products' },
  'products.sub': { ar: 'تشكيلة منتقاة بعناية — تصفّح، اسأل، واختر اللي يناسبك', en: 'A carefully curated range — browse, ask, and choose what suits you' },
  'products.all': { ar: 'الكل', en: 'All' },
  'products.empty': { ar: 'لسه مفيش منتجات في هاد التصنيف — تابعنا', en: 'No products in this category yet — stay tuned' },
  'products.price': { ar: 'السعر', en: 'Price' },
  'products.free': { ar: 'مجاني', en: 'Free' },
  'products.digital': { ar: 'منتج رقمي — تنزيل فوري', en: 'Digital — instant download' },
  'modal.order': { ar: 'اطلب دلوقتي', en: 'Order now' },
  'modal.download': { ar: 'تنزّل دلوقتي', en: 'Download now' },
  'modal.dlNote': { ar: 'نسخة عرض مجانية — عربية + إنجليزية في ملف واحد، التنزيل يبدأ فورًا بدون حساب', en: 'Free demo — Arabic + English editions in one file, download starts immediately, no sign-up' },
  'modal.demoTag': { ar: 'نسخة عرض مجانية', en: 'Free demo edition' },
  'modal.paidTag': { ar: 'النسخة الكاملة — ادفع ونزّل', en: 'Full edition — pay & download' },
  'modal.orderPay': { ar: 'شراء الآن', en: 'Buy now' },
  'modal.payTitle': { ar: 'خطوات الشراء (400 جنيه)', en: 'How to buy (EGP 400)' },
  'modal.payStep1': { ar: '١) الشراء: اضغط الزرار بتاع الطريقة اللي هتدفع بيها — هينسخ رقم الدفع، افتح التطبيق وابعت 400 جنيه:', en: '1) Buy: tap the payment method you will use — it copies the payment number, open the app and send EGP 400:' },
  'modal.buyVf': { ar: 'فودافون كاش', en: 'Vodafone Cash' },
  'modal.buyIs': { ar: 'إنستا باي', en: 'InstaPay' },
  'modal.buyCopied': { ar: 'اتنسخ رقم الدفع {NUM} — افتح تطبيق {APP} وابعت 400 جنيه 💚', en: 'Copied {NUM} — open the {APP} app and send EGP 400 💚' },
  'modal.copyPay': { ar: 'انسخ رقم الدفع', en: 'Copy payment number' },
  'modal.payStep2': { ar: '٢) بعد ما الدفع يكمل، اضغط الزرار الأحمر وأكّد الشراء — هنبعتلك المنتجات على واتساب.', en: '2) Once paid, tap the red button to confirm your purchase — we’ll send the files on WhatsApp.' },
  'modal.verifyBtn': { ar: 'أكد الشراء', en: 'Confirm purchase' },
  'modal.appHelp': { ar: 'مش عارف تفتح التطبيق؟ كلمنا', en: "Can't open the app? Message us" },
  'modal.appHelpMsg': { ar: 'عايز اشترى النسخة الكاملة بتاعة الميزانيه بس مش عارف ازاي افتح فودافون كاش', en: 'I want to buy the full edition of the budget but I don’t know how to open Vodafone Cash' },
  'modal.payNote': { ar: '⚠️ رقمين مختلفين: 01558855770 للدفع بس، و01070436725 للتأكيد والإيصال. متخلطش — الدفع على رقم الدفع، والرسالة على رقم التأكيد.', en: '⚠️ Two different numbers: 01558855770 for payment only, 01070436725 for confirmation & receipt. Payment to the pay number, message to the confirm number.' },
  'modal.receiptNote': { ar: 'الملف مش متاح للتنزيل العام — هيتبعتلك على واتساب بعد الدفع والتأكيد.', en: 'File is not publicly available — it will be sent to you on WhatsApp after payment & confirmation.' },
  'modal.ask': { ar: 'اسأل عن المنتج', en: 'Ask about product' },
  'modal.details': { ar: 'تفاصيل المنتج', en: 'Product details' },
  'modal.qty': { ar: 'الكمية', en: 'Quantity' },
  'modal.orderSoon': { ar: 'الإتاحة قريبًا — الدفع الإلكتروني جاي، دلوقتي كل الطلبات عن الواتساب', en: 'Coming soon — online payment is on the way; for now, all orders go through WhatsApp' },
  'about.title': { ar: 'من نحن', en: 'About us' },
  'about.lead': { ar: 'قصة GALLHOM', en: 'The GALLHOM story' },
  'about.p1': { ar: 'GALLHOM بدأت من قناعة بسيطة: مش كل المنتجات المتوفرة تستاهل تكون في بيتك أو مكتبك. بنختار لكل عميلنا قطعًا تجمع بين الجودة والتصميم الرافه، ونضمن إنك هتستلم اللي وعدناك بيه بالظبط.', en: 'GALLHOM started from a simple belief: not every product out there deserves a place in your home or office. We curate pieces that combine quality and refined design, and we guarantee you get exactly what we promised.' },
  'about.p2': { ar: 'بنخدم عملاء في مصر والخليج والعالم، وفريقنا متاح على واتساب بالعربي والإنجليزي عشان تجربة الشراء تبقى ممتعة من أول سؤال لأخر رسالة توصيل.', en: 'We serve customers in Egypt, the Gulf, and beyond, with our team available on WhatsApp in Arabic and English so your shopping experience stays enjoyable from first question to delivery.' },
  'blog.title': { ar: 'مدوّنة GALLHOM', en: 'GALLHOM Journal' },
  'blog.sub': { ar: 'أفكار، نصائح، وإصدارات جديدة — كل اللي محتاج تعرفه عن منتجاتنا', en: 'Ideas, tips, and new releases — everything worth knowing about our products' },
  'blog.empty': { ar: 'لسه مفيش مقالات — تابعنا قريب', en: 'No articles yet — check back soon' },
  'blog.readMore': { ar: 'اقرأ المزيد', en: 'Read more' },
  'blog.back': { ar: 'رجوع للمدوّنة', en: 'Back to journal' },
  'contact.title': { ar: 'تواصل معنا', en: 'Contact us' },
  'contact.sub': { ar: 'سؤالك، استفسارك، أو طلبك — ابعتوهلنا وهنرد عليك في أقرب وقت', en: 'Questions, inquiries, or requests — send them over and we will get back to you fast' },
  'form.name': { ar: 'اسمك الكامل', en: 'Full name' },
  'form.phone': { ar: 'رقم موبايلك (مع كود الدولة)', en: 'Mobile number (with country code)' },
  'form.subject': { ar: 'الموضوع', en: 'Subject' },
  'form.product': { ar: 'منتج مهتم بيه (اختياري)', en: 'Product you are interested in (optional)' },
  'form.msg': { ar: 'رسالتك', en: 'Your message' },
  'form.send': { ar: 'اسأل — يفتح واتساب', en: 'Ask — opens WhatsApp' },
  'form.sent': { ar: 'اتفتحلك واتساب بالرسالة جاهزة — بس ابعتها وهيوصلنا', en: 'WhatsApp opened with your message ready — just hit send and we will get it' },
  'form.required': { ar: 'اكتب اسمك ورقمك ورسالتك الأول', en: 'Please fill in your name, number and message first' },
  'order.title': { ar: 'أرسل طلبك', en: 'Send your order' },
  'order.note': { ar: 'الإتاحة قريبًا — دلوقتي كل الطلبات عن الواتساب مباشرة', en: 'Coming soon — for now, all orders go through WhatsApp' },
  'order.name': { ar: 'الاسم', en: 'Name' },
  'order.phone': { ar: 'التليفون', en: 'Phone' },
  'order.address': { ar: 'العنوان كاملاً', en: 'Full address' },
  'order.city': { ar: 'المدينة', en: 'City' },
  'order.place': { ar: 'تأكيد الطلب', en: 'Place order' },
  'order.disabled': { ar: 'الإتاحة قريبًا', en: 'Coming soon' },
  'info.hours': { ar: 'أوقات العمل', en: 'Working hours' },
  'info.hoursVal': { ar: 'السبت – الخميس · 10ص – 10م', en: 'Sat – Thu · 10am – 10pm' },
  'info.wa': { ar: 'واتساب', en: 'WhatsApp' },
  'info.waVal': { ar: 'متاح من 10ص – 10م', en: 'Available 10am – 10pm' },
  'info.email': { ar: 'الإيميل', en: 'Email' },
  'policies.title': { ar: 'سياسات وأسئلة شائعة', en: 'Policies & FAQ' },
  'policies.sub': { ar: 'كل اللي محتاج تعرفه عن الشراء من GALLHOM', en: 'Everything you need to know about shopping at GALLHOM' },
  'pol.shipTitle': { ar: 'الشحن والتوصيل', en: 'Shipping & Delivery' },
  'pol.ship': { ar: 'نوصّل لمصر والخليج والعالم. مدة التوصيل 3–7 أيام عمل داخل مصر و7–14 يوم خارجها. كل الطلبات تتسند بعد تأكيد الترتيبات على واتساب.', en: 'We ship to Egypt, the Gulf and worldwide. Delivery takes 3–7 business days within Egypt and 7–14 days internationally. Orders are confirmed after arrangements are made on WhatsApp.' },
  'pol.payTitle': { ar: 'طرق الدفع', en: 'Payment Methods' },
  'pol.pay': { ar: 'الدفع حاليًا عن طريق التحويل البنكي (حوالة) أو الدفع عند الاستلام داخل المناطق المتاحة. البوابة الإلكترونية جاية قريبًا.', en: 'Payment is currently by bank transfer or cash on delivery in supported regions. The online gateway is coming soon.' },
  'pol.returnTitle': { ar: 'الإرجاع والاسترجاع', en: 'Returns & Refunds' },
  'pol.return': { ar: 'في حالة وجود عيب مصنعي، بنرجّع أو نستبدل خلال 14 يوم من الاستلام. اتواصل معانا على واتساب مع صور القطعة.', en: 'For manufacturing defects, we refund or replace within 14 days of delivery. Contact us on WhatsApp with photos of the item.' },
  'pol.privTitle': { ar: 'الخصوصية', en: 'Privacy' },
  'pol.priv': { ar: 'بياناتك (اسمك، تليفونك، عنوانك) بتتستخدم لتسليم طلبك فقط ومش بنشاركها مع أي طرف تاني.', en: 'Your data (name, phone, address) is used only to deliver your order and is not shared with any third party.' },
  'footer.tagline': { ar: 'تشكيلة منتقاة بعناية، جود رافه، وخدمة بتوصلك أينما كنت.', en: 'A curated collection, refined quality, and service that reaches you anywhere.' },
  'footer.links': { ar: 'روابط', en: 'Links' },
  'footer.contact': { ar: 'تواصل', en: 'Contact' },
  'footer.rights': { ar: '© GALLHOM. جميع الحقوق محفوظة.', en: '© GALLHOM. All rights reserved.' },
  'footer.note': { ar: 'النسخة التجريبية — الأسعار والعرض قابل للتغيير', en: 'Demo build — prices and availability subject to change' },
};

function t(key) {
  const entry = T[key];
  if (!entry) return key;
  return entry[LANG] || entry.en;
}

/* ---------------- Currency ---------------- */
// base currency is EGP; rates are per 1 EGP (editable in content/site.json)
function convert(price) {
  const rates = (SITE && SITE.currencies && SITE.currencies.rates) || { EGP: 1, SAR: 0.0735, USD: 0.0065 };
  const factor = rates[CUR] ?? 1;
  const v = price * factor;
  return CUR === 'EGP' ? Math.round(v) : Math.round(v * 100) / 100;
}
function fmtPrice(price) {
  if (price == null) return '—';
  const v = convert(price);
  const sym = { EGP: 'ج.م', SAR: 'ر.س', USD: '$' }[CUR] || CUR;
  const out = Number.isInteger(v) ? String(v) : v.toFixed(2);
  return LANG === 'ar' ? `${out} ${sym}` : `${sym} ${out}`;
}

/* ---------------- Rendering helpers ---------------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function localize(obj, arKey, enKey) {
  const v = LANG === 'ar' ? obj[arKey] : obj[enKey];
  return (v && String(v).trim()) ? v : (LANG === 'ar' ? obj[enKey] : obj[arKey]) || '—';
}

const BOX_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>`;

function productCard(p) {
  const img = p.image ? `<img src="${esc(p.image)}" alt="${esc(localize(p, 'name_ar', 'name_en'))}" loading="lazy">` : BOX_SVG;
  const isDigital = Array.isArray(p.downloads) && p.downloads.length > 0;
  const isPaid = !!p.payment;
  const price = p.price;
  const priceHtml = price === 0
    ? `<span class="price">${t('products.free')}</span>`
    : `<span class="price" data-price="${price}">${fmtPrice(price)}</span><span class="cur-label">${CUR}</span>`;
  const badge = isDigital || isPaid ? `<span class="cat cat-digital">${t('products.digital')}</span>` : '';
  return `
  <article class="card" data-id="${esc(p.id)}">
    <div class="thumb">${img}</div>
    <div class="card-body">
      ${badge}
      <span class="cat">${esc(localize(p, 'category_ar', 'category_en'))}</span>
      <h3>${esc(localize(p, 'name_ar', 'name_en'))}</h3>
      <p class="desc">${esc(localize(p, 'desc_ar', 'desc_en'))}</p>
      <div class="price-row">${priceHtml}</div>
      <div class="card-actions">
        ${isPaid
          ? `<button class="btn btn-sm js-open" data-id="${esc(p.id)}">${t('modal.orderPay')}</button>`
          : isDigital
            ? `<button class="btn btn-sm js-open" data-id="${esc(p.id)}">${t('modal.download')}</button>`
            : `<button class="btn btn-sm js-open" data-id="${esc(p.id)}">${t('modal.ask')}</button>
               <button class="btn btn-ghost btn-sm js-open" data-id="${esc(p.id)}">${t('modal.details')}</button>`}
      </div>
    </div>
  </article>`;
}

function renderPricesIn(root) {
  $$('[data-price]', root || document).forEach((el) => {
    el.textContent = fmtPrice(parseFloat(el.dataset.price));
    const cur = el.parentElement?.querySelector('.cur-label');
    if (cur) cur.textContent = CUR;
  });
}

/* ---------------- Product modal ---------------- */
let MODAL = null;
function ensureModal() {
  if (MODAL) return MODAL;
  MODAL = document.createElement('div');
  MODAL.className = 'modal';
  MODAL.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="modal-box" role="dialog" aria-modal="true">
      <button class="modal-close" data-close aria-label="close">&times;</button>
      <div class="modal-thumb"></div>
      <div class="modal-info">
        <span class="cat"></span>
        <span class="cat cat-demo m-demo" style="display:none"></span>
        <h3 class="m-name"></h3>
        <p class="m-desc muted"></p>
        <div class="price-row"><span class="price m-price"></span><span class="cur-label"></span></div>
        <div class="m-qty">
          <label class="muted">${t('modal.qty')}</label>
          <div class="qty-row">
            <button type="button" class="chip q-minus">−</button>
            <input class="input q-input" type="number" value="1" min="1" />
            <button type="button" class="chip q-plus">+</button>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn js-ask"></button>
          <button class="btn btn-ghost m-order" disabled></button>
        </div>
        <div class="pay-panel" style="display:none">
          <div class="pay-title"></div>
          <div class="pay-step">
            <span class="pay-label pay-label-1"></span>
            <div class="num-row">
              <b class="pay-num"></b>
              <button type="button" class="chip pay-copy"></button>
            </div>
          </div>
          <div class="buy-row">
            <button type="button" class="btn btn-buy js-buy-vf"></button>
            <button type="button" class="btn btn-buy js-buy-is"></button>
          </div>
          <div class="pay-step">
            <span class="pay-label pay-label-2"></span>
          </div>
          <button type="button" class="btn btn-danger js-verify"></button>
          <button type="button" class="btn btn-danger js-apphelp"></button>
          <p class="pay-warn"></p>
        </div>
        <p class="muted m-order-note"></p>
      </div>
    </div>`;
  document.body.appendChild(MODAL);
  MODAL.style.display = 'none';
  MODAL.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeModal();
    const qi = MODAL.querySelector('.q-input');
    if (e.target.classList.contains('q-minus')) qi.value = Math.max(1, parseInt(qi.value || 1) - 1);
    if (e.target.classList.contains('q-plus')) qi.value = parseInt(qi.value || 1) + 1;
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeModal());
  return MODAL;
}
function openModal(p) {
  const m = ensureModal();
  m.style.display = 'grid';
  document.body.style.overflow = 'hidden';
  const img = p.image ? `<img src="${esc(p.image)}" alt="">` : BOX_SVG;
  m.querySelector('.modal-thumb').innerHTML = img;
  m.querySelector('.cat').textContent = localize(p, 'category_ar', 'category_en');
  m.querySelector('.m-name').textContent = localize(p, 'name_ar', 'name_en');
  m.querySelector('.m-desc').textContent = localize(p, 'desc_ar', 'desc_en');
  const isDigital = Array.isArray(p.downloads) && p.downloads.length > 0;
  const isPaid = !!p.payment;
  const demoTag = m.querySelector('.m-demo');
  if (demoTag) {
    if (isPaid) {
      demoTag.textContent = t('modal.paidTag');
      demoTag.style.display = '';
    } else {
      demoTag.textContent = t('modal.demoTag');
      demoTag.style.display = isDigital ? '' : 'none';
    }
  }
  const priceEl = m.querySelector('.m-price');
  const curEl = priceEl.nextElementSibling;
  if (p.price === 0) {
    priceEl.textContent = t('products.free');
    if (curEl) curEl.textContent = '';
  } else {
    priceEl.textContent = fmtPrice(p.price);
    if (curEl) curEl.textContent = CUR;
  }
  const actions = m.querySelector('.modal-info .card-actions');
  const qtyWrap = m.querySelector('.m-qty');
  const note = m.querySelector('.m-order-note');
  const payPanel = m.querySelector('.pay-panel');
  if (isPaid) {
    // Paid digital product: files are NOT public — buy panel with green BUY + red CONFIRM.
    qtyWrap.style.display = 'none';
    actions.innerHTML = '';
    note.textContent = t('modal.receiptNote');
    payPanel.style.display = 'block';
    m.querySelector('.pay-title').textContent = t('modal.payTitle');
    m.querySelector('.pay-label-1').textContent = t('modal.payStep1');
    m.querySelector('.pay-num').textContent = p.payment.pay_number;
    m.querySelector('.pay-copy').textContent = t('modal.copyPay');
    m.querySelector('.pay-label-2').textContent = t('modal.payStep2');
    m.querySelector('.pay-warn').textContent = t('modal.payNote');
    const priceTxt = LANG === 'ar' ? `${p.price} جنيه` : `EGP ${p.price}`;
    // Two payment-method buttons side by side: each copies the pay number,
    // then tells the user which app to open to send it.
    const cop = t('modal.buyCopied');
    const wire = (sel, appKey) => {
      const b = m.querySelector(sel);
      const orig = b.textContent;
      b.onclick = () => {
        navigator.clipboard?.writeText(p.payment.pay_number).catch(() => {});
        b.textContent = cop.replace('{NUM}', p.payment.pay_number).replace('{APP}', t(appKey));
        setTimeout(() => (b.textContent = orig), 3000);
      };
    };
    m.querySelector('.js-buy-vf').textContent = t('modal.buyVf');
    wire('.js-buy-vf', 'modal.buyVf');
    m.querySelector('.js-buy-is').textContent = t('modal.buyIs');
    wire('.js-buy-is', 'modal.buyIs');
    // Red CONFIRM button: opens WhatsApp to the confirm number with product name + price.
    m.querySelector('.js-verify').textContent = t('modal.verifyBtn');
    m.querySelector('.js-verify').onclick = () => {
      const name = localize(p, 'name_ar', 'name_en');
      const msg = LANG === 'ar'
        ? `مرحبا GALLHOM 👋\nمنتج: «${name}»\nالسعر: ${priceTxt}\nدفعنا على رقم 01558855770 — مرفق إيصال الدفع، الرجاء التأكيد.`
        : `Hello GALLHOM 👋\nProduct: "${name}"\nPrice: ${priceTxt}\nWe paid to 01558855770 — receipt attached, please confirm.`;
      const num = String(p.payment.verify_number).replace(/\D/g, '');
      window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    };
    // Second red button: help — opens WhatsApp to the same confirm number with a pre-filled question.
    m.querySelector('.js-apphelp').textContent = t('modal.appHelp');
    m.querySelector('.js-apphelp').onclick = () => {
      const num = String(p.payment.verify_number).replace(/\D/g, '');
      window.open(`https://wa.me/${num}?text=${encodeURIComponent(t('modal.appHelpMsg'))}`, '_blank', 'noopener');
    };
  } else if (isDigital) {
    // Free digital product: hide quantity, one download button per file.
    // The original files stay on the server — each click serves a fresh copy.
    qtyWrap.style.display = 'none';
    note.textContent = t('modal.dlNote');
    payPanel.style.display = 'none';
    actions.innerHTML = p.downloads
      .map((d, i) => {
        const label = i === 0 ? t('modal.download') : localize(d, 'label_ar', 'label_en');
        const cls = i === 0 ? 'btn' : 'btn btn-ghost';
        return `<a class="${cls}" href="downloads/${esc(d.file)}" download="${esc(d.file)}">${esc(label)}</a>`;
      })
      .join('');
  } else {
    qtyWrap.style.display = '';
    note.textContent = t('modal.orderSoon');
    actions.innerHTML =
      '<button class="btn js-ask"></button><button class="btn btn-ghost m-order" disabled></button>';
    const ask = m.querySelector('.js-ask');
    ask.textContent = t('modal.ask');
    ask.onclick = () => {
      const qty = m.querySelector('.q-input').value || 1;
      const msg = LANG === 'ar'
        ? `مرحبا GALLHOM، مهتم بالمنتج «${localize(p, 'name_ar', 'name_en')}» (الكمية: ${qty}). عندي استفسار.`
        : `Hello GALLHOM, I am interested in "${localize(p, 'name_en', 'name_ar')}" (qty: ${qty}). I have a question.`;
      closeModal();
      openWhatsApp(msg);
    };
    m.querySelector('.m-order').textContent = t('modal.order');
  }
  renderPricesIn(m);
}
function closeModal() {
  if (!MODAL) return;
  MODAL.style.display = 'none';
  document.body.style.overflow = '';
}

/* ---------------- WhatsApp ---------------- */
function openWhatsApp(message) {
  const num = SITE?.whatsapp || '0000000000';
  const url = `https://wa.me/${String(num).replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
}

/* ---------------- Page renderers ---------------- */
function applyI18n() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.body.className = LANG === 'ar' ? 'lang-ar' : 'lang-en';
  $$('[data-i18n]').forEach((el) => {
    const v = t(el.dataset.i18n);
    if (v) el.textContent = v;
  });
  $$('.js-open').forEach((b) => {
    const p = PRODUCTS.find((x) => String(x.id) === String(b.dataset.id));
    const isDl = p && Array.isArray(p.downloads) && p.downloads.length > 0;
    const isPaid = p && !!p.payment;
    b.textContent = isPaid ? t('modal.orderPay') : isDl ? t('modal.download') : b.classList.contains('btn-ghost') ? t('modal.details') : t('modal.ask');
  });
}

function renderNavActive() {
  const page = document.body.dataset.page;
  $$('.nav-links a').forEach((a) => a.classList.toggle('active', a.dataset.nav === page));
}

function renderIndex() {
  const featured = PRODUCTS.filter((p) => p.featured !== false).slice(0, 4);
  $('#productsGrid').innerHTML = featured.length
    ? featured.map(productCard).join('')
    : `<div class="empty-state">${t('products.empty')}</div>`;
  renderPricesIn($('#productsGrid'));
  // about lead text
  const about = $$('.js-about');
  about.forEach((el) => (el.textContent = t('about.lead')));
}

function renderProducts() {
  const cats = [...new Set(PRODUCTS.map((p) => (LANG === 'ar' ? p.category_ar : p.category_en) || '').filter(Boolean))];
  const chipRow = $('#filterRow');
  chipRow.innerHTML =
    `<button class="chip active" data-cat="">${t('products.all')}</button>` +
    cats.map((c) => `<button class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  chipRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    $$('.chip', chipRow).forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    const list = PRODUCTS.filter((p) => !cat || (LANG === 'ar' ? p.category_ar : p.category_en) === cat);
  $('#productsGrid').innerHTML = list.length ? list.map(productCard).join('') : `<div class="empty-state">${t('products.empty')}</div>`;
    renderPricesIn($('#productsGrid'));
  });
  $('#productsGrid').innerHTML = PRODUCTS.map(productCard).join('') || `<div class="empty-state">${t('products.empty')}</div>`;
  renderPricesIn($('#productsGrid'));
}

function renderContact() {
  const sel = $('#productSelect');
  if (sel) {
    sel.innerHTML =
      `<option value="">—</option>` +
      PRODUCTS.map((p) => `<option value="${esc(localize(p, 'name_ar', 'name_en'))}">${esc(localize(p, 'name_ar', 'name_en'))}</option>`).join('');
  }
  $('#askForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const name = (f.get('name') || '').trim();
    const phone = (f.get('phone') || '').trim();
    const subject = (f.get('subject') || '').trim();
    const product = (f.get('product') || '').trim();
    const msg = (f.get('message') || '').trim();
    if (!name || !phone || !msg) {
      $('#askNote').textContent = t('form.required');
      $('#askNote').classList.add('show');
      return;
    }
    const lines = LANG === 'ar'
      ? [`مرحبا GALLHOM 👋`, `الاسم: ${name}`, `التليفون: ${phone}`, subject ? `الموضوع: ${subject}` : '', product ? `المنتج: ${product}` : '', msg].filter(Boolean)
      : [`Hello GALLHOM 👋`, `Name: ${name}`, `Phone: ${phone}`, subject ? `Subject: ${subject}` : '', product ? `Product: ${product}` : '', msg].filter(Boolean);
    openWhatsApp(lines.join('\n'));
    $('#askNote').textContent = t('form.sent');
    $('#askNote').classList.add('show');
    e.target.reset();
  });
}

function renderBlog() {
  const list = POSTS.map((p) => {
    const img = p.image ? `<img src="${esc(p.image)}" alt="">` : `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16"/></svg>`;
    return `
    <a class="post-card" href="post.html?id=${esc(p.id)}">
      <div class="p-thumb">${img}</div>
      <div>
        <div class="post-meta">${esc(p.date || '')} · GALLHOM</div>
        <h3>${esc(localize(p, 'title_ar', 'title_en'))}</h3>
        <p class="excerpt">${esc(localize(p, 'excerpt_ar', 'excerpt_en'))}</p>
      </div>
    </a>`;
  }).join('');
  $('#postList').innerHTML = list || `<div class="empty-state">${t('blog.empty')}</div>`;
}

function renderPost() {
  const id = new URLSearchParams(location.search).get('id');
  const p = POSTS.find((x) => String(x.id) === id) || POSTS[0];
  if (!p) { location.replace('blog.html'); return; }
  const body = (LANG === 'ar' ? p.body_ar : p.body_en) || (LANG === 'ar' ? p.body_en : p.body_ar) || '';
  $('#postTitle').textContent = localize(p, 'title_ar', 'title_en');
  $('#postMeta').textContent = `${p.date || ''} · GALLHOM`;
  $('#postBody').innerHTML = body
    .split(/\n{2,}/)
    .map((blk) => {
      blk = blk.trim();
      if (!blk) return '';
      if (blk.startsWith('## ')) return `<h2>${esc(blk.slice(3))}</h2>`;
      if (blk.startsWith('### ')) return `<h3>${esc(blk.slice(4))}</h3>`;
      return `<p>${esc(blk.replace(/\n/g, ' '))}</p>`;
    })
    .join('');
  const cover = $('#postCover');
  if (cover) cover.innerHTML = p.image ? `<img src="${esc(p.image)}" alt="">` : '';
}

function renderPolicies() {
  const faq = [
    {
      q: { ar: 'إزاي أتأكد إن المنتج متاح؟', en: 'How do I check if a product is in stock?' },
      a: { ar: 'اضغط على «اسأل» في صفحة المنتج وابعتلنا على واتساب — هنفيدك بالتحديد عن التوفر والشحن.', en: 'Tap “Ask” on the product page and send us a WhatsApp message — we will confirm availability and delivery.' },
    },
    {
      q: { ar: 'شحنكم لحد أي دول؟', en: 'Which countries do you ship to?' },
      a: { ar: 'مصر والخليج والعديد من الدول عالميًا. التأكيد حسب منطقتك على واتساب.', en: 'Egypt, the Gulf, and many countries worldwide. Confirmation for your region is on WhatsApp.' },
    },
    {
      q: { ar: 'هل ممكن أرجّع منتج؟', en: 'Can I return a product?' },
      a: { ar: 'نعم، خلال 14 يوم لو فيه عيب مصنعي. اعملنا على واتساب مع صور القطعة.', en: 'Yes, within 14 days if there is a manufacturing defect. Message us on WhatsApp with photos of the item.' },
    },
    {
      q: { ar: 'متى هتتفعّل الدفع الإلكتروني؟', en: 'When will online payment be available?' },
      a: { ar: 'القريب. الفورم الحالي معطّل مؤقتًا وكل الطلبات تمرّ عبر واتساب، والبوابة الإلكترونية جاية.', en: 'Soon. The current form is temporarily disabled, all orders go through WhatsApp, and the online gateway is on the way.' },
    },
  ];
  const list = $('#faqList');
  if (list) {
    list.innerHTML = faq
      .map(
        (f) => `<div class="faq-item">
          <button class="faq-q">${esc(f.q[LANG] || f.q.en)}</button>
          <div class="faq-a"><div>${esc(f.a[LANG] || f.a.en)}</div></div>
        </div>`
      )
      .join('');
  }
}

function renderAbout() {
  $$('.js-about-p1').forEach((el) => (el.textContent = t('about.p1')));
  $$('.js-about-p2').forEach((el) => (el.textContent = t('about.p2')));
}

/* ---------------- Boot ---------------- */
async function loadContent() {
  const get = async (path, fallback) => {
    try {
      const r = await fetch(path);
      return r.ok ? await r.json() : fallback;
    } catch (e) {
      return fallback;
    }
  };
  SITE = await get('content/site.json', {});
  PRODUCTS = await get('content/products.json', []);
  POSTS = await get('content/posts.json', []);
}

function bindControls() {
  // mobile menu
  const mb = $('.menu-btn');
  mb?.addEventListener('click', () => $('.nav-links').classList.toggle('open'));

  // language toggle
  const langBtn = $('#langToggle');
  langBtn.textContent = LANG === 'ar' ? 'EN' : 'ع';
  langBtn.addEventListener('click', () => {
    LANG = LANG === 'ar' ? 'en' : 'ar';
    LS.set('gallhom_lang', LANG);
    location.reload();
  });

  // currency switcher
  const curSel = $('#curSwitch');
  if (curSel) {
    curSel.innerHTML = ['EGP', 'SAR', 'USD']
      .map((c) => `<button type="button" class="chip ${c === CUR ? 'active' : ''}" data-cur="${c}">${c}</button>`)
      .join('');
    curSel.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      CUR = b.dataset.cur;
      LS.set('gallhom_cur', CUR);
      location.reload();
    });
  }

  // product cards → modal
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.js-open');
    if (!openBtn) return;
    const card = openBtn.closest('.card');
    const p = PRODUCTS.find((x) => String(x.id) === String(openBtn.dataset.id));
    if (p) openModal(p);
  });

  // footer email + socials
  $$('.js-email').forEach((el) => (el.textContent = SITE?.email || '—'));
  const ig = $('.js-social-instagram');
  if (ig && SITE?.socials?.instagram) ig.href = SITE.socials.instagram;
  const fb = $('.js-social-facebook');
  if (fb && SITE?.socials?.facebook) fb.href = SITE.socials.facebook;

  // whatsapp float
  $$('.js-wa-float').forEach((el) => {
    el.addEventListener('click', () =>
      openWhatsApp(LANG === 'ar' ? 'مرحبا GALLHOM، عندي استفسار 😊' : 'Hello GALLHOM, I have a question 😊'));
  });

  // 3D tilt on the brand mark (desktop + motion allowed only)
  const mark = $('.brand-mark');
  const hero = $('.hero');
  const fine = matchMedia('(pointer: fine)').matches;
  const noReduce = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (mark && hero && fine && noReduce) {
    let raf = 0, tx = 0, ty = 0;
    const apply = () => {
      raf = 0;
      mark.style.transform = `rotateX(${-ty}deg) rotateY(${tx}deg)`;
    };
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 14;   // ±7deg Y
      ty = ((e.clientY - r.top) / r.height - 0.5) * 10;    // ±5deg X
      if (!raf) raf = requestAnimationFrame(apply);
    });
    hero.addEventListener('mouseleave', () => {
      mark.style.transition = 'transform 0.6s ease';
      mark.style.transform = 'rotateX(0) rotateY(0)';
      setTimeout(() => (mark.style.transition = 'transform 0.15s ease-out'), 600);
    });
  }

  // FAQ accordion (delegated — items render after this)
  document.addEventListener('click', (e) => {
    const q = e.target.closest('.faq-q');
    if (q) q.parentElement.classList.toggle('open');
  });
}

(async function main() {
  await loadContent();
  applyI18n();
  renderNavActive();
  bindControls();
  document.addEventListener('visibilitychange', () =>
    document.body.classList.toggle('paused', document.hidden));
  const page = document.body.dataset.page;
  ({
    home: renderIndex,
    products: renderProducts,
    contact: renderContact,
    blog: renderBlog,
    post: renderPost,
    about: renderAbout,
    policies: renderPolicies,
  }[page] || (() => {}))();
})();
