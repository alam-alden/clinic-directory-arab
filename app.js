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
    back2: 'رجوع', done: 'تم', segList: 'قائمة', segMap: 'الخريطة', segSample: 'تجريبي', countriesH: 'الدول', allCountries: 'كل الدول',
    expand: 'افتح الخريطة', close: 'إغلاق', useLoc: 'استخدم موقعي', allT: 'كل المنشآت، الأقرب أولًا', zoomHint: 'قرّب الخريطة لترى التفاصيل.', phoneL: 'الهاتف',
    searchPh: 'ابحث عن دولة أو مدينة أو منشأة', mapNote: 'الدبابيس بمستوى المدينة تقريبًا، وليست موقع المبنى بدقة.', locating: 'جارٍ تحديد موقعك...',
    following: 'الخريطة تتبع موقعك.', denied: 'لم يتم تحديد موقعك، فالخريطة تعرض كل الدول. يمكنك البحث بالاسم.', recenter: 'ارجع لموقعي', nearT: 'الأقرب إليك (تقريبي، بمستوى المدينة)',
    cityT: 'منشآت في', approxKm: 'تقريبًا', noMatch: 'لا نتائج', kCountry: 'دولة', kCity: 'مدينة', kFac: 'منشأة', facHere: 'منشأة هنا',
    sourceL: 'المصدر الرسمي', checked: 'تم الاطلاع', real: 'منشآت', realH: 'منشآت من مصادرها الرسمية', sampleH: 'عيادات تجريبية (وهمية)',
    sampleWarn: 'هذه العيادات نماذج وهمية للعرض فقط وليست حقيقية.', corr: 'طلب تصحيح أو إزالة', nfac: function (n) { return n + ' منشأة'; },
    joinT: 'سجّل عيادتك', joinLede: 'املأ بيانات عيادتك وستصلنا مباشرة. لا تظهر قبل أن نراجعها ونتأكد منها معك.',
    fName: 'اسم العيادة', fType: 'النوع', fCountry: 'الدولة', fCity: 'المدينة', fHood: 'الحي والمنطقة (مثال: الخرطوم، أركويت، مربع 63)', fServ: 'الخدمات (افصل بينها بفاصلة)', fRegion: 'المنطقة', regGov: 'المحافظات', regArea: 'مناطق القاهرة الكبرى', regPick: 'اختر المنطقة', regionL: 'المنطقة', fAddr: 'العنوان', fPhone: 'الهاتف', fEmail: 'البريد الإلكتروني',
    fWeb: 'الموقع الرسمي (إن وجد)', fPrices: 'الأسعار، سطر لكل خدمة', fConsent: 'أوافق على إدراج هذه العيادة بالبيانات أعلاه في الدليل، ويمكنني طلب إزالتها في أي وقت.',
    send: 'أرسل', sending: 'جارٍ الإرسال...', sentOk: 'تم الإرسال. سنراجع بياناتك ونتواصل معك.', sentFail: 'لم يُرسل الطلب. حاول مرة أخرى بعد قليل.', missing: 'أكمل: الاسم، الدولة، العنوان، وسيلة تواصل، والموافقة.',
    coming: 'قريبًا', demo: 'بيانات تجريبية', live: 'متاح', n0: 'لا توجد عيادات بعد',
    comingBody: 'لا توجد منشآت موثّقة لهذه الدولة بعد. لن نعرض أي منشأة قبل التحقق من بياناتها من مصدر رسمي.',
    back: '\u2192 كل الدول', backC: '\u2192 العيادات', area: 'منطقتك', km: 'كم من', sample: 'نموذج تجريبي',
    addr: 'العنوان', phone: 'الهاتف', email: 'البريد الإلكتروني', prices: 'قائمة الأسعار',
    priceNote: 'أسعار تجريبية. في الدليل الحقيقي تؤكدها العيادة بنفسها.', bkSent: 'فُتح واتساب برسالة جاهزة. الطلب لا يصل للعيادة إلا بعد أن ترسله أنت، ويبقى طلبًا حتى ترد العيادة.', bkName: 'اسمك', bkPhone: 'رقم هاتفك', bkH: 'طلب حجز', bkReq: 'هذا طلب وليس حجزًا مؤكدًا', bkNote: 'العيادة ستؤكد الموعد أو ترفضه بنفسها. لا نملك جدول مواعيدها ولا نحفظ بياناتك.', bkDay: 'اليوم', bkTime: 'الوقت', bkSend: 'أرسل طلب الحجز', bkMissing: 'اختر اليوم والوقت واكتب اسمك ورقمك.', bkFoot: 'يفتح واتساب برسالة جاهزة تعدّلها وترسلها بنفسك من هاتفك. إن لم يكن هذا الرقم على واتساب فاتصل بالعيادة.', bkCallOnly: 'هذا الرقم محلي ولا يعمل على واتساب من خارج البلد. اتصل بالعيادة لطلب الموعد.', cSearch: 'ابحث عن منشأة أو مدينة', located: 'تم تحديد موقعك (النقطة الزرقاء).', call: 'اتصال', wa: 'واتساب', mail: 'بريد إلكتروني',
    own: 'هل تملك عيادة؟', ownBody: 'الإدراج مجاني ولا يظهر شيء قبل التحقق منه معك.',
    foot: 'لا يُحجز شيء من هذه الصفحة.', other: 'English', otherCode: 'en',
    count: function (n) { return n + ' عيادات تجريبية'; }
  },
  en: {
    title: 'Clinic Directory', pick: 'Choose your country',
    lede: 'A directory of hospitals and clinics in the 22 Arab League countries. Listings come from each facility\'s own official page, and the source link is shown with each one.',
    warnT: 'Where the data comes from', warn: 'Public details (name, address, phone) come from each facility\'s own official contact page at the time of collection. A facility can ask for its details to be corrected or removed at any time. Countries marked "coming soon" have no data yet.',
    back2: 'Back', done: 'Done', segList: 'List', segMap: 'Map', segSample: 'Sample', countriesH: 'Countries', allCountries: 'All countries',
    expand: 'Open map', close: 'Close', useLoc: 'Use my location', allT: 'All facilities, nearest first', zoomHint: 'Zoom in to see details.', phoneL: 'Phone',
    searchPh: 'Search a country, city or facility', mapNote: 'Pins are approximate, at city level. They are not the exact building.', locating: 'Finding your location...',
    following: 'The map follows your location.', denied: 'Your location is not available, so the map shows all countries. You can search by name.', recenter: 'Back to my location', nearT: 'Closest to you (approximate, city level)',
    cityT: 'Facilities in', approxKm: 'approx.', noMatch: 'No matches', kCountry: 'Country', kCity: 'City', kFac: 'Facility', facHere: 'facilities here',
    sourceL: 'Official source', checked: 'Checked', real: 'facilities', realH: 'Facilities from their official sources', sampleH: 'Sample clinics (invented)',
    sampleWarn: 'These clinics are invented samples for demonstration. They are not real.', corr: 'Request a correction or removal', nfac: function (n) { return n + (n === 1 ? ' facility' : ' facilities'); },
    joinT: 'List your clinic for free', joinLede: 'Fill in your clinic details and they reach us directly. Nothing is shown before we review it and confirm with you.',
    fName: 'Clinic name', fType: 'Type', fCountry: 'Country', fCity: 'City', fHood: 'Area and neighbourhood (e.g. Khartoum, Arkoit, square 63)', fServ: 'Services (separate with commas)', fRegion: 'Region', regGov: 'Governorates', regArea: 'Greater Cairo areas', regPick: 'Choose a region', regionL: 'Region', fAddr: 'Address', fPhone: 'Phone', fEmail: 'Email',
    fWeb: 'Official website (if any)', fPrices: 'Prices (one service per line)', fConsent: 'I agree to list this clinic with the details above in the directory, and I can ask for removal at any time.',
    send: 'Send', sending: 'Sending...', sentOk: 'Sent. We will review your details and get back to you.', sentFail: 'The request was not sent. Please try again shortly.', missing: 'Please complete: name, country, address, a contact, and consent.',
    coming: 'Coming soon', demo: 'Sample data', live: 'Live', n0: 'No clinics yet',
    comingBody: 'There are no verified facilities for this country yet. Nothing is shown until its details are checked against an official source.',
    back: '\u2190 All countries', backC: '\u2190 Clinics', area: 'Your area', km: 'km from', sample: 'Sample',
    addr: 'Address', phone: 'Phone', email: 'Email', prices: 'Price list',
    priceNote: 'Sample prices. In the real directory each clinic confirms its own.', bkSent: 'WhatsApp opened with a ready message. The clinic only gets it once you press send, and it stays a request until the clinic replies.', bkName: 'Your name', bkPhone: 'Your phone', bkH: 'Request an appointment', bkReq: 'This is a request, not a confirmed booking', bkNote: 'The clinic itself will confirm or decline the time. We do not have its calendar and we do not store your details.', bkDay: 'Day', bkTime: 'Time', bkSend: 'Send booking request', bkMissing: 'Pick a day and time and enter your name and number.', bkFoot: 'This opens WhatsApp with a ready message that you edit and send yourself. If the number is not on WhatsApp, call the clinic.', bkCallOnly: 'This is a local number without a country code, so WhatsApp cannot open it. Call the clinic to ask for a time.', cSearch: 'Search a facility or city', located: 'Your location is the blue dot.', call: 'Call', wa: 'WhatsApp', mail: 'Email',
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
var state = { area: 0, seg: 'list' };
var cache = {};
var countries = null;

function t(k) { return T[lang][k]; }
function loc(o) { return o && typeof o === 'object' ? o[lang] : o; }
function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function telNum(v) { return String(v).replace(/[^0-9+]/g, ''); }
function callout(title, body) { return '<div class="note"><strong>' + esc(title) + '</strong><p>' + esc(body) + '</p></div>'; }
function statusLabel(s) { return s === 'demo' ? t('demo') : s === 'live' ? t('live') : t('coming'); }
function langBar() { return '<div class="langbar"><button type="button" class="lang-btn" data-lang="' + t('otherCode') + '">' + t('other') + '</button></div>'; }

function load(url) {
  if (!cache[url]) cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.json(); });
  return cache[url];
}


