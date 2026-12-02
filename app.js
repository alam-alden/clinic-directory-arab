/* Clinic directory, Arab countries. Static site, no build step.
 * Data: data/countries.json (index) + data/<cc>.json (one file per country).
 * Routes: #/  |  #/c/<cc>  |  #/c/<cc>/<slug>  |  #/join
 * d.real  = facilities taken from the facility's own official contact page (source URL stored).
 * d.clinics = invented SAMPLE clinics (Egypt only, flagged demo:true).
 * Never add an entry without a source URL read from an official page.
 * Join form posts to Web3Forms; the access key is public by design and the
 * destination email lives in the Web3Forms account, not in this file. */

var FORM_KEY = '8169150d-bd31-4844-a226-1fa0f63580bf';

var T = {
  ar: {
    title: 'دليل العيادات', pick: 'اختر دولتك',
    lede: 'دليل للمستشفيات والعيادات في الدول العربية الاثنتين والعشرين. القوائم من الصفحات الرسمية للمنشآت نفسها، ورابط المصدر ظاهر مع كل منشأة.',
    warnT: 'مصدر البيانات', warn: 'البيانات العامة (الاسم والعنوان والهاتف) مأخوذة من صفحة التواصل الرسمية لكل منشأة وقت الجمع. للمنشأة أن تطلب تصحيح بياناتها أو إزالتها في أي وقت. الدول المكتوب عليها «قريبًا» لا تحتوي بيانات بعد.',
    sourceL: 'المصدر الرسمي', checked: 'تم الاطلاع', real: 'منشآت', realH: 'منشآت من مصادرها الرسمية', sampleH: 'عيادات تجريبية (وهمية)',
    sampleWarn: 'هذه العيادات نماذج وهمية للعرض فقط وليست حقيقية.', corr: 'طلب تصحيح أو إزالة', nfac: function (n) { return n + ' منشأة'; },
    joinT: 'أضف عيادتك مجانًا', joinLede: 'املأ بيانات عيادتك وستصلنا مباشرة. لا تظهر قبل أن نراجعها ونتأكد منها معك.',
    fName: 'اسم العيادة', fType: 'النوع (مثال: أسنان، جلدية)', fCountry: 'الدولة', fCity: 'المدينة', fAddr: 'العنوان', fPhone: 'الهاتف', fEmail: 'البريد الإلكتروني',
    fWeb: 'الموقع الرسمي (إن وجد)', fPrices: 'الأسعار (سطر لكل خدمة)', fConsent: 'أوافق على إدراج هذه العيادة بالبيانات أعلاه في الدليل، ويمكنني طلب إزالتها في أي وقت.',
    send: 'أرسل', sending: 'جارٍ الإرسال...', sentOk: 'تم الإرسال. سنراجع بياناتك ونتواصل معك.', sentFail: 'لم يُرسل الطلب. حاول مرة أخرى بعد قليل.', missing: 'أكمل: الاسم، الدولة، العنوان، وسيلة تواصل، والموافقة.',
    coming: 'قريبًا', demo: 'بيانات تجريبية', live: 'متاح', n0: 'لا توجد عيادات بعد',
    comingBody: 'لا توجد منشآت موثّقة لهذه الدولة بعد. لن نعرض أي منشأة قبل التحقق من بياناتها من مصدر رسمي.',
    back: '\u2192 كل الدول', backC: '\u2192 العيادات', area: 'منطقتك', km: 'كم من', sample: 'نموذج تجريبي',
    addr: 'العنوان', phone: 'الهاتف', email: 'البريد الإلكتروني', prices: 'قائمة الأسعار',
    priceNote: 'أسعار تجريبية. في الدليل الحقيقي تؤكدها العيادة بنفسها.', call: 'اتصال', mail: 'بريد إلكتروني',
    own: 'هل تملك عيادة؟', ownBody: 'الإدراج مجاني ولا يظهر شيء قبل التحقق منه معك.',
    foot: 'لا يُحجز شيء من هذه الصفحة.', other: 'English', otherCode: 'en',
    count: function (n) { return n + ' عيادات تجريبية'; }
  },
  en: {
    title: 'Clinic Directory', pick: 'Choose your country',
    lede: 'A directory of hospitals and clinics in the 22 Arab League countries. Listings come from each facility\'s own official page, and the source link is shown with each one.',
    warnT: 'Where the data comes from', warn: 'Public details (name, address, phone) come from each facility\'s own official contact page at the time of collection. A facility can ask for its details to be corrected or removed at any time. Countries marked "coming soon" have no data yet.',
    sourceL: 'Official source', checked: 'Checked', real: 'facilities', realH: 'Facilities from their official sources', sampleH: 'Sample clinics (invented)',
    sampleWarn: 'These clinics are invented samples for demonstration. They are not real.', corr: 'Request a correction or removal', nfac: function (n) { return n + (n === 1 ? ' facility' : ' facilities'); },
    joinT: 'List your clinic for free', joinLede: 'Fill in your clinic details and they reach us directly. Nothing is shown before we review it and confirm with you.',
    fName: 'Clinic name', fType: 'Type (e.g. dental, dermatology)', fCountry: 'Country', fCity: 'City', fAddr: 'Address', fPhone: 'Phone', fEmail: 'Email',
    fWeb: 'Official website (if any)', fPrices: 'Prices (one service per line)', fConsent: 'I agree to list this clinic with the details above in the directory, and I can ask for removal at any time.',
    send: 'Send', sending: 'Sending...', sentOk: 'Sent. We will review your details and get back to you.', sentFail: 'The request was not sent. Please try again shortly.', missing: 'Please complete: name, country, address, a contact, and consent.',
    coming: 'Coming soon', demo: 'Sample data', live: 'Live', n0: 'No clinics yet',
    comingBody: 'There are no verified facilities for this country yet. Nothing is shown until its details are checked against an official source.',
    back: '\u2190 All countries', backC: '\u2190 Clinics', area: 'Your area', km: 'km from', sample: 'Sample',
    addr: 'Address', phone: 'Phone', email: 'Email', prices: 'Price list',
    priceNote: 'Sample prices. In the real directory each clinic confirms its own.', call: 'Call', mail: 'Email',
    own: 'Own a clinic?', ownBody: 'Listing is free and nothing appears before it is verified with you.',
    foot: 'Nothing is booked from this page.', other: 'العربية', otherCode: 'ar',
    count: function (n) { return n + ' sample clinics'; }
  }
};

var lang = (function () {
  var q = /[?&]lang=(ar|en)/.exec(location.search);
  var s = null; try { s = localStorage.getItem('lang'); } catch (e) {}
  return q ? q[1] : (s === 'en' || s === 'ar') ? s : 'ar';
})();
var state = { area: 0 };
var cache = {};
var countries = null;

function t(k) { return T[lang][k]; }
function L(o) { return o && typeof o === 'object' ? o[lang] : o; }
function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function telNum(v) { return String(v).replace(/[^0-9+]/g, ''); }
function callout(title, body) { return '<div class="callout warn"><h3>' + esc(title) + '</h3><p>' + esc(body) + '</p></div>'; }
function statusLabel(s) { return s === 'demo' ? t('demo') : s === 'live' ? t('live') : t('coming'); }
function langBar() { return '<div class="langbar"><button type="button" class="lang-btn" data-lang="' + t('otherCode') + '">' + t('other') + '</button></div>'; }

function load(url) {
  if (!cache[url]) cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.json(); });
  return cache[url];
}

function homeView() {
  return langBar() + '<h1>' + t('title') + '</h1><p class="lede">' + t('lede') + '</p>' + callout(t('warnT'), t('warn')) +
    '<h2>' + t('pick') + '</h2><div class="cgrid">' + countries.map(function (c) {
      var stat = c.real ? t('nfac')(c.real) : t('coming');
      return '<button type="button" class="ccard' + (c.real ? '' : ' is-coming') + '" data-go="#/c/' + c.code.toLowerCase() + '">' +
        '<span class="cname">' + esc(L(c.name)) + '</span><span class="cstat">' + stat + '</span></button>';
    }).join('') + '</div>' +
    '<button type="button" class="btn" data-go="#/join">' + t('joinT') + '</button><p class="closing">' + t('foot') + '</p>';
}

function realCard(d, c) {
  return '<div class="cell"><button type="button" class="card" data-go="#/c/' + d.code.toLowerCase() + '/' + esc(c.slug) + '">' +
    '<span class="card-type">' + esc(L(c.type)) + ' \u00b7 ' + esc(L(c.city)) + '</span>' +
    '<span class="card-name">' + esc(L(c.name)) + '</span>' +
    '<span class="card-distance"><bdi>' + esc(c.phone) + '</bdi></span></button></div>';
}