/* ---------- iOS-style views ---------- */

var navDepth = 0;
var sheetOpen = false;

function navbar(opts) {
  var back = opts.back ? '<button type="button" class="nav-back" data-back="' + esc(opts.back) + '"><span class="chev back"></span>' + esc(opts.backLabel || t('back2')) + '</button>' : '<span></span>';
  return '<header class="navbar" id="navbar">' + back + '<span class="nav-title" id="nav-title">' + esc(opts.title) + '</span>' +
    '<button type="button" class="nav-act" data-lang="' + t('otherCode') + '">' + t('other') + '</button></header>' +
    '<h1 class="large-title" id="large-title">' + esc(opts.title) + '</h1>';
}

function homeView() {
  return navbar({ title: t('title') }) + '<p class="lede">' + t('lede') + '</p>' +
    '<div class="search"><span class="search-ico"></span><input type="search" id="q" placeholder="' + esc(t('searchPh')) + '" autocomplete="off" autocorrect="off" aria-label="' + esc(t('searchPh')) + '"><ul id="sugg" class="sugg" hidden></ul></div>' +
    '<div class="mapwrap" id="mapwrap"><div id="map" class="map" dir="ltr"></div><button type="button" class="map-tap" id="map-tap" aria-label="' + esc(t('expand')) + '"><span>' + t('expand') + '</span></button><button type="button" class="map-close" id="map-close" hidden>' + t('done') + '</button></div>' +
    '<p class="foot"><span id="map-status"></span> <button type="button" class="pill" id="use-loc">' + t('useLoc') + '</button><br>' + t('mapNote') + '</p>' +
    '<div id="nearby"></div>' +
    '<h2 class="sect">' + t('countriesH') + '</h2><div class="cgrid">' + countries.map(function (c) {
      return '<a class="pkg' + (c.real ? '' : ' dim') + '" href="#/c/' + c.code.toLowerCase() + '"><span class="cover"><span class="word" aria-hidden="true">' + c.code.toUpperCase() + '</span></span>' +
        '<span class="pbody"><span class="ptitle">' + esc(loc(c.name)) + '</span><span class="badge ' + (c.real ? 'live' : 'soon') + '">' + (c.real ? t('nfac')(c.real) : t('coming')) + '</span></span></a>';
    }).join('') + '</div>' +
    '<p class="foot">' + t('warn') + '</p>' +
    '<div class="group"><a class="row-link accent" href="#/join"><span class="row-main"><span class="row-title">' + t('joinT') + '</span></span><span class="chev"></span></a></div>' +
    '<p class="foot">' + t('foot') + '</p>' +
    '<p class="foot"><a href="https://qalabi.github.io/clinic-directory-world/">' + (lang === 'ar' ? 'الدليل العالمي' : 'World directory') + '</a> \u00b7 <a href="https://qalabi.github.io/clinic-directory/">' + (lang === 'ar' ? 'نسخة القاهرة التجريبية' : 'Cairo demo') + '</a></p>';
}