function countryView(d) {
  var real = d.real || [];
  var head = langBar() + '<button type="button" class="back" data-go="#/">' + t('back') + '</button><h1>' + esc(L(d.name)) + '</h1>' +
    '<p class="fact">' + (real.length ? t('nfac')(real.length) : t('coming')) + '</p>';
  var body = '';
  if (!real.length && !d.clinics.length) body += callout(t('coming'), t('comingBody'));
  if (real.length) body += callout(t('warnT'), t('warn')) + '<h2>' + t('realH') + '</h2><div class="grid">' + real.map(function (c) { return realCard(d, c); }).join('') + '</div>';
  if (d.clinics.length) {
    var a = state.area, areas = d.areas || [];
    var list = d.clinics.slice().sort(function (x, y) { return x.distances[a] - y.distances[a]; });
    body += '<h2>' + t('sampleH') + '</h2>' + callout(t('sample'), t('sampleWarn')) + '<div class="chips">' + areas.map(function (ar, i) {
      return '<button type="button" class="chip" data-area="' + i + '" aria-pressed="' + (i === a) + '">' + esc(L(ar)) + '</button>';
    }).join('') + '</div><div class="grid">' + list.map(function (c) {
      return '<div class="cell"><button type="button" class="card" data-go="#/c/' + d.code.toLowerCase() + '/' + esc(c.slug) + '">' +
        '<span class="trust">' + t('sample') + '</span><span class="card-type">' + esc(L(c.type)) + '</span>' +
        '<span class="card-name">' + esc(L(c.name)) + '</span>' +
        '<span class="card-distance"><bdi>' + c.distances[a].toFixed(1) + '</bdi> ' + t('km') + ' ' + esc(L(areas[a])) + '</span></button></div>';
    }).join('') + '</div>';
  }
  return head + body + '<h2>' + t('own') + '</h2><p>' + t('ownBody') + '</p><button type="button" class="btn" data-go="#/join">' + t('joinT') + '</button><p class="closing">' + t('foot') + '</p>';
}

function factsList(rows) {
  return '<dl class="facts">' + rows.map(function (r) {
    return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>';
  }).join('') + '</dl>';
}