function countryView(d) {
  var real = d.real || [], samples = d.clinics || [];
  var segs = [['list', t('segList')]];
  if (samples.length) segs.push(['sample', t('segSample')]);
  if (!segs.some(function (s) { return s[0] === state.seg; })) state.seg = 'list';
  var head = navbar({ title: loc(d.name), back: '#/', backLabel: t('allCountries') });
  var seg = segs.length > 1 ? '<div class="segmented" role="tablist">' + segs.map(function (s) {
    return '<button type="button" role="tab" data-seg="' + s[0] + '" aria-selected="' + (state.seg === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div>' : '';
  var body = '';
  if (false) {
  } else if (state.seg === 'sample') {
    var a = state.area, areas = d.areas || [];
    var list = samples.slice().sort(function (x, y) { return x.distances[a] - y.distances[a]; });
    body = callout(t('sample'), t('sampleWarn')) + '<div class="chips-row">' + areas.map(function (ar, i) {
      return '<button type="button" class="chip" data-area="' + i + '" aria-pressed="' + (i === a) + '">' + esc(loc(ar)) + '</button>'; }).join('') + '</div>' +
      '<div class="group">' + list.map(function (c) {
        return '<a class="row-link" href="#/c/' + d.code.toLowerCase() + '/' + esc(c.slug) + '"><span class="row-main"><span class="row-title">' + esc(loc(c.name)) + '</span><span class="row-sub">' + esc(loc(c.type)) + '</span></span><span class="row-detail">' + c.distances[a].toFixed(1) + ' ' + t('km') + ' ' + esc(loc(areas[a])) + '</span><span class="chev"></span></a>'; }).join('') + '</div>';
  } else {
    if (!real.length) body = callout(t('coming'), t('comingBody'));
    else body = '<div class="mapwrap"><div id="map" class="map tall" dir="ltr"></div></div><p class="foot">' + t('mapNote') + '</p>' +
      '<div class="search"><span class="search-ico"></span><input type="search" id="cq" placeholder="' + esc(t('cSearch')) + '" autocomplete="off" aria-label="' + esc(t('cSearch')) + '"></div>' +
      '<h2 class="sect">' + t('realH') + '</h2><div class="group" id="clist">' + real.map(function (c) {
      return '<a class="row-link" data-s="' + esc(norm(c.name.ar + ' ' + c.name.en + ' ' + (c.city.ar + ' ' + c.city.en) + ' ' + c.address)) + '" href="#/c/' + d.code.toLowerCase() + '/' + esc(c.slug) + '"><span class="row-main"><span class="row-title">' + esc(loc(c.name)) + '</span><span class="row-sub">' + esc(loc(c.type)) + ' \u00b7 ' + esc(loc(c.city)) + '</span></span><span class="chev"></span></a>'; }).join('') + '</div><p class="foot">' + t('warn') + '</p>';
  }
  return head + '<p class="fact">' + (real.length ? t('nfac')(real.length) : t('coming')) + '</p>' + seg + body +
    '<div class="group"><a class="row-link accent" href="#/join"><span class="row-main"><span class="row-title">' + t('joinT') + '</span></span><span class="chev"></span></a></div><p class="foot">' + t('foot') + '</p>';
}

function kv(rows) {
  return '<div class="group">' + rows.map(function (r) { return '<div class="kv"><span class="k">' + esc(r[0]) + '</span><span class="v">' + r[1] + '</span></div>'; }).join('') + '</div>';
}

function firstPhone(p) {
  var seg = String(p || '').split(/[\/;(]|,|\bor\b/)[0].trim();
  var plus = /^\+/.test(seg), digits = seg.replace(/\D/g, '');
  if (digits.length < 7) return null;
  return { tel: (plus ? '+' : '') + digits, intl: plus, digits: digits };
}
function actionBtns(name, p) {
  var ph = firstPhone(p);
  if (!ph) return '';
  var msg = 'السلام عليكم، أود الاستفسار عن مواعيد وخدمات ' + loc(name) + ' (من دليل العيادات).';
  return '<div class="actions"><a class="btn act-call" href="tel:' + esc(ph.tel) + '">' + t('call') + '</a>' +
    (ph.intl ? '<a class="btn act-wa" target="_blank" rel="noopener" href="https://wa.me/' + ph.digits + '?text=' + encodeURIComponent(msg) + '">' + t('wa') + '</a>' : '') + '</div>';
}

function bookingBox(c) {
  var ph = firstPhone(c.phone);
  if (!ph) return '';
  var head = '<h2 class="sect">' + t('bkH') + '</h2>';
  var note = '<div class="note"><strong>' + t('bkReq') + '</strong><p>' + t('bkNote') + '</p></div>';
  if (!ph.intl) return head + note + '<div class="actions"><a class="btn act-call" href="tel:' + esc(ph.tel) + '">' + t('call') + '</a></div><p class="foot">' + t('bkCallOnly') + '</p>';
  var today = new Date(), iso = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  return head + note + '<form id="bk-form" novalidate data-wa="' + ph.digits + '" data-clinic="' + esc(c.name.ar || c.name.en) + '"><div class="group">' +
    irow(t('bkDay'), '<input name="day" type="date" min="' + iso + '">') + irow(t('bkTime'), '<input name="time" type="time">') +
    irow(t('bkName'), inp('pname')) + irow(t('bkPhone'), inp('pphone', 'tel')) + '</div>' +
    '<div id="bk-msg" class="note" role="status" hidden></div>' +
    '<a class="btn act-wa" id="bk-send" target="_blank" rel="noopener" href="#">' + t('bkSend') + '</a></form><p class="foot">' + t('bkFoot') + '</p>';
}
function realSheet(d, c) {
  return { title: loc(c.name), html: '<p class="fact">' + esc(loc(c.type)) + ' \u00b7 ' + esc(loc(c.city)) + ', ' + esc(loc(d.name)) + '</p>' +
    actionBtns(c.name, c.phone) +
    kv((c.region ? [[t('regionL'), esc(loc(c.region) + (c.district ? ' \u00b7 ' + loc(c.district) : ''))]] : []).concat([[t('addr'), '<bdi>' + esc(c.address) + '</bdi>'], [t('phone'), '<bdi>' + esc(c.phone) + '</bdi>'],
      [t('sourceL'), '<a href="' + esc(c.source) + '" rel="noopener" target="_blank"><bdi>' + esc(c.source.replace(/^https?:\/\//, '')) + '</bdi></a>'], [t('checked'), '<bdi>' + esc(c.verified) + '</bdi>']])) +
    bookingBox(c) + '<a class="btn tinted" href="#/join">' + t('corr') + '</a>' };
}

function sampleSheet(d, c) {
  var cur = d.currency ? loc(d.currency) : '';
  return { title: loc(c.name), html: '<p class="fact">' + esc(loc(c.type)) + ' \u00b7 ' + t('sample') + '</p>' + callout(t('sample'), t('sampleWarn')) +
    '<p class="lede">' + esc(loc(c.blurb)) + '</p>' +
    kv([[t('addr'), '<bdi>' + esc(loc(c.address)) + '</bdi>'], [t('phone'), '<bdi>' + esc(c.phone) + '</bdi>'], [t('email'), '<bdi>' + esc(c.email) + '</bdi>']]) +
    '<h2 class="sect">' + t('prices') + '</h2>' + kv(c.prices.map(function (p) {
      return [loc(p.service), '<bdi>' + esc(String(p.price).replace(/^from /, lang === 'ar' ? 'من ' : 'from ')) + ' ' + esc(cur) + '</bdi>']; })) +
    '<p class="foot">' + t('priceNote') + '</p>' };
}

function irow(label, input) { return '<label class="irow"><span class="ilabel">' + esc(label) + '</span>' + input + '</label>'; }
function inp(name, type) { return '<input name="' + name + '" type="' + (type || 'text') + '" autocomplete="off">'; }

var EG_AREAS = [['مدينة نصر','Nasr City'],['المعادي','Maadi'],['التجمع الخامس','Fifth Settlement'],['مصر الجديدة','Heliopolis'],['شبرا','Shubra']];
var EG_GOV = [['القاهرة','Cairo'],['الجيزة','Giza'],['الإسكندرية','Alexandria'],['القليوبية','Qalyubia'],['بورسعيد','Port Said'],['السويس','Suez'],['الدقهلية','Dakahlia'],['الشرقية','Sharqia'],['الغربية','Gharbia'],['المنوفية','Monufia'],['البحيرة','Beheira'],['كفر الشيخ','Kafr El-Sheikh'],['دمياط','Damietta'],['الإسماعيلية','Ismailia'],['شمال سيناء','North Sinai'],['جنوب سيناء','South Sinai'],['الفيوم','Faiyum'],['بني سويف','Beni Suef'],['المنيا','Minya'],['أسيوط','Assiut'],['سوهاج','Sohag'],['قنا','Qena'],['الأقصر','Luxor'],['أسوان','Aswan'],['البحر الأحمر','Red Sea'],['الوادي الجديد','New Valley'],['مطروح','Matrouh']];
function regionSelect() {
  var o = function (r) { return '<option value="' + esc(r[1]) + '">' + esc(lang === 'ar' ? r[0] : r[1]) + '</option>'; };
  return '<select name="region"><option value="">' + esc(t('regPick')) + '</option><optgroup label="' + esc(t('regArea')) + '">' + EG_AREAS.map(o).join('') + '</optgroup><optgroup label="' + esc(t('regGov')) + '">' + EG_GOV.map(o).join('') + '</optgroup></select>';
}
function joinSheet() {
  return { title: t('joinT'), html: '<p class="lede">' + t('joinLede') + '</p><form id="join-form" novalidate><div class="group">' +
    irow(t('fName'), inp('name')) + irow(t('fType'), inp('type')) +
    irow(t('fCountry'), '<select name="country">' + countries.map(function (c) { return '<option value="' + esc(c.name.en) + '">' + esc(loc(c.name)) + '</option>'; }).join('') + '</select>') +
    '<div id="regrow" hidden>' + irow(t('fRegion'), regionSelect()) + '</div><div id="cityrow">' + irow(t('fCity'), inp('city')) + '</div>' + irow(t('fAddr'), inp('address')) + irow(t('fHood'), inp('neighborhood')) + irow(t('fServ'), inp('services')) + irow(t('fPhone'), inp('phone', 'tel')) + irow(t('fEmail'), inp('email', 'email')) + irow(t('fWeb'), inp('website', 'url')) +
    '</div><h2 class="sect">' + t('fPrices') + '</h2><div class="group"><textarea name="prices" rows="3" class="ta"></textarea></div>' +
    '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">' +
    '<div class="group"><label class="irow switchrow"><span class="ilabel wrap">' + t('fConsent') + '</span><input type="checkbox" name="consent" class="switch"></label></div>' +
    '<div id="join-msg" class="note" role="status" hidden></div>' +
    '<button type="submit" class="btn" id="join-send">' + t('send') + '</button></form>' };
}

function closeSheet() {
  sheetOpen = false;
  var s = document.getElementById('sheet'); if (s) s.remove();
  document.body.classList.remove('sheet-open');
}
function openSheet(content, baseHash) {
  var existing = document.getElementById('sheet');
  var fresh = !existing;
  if (existing) existing.remove();
  var s = document.createElement('div'); s.id = 'sheet'; s.className = 'sheet' + (fresh ? ' enter' : '');
  s.setAttribute('data-base', baseHash);
  s.innerHTML = '<div class="sheet-backdrop" data-close="1"></div><div class="sheet-panel" role="dialog" aria-modal="true"><div class="sheet-head" id="sheet-head"><span class="grabber"></span>' +
    '<span class="sheet-title">' + esc(content.title) + '</span><button type="button" class="nav-act" data-close="1">' + t('done') + '</button></div><div class="sheet-body">' + content.html + '</div></div>';
  document.body.appendChild(s);
  document.body.classList.add('sheet-open');
  sheetOpen = true;
}
function dismissSheet() {
  var s = document.getElementById('sheet'); if (!s) return;
  var base = s.getAttribute('data-base') || '#/';
  if (navDepth > 0) history.back(); else location.hash = base;
}

function route() {
  var app = document.getElementById('app');
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title') + ' | ' + (lang === 'ar' ? 'الدول العربية' : 'Arab countries');
  stopMap();
  var h = location.hash || '';
  var m = /^#\/c\/([a-z]{2})(?:\/([\w-]+))?$/.exec(h);
  load('data/countries.json').then(function (idx) {
    countries = idx;
    if (h === '#/join') {
      app.innerHTML = homeView(); initMap(); watchScroll();
      openSheet(joinSheet(), '#/'); return;
    }
    if (!m) { closeSheet(); app.innerHTML = homeView(); initMap(); watchScroll(); return; }
    return load('data/' + m[1] + '.json').then(function (d) {
      var r = m[2] && (d.real || []).filter(function (x) { return x.slug === m[2]; })[0];
      var s = m[2] && d.clinics.filter(function (x) { return x.slug === m[2]; })[0];
      app.innerHTML = countryView(d);
      if (document.getElementById('map')) initMap({ cc: m[1] });
      watchScroll();
      var base = '#/c/' + m[1];
      if (r) openSheet(realSheet(d, r), base); else if (s) { state.seg = 'sample'; app.innerHTML = countryView(d); watchScroll(); openSheet(sampleSheet(d, s), base); } else closeSheet();
    });
  }).catch(function () { app.innerHTML = '<p class="foot">' + (lang === 'ar' ? 'تعذر تحميل البيانات.' : 'Could not load the data.') + '</p>'; });
}

function watchScroll() {
  var nb = document.getElementById('navbar'), lt = document.getElementById('large-title');
  if (!nb || !lt) return;
  var fn = function () { nb.classList.toggle('scrolled', lt.getBoundingClientRect().bottom < 56); };
  window.onscroll = fn; fn();
}


/* ---------- map, location, search ---------- */

var LF = window.L;
var mapState = { map: null, watch: null, follow: true, user: null, acc: null, pins: [], all: null };

function norm(x) {
  return String(x || '').toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640\u200e\u200f]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627').replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064A').replace(/[\u0300-\u036f]/g, '').trim();
}
function haversine(a, b, c, d) {
  var r = Math.PI / 180, dl = (c - a) * r, dn = (d - b) * r;
  var h = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dn / 2) * Math.sin(dn / 2);
  return 12742 * Math.asin(Math.sqrt(h));
}
function loadAll() {
  if (mapState.all) return Promise.resolve(mapState.all);
  return Promise.all(countries.map(function (c) { return load('data/' + c.code.toLowerCase() + '.json'); })).then(function (ds) {
    var all = [];
    ds.forEach(function (d) { (d.real || []).forEach(function (c) { all.push({ d: d, c: c }); }); });
    mapState.all = { items: all, countries: ds };
    return mapState.all;
  });
}
function facLink(x) { return '#/c/' + x.d.code.toLowerCase() + '/' + x.c.slug; }
function facRow(x, km) {
  return '<a class="row-link" href="' + esc(facLink(x)) + '"><span class="row-main"><span class="row-title">' + esc(loc(x.c.name)) + '</span>' +
    '<span class="row-sub">' + esc(loc(x.c.type)) + ' \u00b7 ' + esc(loc(x.c.city)) + ', ' + esc(loc(x.d.name)) + '</span></span>' +
    (km != null ? '<span class="row-detail">' + Math.round(km) + ' ' + (lang === 'ar' ? 'كم' : 'km') + '</span>' : '') + '<span class="chev"></span></a>';
}
function stopMap() {
  if (mapState.watch != null && navigator.geolocation) navigator.geolocation.clearWatch(mapState.watch);
  mapState.watch = null;
  if (mapState.map) { mapState.map.remove(); mapState.map = null; }
  mapState.user = null; mapState.acc = null; mapState.pins = []; mapState.follow = true; mapState.layer = null; document.body.classList.remove('map-open');
}
function setStatus(txt) { var e = document.getElementById('map-status'); if (e) e.textContent = txt; }
function showNearby(items, title) {
  var e = document.getElementById('nearby'); if (!e) return;
  if (!items.length) { e.innerHTML = ''; return; }
  e.innerHTML = '<h2 class="sect">' + esc(title) + '</h2><div class="group">' + items.map(function (x) { return facRow(x, x.km); }).join('') + '</div>';
}
function showAll() {
  var m = mapState.map; if (!m) return;
  if (!mapState.cc) { m.fitBounds([[-12, -17], [37, 60]], { padding: [4, 4] }); return; }
  var pts = (mapState.groups || []).map(function (g) { return g.ll; });
  if (pts.length > 1) m.fitBounds(LF.latLngBounds(pts).pad(0.25), { maxZoom: 10 });
  else if (pts.length === 1) m.setView(pts[0], 10);
  else m.setView([27, 30], 4);
}
function initMap(opts) {
  opts = opts || {};
  mapState.cc = opts.cc || null;
  var el = document.getElementById('map');
  if (!el) return;
  if (!LF) { el.style.display = 'none'; return; }
  var m = mapState.map = LF.map(el, { zoomControl: false, worldCopyJump: true, tap: true, zoomSnap: 0.25 });
  if (!opts.cc) m.fitBounds([[-12, -17], [37, 60]], { padding: [4, 4] }); else m.setView([27, 30], 4);
  LF.control.zoom({ position: 'bottomright' }).addTo(m);
  LF.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(m);
  if (!opts.cc) setFull(false);
  loadAll().then(function (all) {
    if (mapState.map !== m) return;
    var groups = {};
    all.items.forEach(function (x) {
      if (!x.c.geo || (mapState.cc && x.d.code.toLowerCase() !== mapState.cc)) return;
      var k = x.c.geo.lat + ',' + x.c.geo.lon;
      (groups[k] = groups[k] || []).push(x);
    });
    mapState.groups = Object.keys(groups).map(function (k) { var ll = k.split(',').map(Number); return { ll: ll, items: groups[k] }; });
    mapState.layer = LF.layerGroup().addTo(m);
    renderPins();
    m.on('zoomend', renderPins);
    if (!mapState.user) showAll();
  });
  m.on('dragstart', function () { if (mapState.user) { mapState.follow = false; addRecenter(); } });
  if (!opts.cc) startLocate(); else setStatus('');
}
function countIcon(n, cls) { return LF.divIcon({ className: 'pin-wrap', html: '<span class="pin-count ' + cls + '">' + n + '</span>', iconSize: [38, 38], iconAnchor: [19, 19] }); }
function renderPins() {
  var m = mapState.map, layer = mapState.layer; if (!m || !layer) return;
  layer.clearLayers();
  var z = m.getZoom();
  var hint = document.getElementById('map-hint');
  if (z <= 5 && !mapState.cc) {
    var placed = [], cw = 78, ch = 24, full = !!document.getElementById('mapwrap') && document.getElementById('mapwrap').classList.contains('is-full');
    var cnt = {};
    (mapState.groups || []).forEach(function (g) { g.items.forEach(function (x) { cnt[x.d.code] = (cnt[x.d.code] || 0) + 1; }); });
    countries.slice().sort(function (a, b) { return b.lat - a.lat; }).forEach(function (c) {
      var p = m.latLngToLayerPoint([c.lat, c.lon]), tries = 0;
      var clash = function () { return placed.some(function (q) { return Math.abs(q.x - p.x) < cw && Math.abs(q.y - p.y) < ch; }); };
      while (clash() && tries < 12) { p = LF.point(p.x, p.y + ch); tries++; }
      placed.push(p);
      var n = cnt[c.code] || 0;
      var html = '<span class="ccard' + (n ? '' : ' soon') + '" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">' + esc(loc(c.name)) + (n ? ' <b>' + n + '</b>' : '') + '</span>';
      LF.marker(m.layerPointToLatLng(p), { icon: LF.divIcon({ className: 'pin-wrap', html: html, iconSize: [0, 0] }), title: loc(c.name), keyboard: true }).addTo(layer)
        .on('click', function () { location.hash = '#/c/' + c.code.toLowerCase(); });
    });
  } else if (z <= 10) {
    mapState.groups.forEach(function (g) {
      LF.marker(g.ll, { icon: countIcon(g.items.length, 'c2'), title: loc(g.items[0].c.city) }).addTo(layer).bindTooltip(loc(g.items[0].c.city) + ' (' + (lang === 'ar' ? 'تقريبي' : 'approx.') + ')').on('click', function () { m.setView(g.ll, 12); });
    });
  } else if (!document.getElementById('mapwrap') || !document.getElementById('mapwrap').classList.contains('is-full')) {
    mapState.groups.forEach(function (g) {
      LF.marker(g.ll, { icon: countIcon(g.items.length, 'c2') }).addTo(layer).on('click', function () { m.setView(g.ll, 12); });
    });
  } else {
    mapState.groups.forEach(function (g) {
      var html = '<div class="pin-card" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '"><strong>' + esc(loc(g.items[0].c.city)) + '</strong><small>' + (lang === 'ar' ? 'موقع تقريبي بمستوى المدينة' : 'approximate, city level') + '</small>' +
        g.items.map(function (x) { return '<a href="' + esc(facLink(x)) + '">' + esc(loc(x.c.name)) + '</a><bdi class="ph">' + esc(x.c.phone) + '</bdi>'; }).join('') + '</div>';
      LF.marker(g.ll, { icon: LF.divIcon({ className: 'pin-wrap', html: html, iconSize: [210, 20], iconAnchor: [105, 10] }) }).addTo(layer);
    });
  }
}
function setFull(on) {
  var w = document.getElementById('mapwrap'); if (!w) return;
  var tap = document.getElementById('map-tap'); if (!tap) return;
  w.classList.toggle('is-full', on);
  document.body.classList.toggle('map-open', on);
  document.getElementById('map-tap').hidden = on;
  document.getElementById('map-close').hidden = !on;
  var m = mapState.map; if (!m) return;
  if (on) { m.dragging.enable(); m.touchZoom.enable(); m.doubleClickZoom.enable(); m.scrollWheelZoom.enable(); m.boxZoom.enable(); m.keyboard.enable(); }
  else { m.dragging.disable(); m.touchZoom.disable(); m.doubleClickZoom.disable(); m.scrollWheelZoom.disable(); m.boxZoom.disable(); m.keyboard.disable(); }
  setTimeout(function () { m.invalidateSize(); renderPins(); if (!on && mapState.user && mapState.follow) m.setView(mapState.user.getLatLng(), m.getZoom()); }, 50);
}
function addRecenter() {
  if (document.getElementById('recenter')) return;
  var st = document.getElementById('map-status'); if (!st) return;
  var b = document.createElement('button'); b.type = 'button'; b.id = 'recenter'; b.className = 'pill'; b.textContent = t('recenter');
  b.onclick = function () { mapState.follow = true; if (mapState.user) mapState.map.setView(mapState.user.getLatLng(), Math.max(mapState.map.getZoom(), 11)); b.remove(); };
  st.parentNode.insertBefore(b, st.nextSibling);
}
function startLocate() {
  if (!navigator.geolocation) { setStatus(t('denied')); return; }
  setStatus(t('locating'));
  var first = true;
  mapState.watch = navigator.geolocation.watchPosition(function (pos) {
    var m = mapState.map; if (!m) return;
    var ll = [pos.coords.latitude, pos.coords.longitude];
    if (!mapState.user) {
      mapState.user = LF.circleMarker(ll, { radius: 8, color: '#ffffff', weight: 3, fillColor: '#1b6ca8', fillOpacity: 1 }).addTo(m);
      mapState.acc = LF.circle(ll, { radius: pos.coords.accuracy || 50, color: '#1b6ca8', weight: 1, fillOpacity: 0.1 }).addTo(m);
    } else { mapState.user.setLatLng(ll); mapState.acc.setLatLng(ll).setRadius(pos.coords.accuracy || 50); }
    if (first) { first = false; mapState.follow = false; setStatus(t('located')); addRecenter(); }
    else if (mapState.follow) m.panTo(ll);
    loadAll().then(function (all) {
      var list = all.items.filter(function (x) { return x.c.geo; }).map(function (x) { x.km = haversine(ll[0], ll[1], x.c.geo.lat, x.c.geo.lon); return x; })
        .sort(function (a, b) { return a.km - b.km; }).slice(0, 10);
      if (!document.getElementById('q') || document.getElementById('q').value === '') showNearby(list, t('nearT'));
    });
  }, function () {
    mapState.watch = null; setStatus(t('denied')); showAll();
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
}

function suggest(q) {
  var n = norm(q), box = document.getElementById('sugg');
  if (!box) return;
  if (!n) { box.hidden = true; box.innerHTML = ''; return; }
  loadAll().then(function (all) {
    var out = [], seen = {};
    countries.forEach(function (c) {
      if (norm(c.name.ar).indexOf(n) > -1 || norm(c.name.en).indexOf(n) > -1) out.push({ k: 'c', label: loc(c.name), sub: t('kCountry'), go: '#/c/' + c.code.toLowerCase() });
    });
    all.items.forEach(function (x) {
      var ck = x.d.code + x.c.city.en;
      if (!seen[ck] && (norm(x.c.city.ar).indexOf(n) > -1 || norm(x.c.city.en).indexOf(n) > -1)) {
        seen[ck] = 1; out.push({ k: 'city', label: loc(x.c.city) + ', ' + loc(x.d.name), sub: t('kCity'), city: x.c.city.en, cc: x.d.code, geo: x.c.geo });
      }
    });
    all.items.forEach(function (x) {
      if (norm(x.c.name.ar).indexOf(n) > -1 || norm(x.c.name.en).indexOf(n) > -1) out.push({ k: 'f', label: loc(x.c.name), sub: t('kFac') + ' \u00b7 ' + loc(x.c.city), go: facLink(x) });
    });
    out = out.slice(0, 8);
    box.hidden = false;
    box._items = out;
    box.innerHTML = out.length ? out.map(function (o, i) { return '<li><button type="button" data-sugg="' + i + '"><span>' + esc(o.label) + '</span><small>' + esc(o.sub) + '</small></button></li>'; }).join('')
      : '<li class="none">' + t('noMatch') + '</li>';
  });
}
function pickSuggestion(i) {
  var box = document.getElementById('sugg'), o = box && box._items && box._items[i];
  if (!o) return;
  box.hidden = true;
  if (o.go) { location.hash = o.go; return; }
  var q = document.getElementById('q'); if (q) q.value = o.label;
  loadAll().then(function (all) {
    var list = all.items.filter(function (x) { return x.d.code === o.cc && x.c.city.en === o.city; });
    showNearby(list, t('cityT') + ' ' + o.label);
    if (mapState.map && o.geo) { mapState.follow = false; if (mapState.user) addRecenter(); mapState.map.setView([o.geo.lat, o.geo.lon], 11); }
  });
}
document.addEventListener('input', function (e) { if (e.target.id === 'q') suggest(e.target.value); });
document.addEventListener('keydown', function (e) {
  if (e.target.id === 'q' && e.key === 'Enter') { e.preventDefault(); pickSuggestion(0); }
});
document.addEventListener('click', function (e) {
  if (e.target.closest('#map-tap')) { setFull(true); return; }
  if (e.target.closest('#map-close')) { setFull(false); return; }
  if (e.target.closest('#use-loc')) { if (mapState.watch == null) { startLocate(); } else if (mapState.user) { mapState.follow = true; mapState.map.setView(mapState.user.getLatLng(), Math.max(mapState.map.getZoom(), 11)); } return; }
  var b = e.target.closest('[data-sugg]');
  if (b) { pickSuggestion(+b.getAttribute('data-sugg')); return; }
  if (!e.target.closest('.searchbox')) { var s = document.getElementById('sugg'); if (s) s.hidden = true; }
});

document.addEventListener('submit', function (e) {
  if (e.target.id !== 'join-form') return;
  e.preventDefault();
  var f = e.target, msg = document.getElementById('join-msg'), btn = document.getElementById('join-send');
  var v = function (n) { return (f.elements[n].value || '').trim(); };
  if (f.elements.country.value === 'Egypt' && !v('region')) { msg.hidden = false; msg.textContent = t('missing'); return; }
  if (!v('name') || !v('address') || !(v('phone') || v('email')) || !f.elements.consent.checked) { msg.hidden = false; msg.textContent = t('missing'); return; }
  btn.disabled = true; msg.hidden = false; msg.textContent = t('sending');
  var body = { access_key: FORM_KEY, subject: 'New clinic listing request: ' + v('name'), from_name: 'Clinic directory',
    name: v('name'), type: v('type'), country: v('country'), city: (f.elements.country.value === 'Egypt' && v('region')) ? v('region') : v('city'), region: f.elements.country.value === 'Egypt' ? v('region') : '', address: v('address'), neighborhood: v('neighborhood'), services: v('services'), phone: v('phone'), email: v('email'),
    website: v('website'), prices: v('prices'), consent: 'yes', page_language: lang, botcheck: f.elements.botcheck.checked ? 'on' : '' };
  fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (j && j.success) { f.reset(); syncRegion(f); msg.textContent = t('sentOk'); }
      else { msg.textContent = t('sentFail'); }
    })
    .catch(function () { msg.textContent = t('sentFail'); })
    .then(function () { btn.disabled = false; });
});


function syncRegion(f) {
  var eg = f.elements.country.value === 'Egypt', rr = document.getElementById('regrow'), cr = document.getElementById('cityrow');
  if (rr) rr.hidden = !eg; if (cr) cr.hidden = eg;
}
document.addEventListener('input', function (e) {
  if (e.target.id !== 'cq') return;
  var n = norm(e.target.value);
  [].forEach.call(document.querySelectorAll('#clist .row-link'), function (a) { a.hidden = !!n && a.getAttribute('data-s').indexOf(n) < 0; });
});
function bkUpdate(f) {
  var v = function (n) { return (f.elements[n].value || '').trim(); };
  var ok = v('day') && v('time') && v('pname') && v('pphone');
  var msg = 'السلام عليكم، أرغب في طلب موعد في ' + f.getAttribute('data-clinic') + ' يوم ' + v('day') + ' الساعة ' + v('time') + '. الاسم: ' + v('pname') + '. هاتفي: ' + v('pphone') + '. هل يناسبكم هذا الموعد؟ شكرًا. (طلب من دليل العيادات، وليس حجزًا مؤكدًا)';
  var a = document.getElementById('bk-send');
  a.href = ok ? 'https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(msg) : '#';
  return ok;
}
document.addEventListener('input', function (e) { if (e.target.form && e.target.form.id === 'bk-form') bkUpdate(e.target.form); });
document.addEventListener('change', function (e) { if (e.target.form && e.target.form.id === 'bk-form') bkUpdate(e.target.form); });
document.addEventListener('click', function (e) {
  var a = e.target.closest('#bk-send'); if (!a) return;
  var f = document.getElementById('bk-form'), m = document.getElementById('bk-msg');
  if (!bkUpdate(f)) { e.preventDefault(); m.hidden = false; m.textContent = t('bkMissing'); } else { m.hidden = false; m.textContent = t('bkSent'); }
});
document.addEventListener('change', function (e) { if (e.target.name === 'country' && e.target.form && e.target.form.id === 'join-form') syncRegion(e.target.form); });
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-lang], [data-area], [data-seg], [data-back], [data-close]');
  if (!el) return;
  if (el.hasAttribute('data-lang')) {
    lang = el.getAttribute('data-lang');
    try { localStorage.setItem('lang', lang); } catch (x) {}
    route(); return;
  }
  if (el.hasAttribute('data-area')) { state.area = +el.getAttribute('data-area'); route(); return; }
  if (el.hasAttribute('data-seg')) { state.seg = el.getAttribute('data-seg'); route(); return; }
  if (el.hasAttribute('data-close')) { dismissSheet(); return; }
  if (el.hasAttribute('data-back')) { var b = el.getAttribute('data-back'); if (navDepth > 0) history.back(); else location.hash = b; }
});
window.addEventListener('hashchange', function () { navDepth += 1; route(); window.scrollTo(0, 0); });

/* swipe down on the sheet header to dismiss */
(function () {
  var y0 = null, panel = null;
  document.addEventListener('touchstart', function (e) {
    var head = e.target.closest('.sheet-head'); if (!head) return;
    panel = head.parentNode; y0 = e.touches[0].clientY; panel.style.transition = 'none';
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (y0 == null) return; var dy = e.touches[0].clientY - y0; if (dy > 0) panel.style.transform = 'translateY(' + dy + 'px)';
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (y0 == null) return; var dy = (e.changedTouches[0].clientY - y0);
    panel.style.transition = ''; panel.style.transform = ''; y0 = null;
    if (dy > 110) dismissSheet();
  });
})();
route();