function realView(d, c) {
  return langBar() + '<button type="button" class="back" data-go="#/c/' + d.code.toLowerCase() + '">' + t('backC') + '</button>' +
    '<p class="group-label">' + esc(L(c.type)) + ' \u00b7 ' + esc(L(c.city)) + '</p><h1>' + esc(L(c.name)) + '</h1>' +
    factsList([[t('addr'), '<bdi>' + esc(c.address) + '</bdi>'], [t('phone'), '<bdi>' + esc(c.phone) + '</bdi>'],
      [t('sourceL'), '<a href="' + esc(c.source) + '" rel="noopener" target="_blank"><bdi>' + esc(c.source.replace(/^https?:\/\//, '')) + '</bdi></a>'],
      [t('checked'), '<bdi>' + esc(c.verified) + '</bdi>']]) +
    '<div class="cta"><a class="btn secondary" href="tel:' + esc(telNum((/\+?\d[\d ]{6,}/.exec(c.phone) || [c.phone])[0])) + '">' + t('call') + '</a>' +
    '<button type="button" class="btn secondary" data-go="#/join">' + t('corr') + '</button></div>' +
    '<p class="closing">' + t('foot') + '</p>';
}

function sampleView(d, c) {
  var cur = d.currency ? L(d.currency) : '';
  return langBar() + '<button type="button" class="back" data-go="#/c/' + d.code.toLowerCase() + '">' + t('backC') + '</button>' +
    '<p class="group-label">' + esc(L(c.type)) + '</p><h1>' + esc(L(c.name)) + '</h1><p class="fact">' + t('sample') + '</p>' +
    callout(t('sample'), t('sampleWarn')) + '<p class="lede">' + esc(L(c.blurb)) + '</p>' +
    factsList([[t('addr'), '<bdi>' + esc(L(c.address)) + '</bdi>'], [t('phone'), '<bdi>' + esc(c.phone) + '</bdi>'], [t('email'), '<bdi>' + esc(c.email) + '</bdi>']]) +
    '<h2>' + t('prices') + '</h2><div class="rows">' + c.prices.map(function (p) {
      var price = String(p.price).replace(/^from /, lang === 'ar' ? 'من ' : 'from ');
      return '<div class="row"><span>' + esc(L(p.service)) + '</span><span><bdi>' + esc(price) + ' ' + esc(cur) + '</bdi></span></div>';
    }).join('') + '</div><p class="caption">' + t('priceNote') + '</p><p class="closing">' + t('foot') + '</p>';
}

function fld(name, label, type, extra) {
  return '<label class="field"><span>' + esc(label) + '</span><input name="' + name + '" type="' + (type || 'text') + '"' + (extra || '') + '></label>';
}

function joinView() {
  return langBar() + '<button type="button" class="back" data-go="#/">' + t('back') + '</button><h1>' + t('joinT') + '</h1><p class="lede">' + t('joinLede') + '</p>' +
    '<form class="form" id="join-form" novalidate>' +
    fld('name', t('fName')) + fld('type', t('fType')) +
    '<label class="field"><span>' + t('fCountry') + '</span><select name="country">' + countries.map(function (c) { return '<option value="' + esc(c.name.en) + '">' + esc(L(c.name)) + '</option>'; }).join('') + '</select></label>' +
    fld('city', t('fCity')) + fld('address', t('fAddr')) + fld('phone', t('fPhone'), 'tel') + fld('email', t('fEmail'), 'email') + fld('website', t('fWeb'), 'url') +
    '<label class="field"><span>' + t('fPrices') + '</span><textarea name="prices" rows="4"></textarea></label>' +
    '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">' +
    '<label class="consent"><input type="checkbox" name="consent"><span>' + t('fConsent') + '</span></label>' +
    '<div id="join-msg" role="status"></div>' +
    '<button type="submit" class="btn" id="join-send">' + t('send') + '</button></form><p class="closing">' + t('foot') + '</p>';
}

function route() {
  var app = document.getElementById('app');
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title') + ' | ' + (lang === 'ar' ? 'الدول العربية' : 'Arab countries');
  var h = location.hash || '';
  var m = /^#\/c\/([a-z]{2})(?:\/([\w-]+))?$/.exec(h);
  load('data/countries.json').then(function (idx) {
    countries = idx;
    if (h === '#/join') { app.innerHTML = joinView(); return; }
    if (!m) { app.innerHTML = homeView(); return; }
    return load('data/' + m[1] + '.json').then(function (d) {
      var r = m[2] && (d.real || []).filter(function (x) { return x.slug === m[2]; })[0];
      var s = m[2] && d.clinics.filter(function (x) { return x.slug === m[2]; })[0];
      app.innerHTML = r ? realView(d, r) : s ? sampleView(d, s) : countryView(d);
    });
  }).catch(function () { app.innerHTML = '<p>' + (lang === 'ar' ? 'تعذر تحميل البيانات.' : 'Could not load the data.') + '</p>'; });
}

document.addEventListener('submit', function (e) {
  if (e.target.id !== 'join-form') return;
  e.preventDefault();
  var f = e.target, msg = document.getElementById('join-msg'), btn = document.getElementById('join-send');
  var v = function (n) { return (f.elements[n].value || '').trim(); };
  if (!v('name') || !v('address') || !(v('phone') || v('email')) || !f.elements.consent.checked) { msg.className = 'callout warn'; msg.textContent = t('missing'); return; }
  btn.disabled = true; msg.className = ''; msg.textContent = t('sending');
  var body = { access_key: FORM_KEY, subject: 'New clinic listing request: ' + v('name'), from_name: 'Clinic directory',
    name: v('name'), type: v('type'), country: v('country'), city: v('city'), address: v('address'), phone: v('phone'), email: v('email'),
    website: v('website'), prices: v('prices'), consent: 'yes', page_language: lang, botcheck: f.elements.botcheck.checked ? 'on' : '' };
  fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (j && j.success) { f.reset(); msg.className = 'callout'; msg.textContent = t('sentOk'); }
      else { msg.className = 'callout warn'; msg.textContent = t('sentFail'); }
    })
    .catch(function () { msg.className = 'callout warn'; msg.textContent = t('sentFail'); })
    .then(function () { btn.disabled = false; });
});

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-go], [data-lang], [data-area]');
  if (!el) return;
  if (el.hasAttribute('data-lang')) {
    lang = el.getAttribute('data-lang');
    try { localStorage.setItem('lang', lang); } catch (x) {}
    route(); return;
  }
  if (el.hasAttribute('data-area')) { state.area = +el.getAttribute('data-area'); route(); return; }
  var h = el.getAttribute('data-go');
  if (location.hash === h) route(); else location.hash = h;
});
window.addEventListener('hashchange', function () { route(); window.scrollTo(0, 0); });
route();
