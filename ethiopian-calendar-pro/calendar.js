const ethMonthNames = [
  '', '1 - መስከረም (Meskerem)', '2 - ጥቅምት (Tikimt)', '3 - ኅዳር (Hidar)', '4 - ታኅሣሥ (Tahsas)',
  '5 - ጥር (Tir)', '6 - የካቲት (Yekatit)', '7 - መጋቢት (Megabit)', '8 - ሚያዝያ (Miyazya)',
  '9 - ግንቦት (Ginbot)', '10 - ሰኔ (Sene)', '11 - ሐምሌ (Hamle)', '12 - ነሐሴ (Nehase)', '13 - ጳጉሜን (Pagume)'
];

const shortEthMonths = [
  '', 'መስከረም (Meskerem)', 'ጥቅምት (Tikimt)', 'ኅዳር (Hidar)', 'ታኅሣሥ (Tahsas)',
  'ጥር (Tir)', 'የካቲት (Yekatit)', 'መጋቢት (Megabit)', 'ሚያዝያ (Miyazya)',
  'ግንቦት (Ginbot)', 'ሰኔ (Sene)', 'ሐምሌ (Hamle)', 'ነሐሴ (Nehase)', 'ጳጉሜን (Pagume)'
];

const gregMonthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const shortGregMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayNames = ['Sunday (እሑድ)', 'Monday (ሰኞ)', 'Tuesday (ማክሰኞ)', 'Wednesday (ረቡዕ)', 'Thursday (ሐሙስ)', 'Friday (ዓርብ)', 'Saturday (ቅዳሜ)'];

const monthlySaints = {
  1: { am: 'ልደታ ለማርያም / ኤልያስ', en: 'Birth of St. Mary / Prophet Elijah' },
  2: { am: 'ታዴዎስ ሐዋርያ', en: 'St. Thaddeus the Apostle' },
  3: { am: 'በዓታ ለማርያም', en: 'Presentation of St. Mary' },
  4: { am: 'ዮሐንስ ወልደ ነጐድጓድ', en: 'St. John the Evangelist' },
  5: { am: 'ጴጥሮስ ወጳውሎስ / አቡነ ገብረ መንፈስ ቅዱስ', en: 'Sts. Peter & Paul / Abune Gebre Menfes Kidus' },
  6: { am: 'ኢየሱስ / ቁስቋም', en: 'Our Lord Jesus / Qusquam' },
  7: { am: 'ቅድስት ሥላሴ', en: 'The Holy Trinity (Kidist Selassie)' },
  8: { am: 'አባ ኪሮስ / አርባዕቱ እንስሳ', en: 'Abba Kiros / Four Living Creatures' },
  9: { am: 'ቶማስ ሐዋርያ', en: 'St. Thomas the Apostle' },
  10: { am: 'መስቀለ ኢየሱስ', en: 'The Holy Cross (Meskel)' },
  11: { am: 'ሐና ወኢያቄም / ፋሲለደስ', en: 'Sts. Hanna & Joachim / St. Fasilides' },
  12: { am: 'ቅዱስ ሚካኤል', en: 'Archangel St. Michael (Kidus Mikael)' },
  13: { am: 'እግዚአብሔር አብ / ቅዱስ ሩፋኤል', en: 'God the Father / Archangel St. Raphael' },
  14: { am: 'አቡነ አረጋዊ / ገብረ ክርስቶስ', en: 'Abune Aregawi / St. Gebre Kristos' },
  15: { am: 'ቂርቆስ ወኢየሉጣ', en: 'St. Cyriacus (Kirkos) & St. Julitta' },
  16: { am: 'ኪዳነ ምሕረት', en: 'Covenant of Mercy (Kidane Mihret)' },
  17: { am: 'ቅዱስ እስጢፋኖስ', en: 'St. Stephen the First Martyr' },
  18: { am: 'ፊልጶስ / ኤዎስጣቴዎስ', en: 'St. Philip / Abune Ewostatewos' },
  19: { am: 'ቅዱስ ገብርኤል', en: 'Archangel St. Gabriel (Kidus Gabriel)' },
  20: { am: 'ሕንፀተ ቤተ ክርስቲያን', en: 'Consecration of the Church' },
  21: { am: 'ቅድስት ድንግል ማርያም', en: 'St. Virgin Mary (Mariam)' },
  22: { am: 'ቅዱስ ዑራኤል / ደቅስዮስ', en: 'Archangel St. Uriel' },
  23: { am: 'ቅዱስ ጊዮርጊስ', en: 'St. George (Kidus Giorgis)' },
  24: { am: 'አቡነ ተክለ ሃይማኖት', en: 'Abune Tekle Haymanot' },
  25: { am: 'መርቆሬዎስ', en: 'St. Mercurius (Merkorios)' },
  26: { am: 'ዮሴፍ ወልደ ያዕቆብ', en: 'St. Joseph / Abune Habte Mariam' },
  27: { am: 'መድኃኔዓለም', en: 'Savior of the World (Medhane Alem)' },
  28: { am: 'አማኑኤል', en: 'Emmanuel (Amanuel)' },
  29: { am: 'በዓለ ወልድ', en: 'Feast of God the Son (Bale Wold)' },
  30: { am: 'ቅዱስ ማርቆስ ወንጌላዊ', en: 'St. Mark the Evangelist' }
};

const annualFestivals = [
  { date: 'Meskerem 1 (መስከረም 1)', en: 'Enkutatash (Ethiopian New Year)', am: 'እንቁጣጣሽ', type: 'National & Cultural' },
  { date: 'Meskerem 17 (መስከረም 17)', en: 'Meskel (Finding of the True Cross)', am: 'መስቀል', type: 'Religious & National' },
  { date: 'Hidar 21 (ኅዳር 21)', en: 'Hidar Tsion (St. Mary of Zion)', am: 'ኅዳር ጽዮን', type: 'Religious' },
  { date: 'Tahsas 29 (ታኅሣሥ 29)', en: 'Genna (Ethiopian Christmas)', am: 'ገና (ልደት)', type: 'Religious & National' },
  { date: 'Tir 11 (ጥር 11)', en: 'Timkat (Ethiopian Epiphany)', am: 'ጥምቀት', type: 'Religious & National' },
  { date: 'Yekatit 23 (የካቲት 23)', en: 'Adwa Victory Day', am: 'የዓድዋ ድል በዓል', type: 'National' },
  { date: 'Miyazya 23 (ሚያዝያ 23)', en: 'Ethiopian Patriots Victory Day', am: 'የአርበኞች ቀን', type: 'National' },
  { date: 'Ginbot 20 (ግንቦት 20)', en: 'Downfall of the Derg Regime', am: 'ግንቦት 20', type: 'National' },
  { date: 'Nehase 13 (ነሐሴ 13)', en: 'Buhe (Transfiguration Festival)', am: 'ቡሄ', type: 'Religious & Cultural' },
  { date: 'Nehase 16 (ነሐሴ 16)', en: 'Filseta (Assumption of St. Mary)', am: 'ፍልሰታ', type: 'Religious' }
];

const BASE_GREG_MS = Date.UTC(1900, 8, 11);
const MS_PER_DAY = 86400000;
let todayEthGlobal = { year: 2019, month: 4, day: 9 };
let isAmharicUI = false;

function isEthLeapYear(ethYear) {
  return ethYear % 4 === 3;
}

function ethToGreg(year, month, day) {
  const yearsDiff = year - 1893;
  const leapDays = Math.floor((year - 1892) / 4);
  const daysFromBase = yearsDiff * 365 + leapDays + (month - 1) * 30 + (day - 1);
  const utcDate = new Date(BASE_GREG_MS + daysFromBase * MS_PER_DAY);
  return {
    year: utcDate.getUTCFullYear(),
    month: utcDate.getUTCMonth() + 1,
    day: utcDate.getUTCDate(),
    weekday: utcDate.getUTCDay(),
    ms: utcDate.getTime()
  };
}

function gregToEth(gYear, gMonth, gDay) {
  const targetMs = Date.UTC(gYear, gMonth - 1, gDay);
  const diffDays = Math.floor((targetMs - BASE_GREG_MS) / MS_PER_DAY);
  let ethYear = Math.floor(diffDays / 365.25) + 1893;

  while (true) {
    const startOfYearDays = (ethYear - 1893) * 365 + Math.floor((ethYear - 1892) / 4);
    const nextYearDays = (ethYear + 1 - 1893) * 365 + Math.floor((ethYear + 1 - 1892) / 4);
    if (diffDays >= startOfYearDays && diffDays < nextYearDays) {
      const dayOfYear = diffDays - startOfYearDays;
      const ethMonth = Math.floor(dayOfYear / 30) + 1;
      const ethDay = (dayOfYear % 30) + 1;
      const utcDate = new Date(targetMs);
      return { year: ethYear, month: ethMonth, day: ethDay, weekday: utcDate.getUTCDay() };
    }
    ethYear += diffDays < startOfYearDays ? -1 : 1;
  }
}

function populateMonthSelects() {
  const selectIds = ['ethMonth', 'birthMonth', 'calMonthSelect'];
  selectIds.forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    for (let m = 1; m <= 13; m++) {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = ethMonthNames[m];
      el.appendChild(opt);
    }
  });
}

function openTab(tabId, btn) {
  document.querySelectorAll('.tab-content').forEach(function (t) {
    t.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
}

function toggleLanguage() {
  isAmharicUI = !isAmharicUI;
  document.getElementById('subtitleText').textContent = isAmharicUI
    ? 'የቀን መለወጫ፣ ወርኃዊ የቀን መቁጠሪያ፣ የወር በዓላት፣ የሚንቀሳቀሱ በዓላት እና የዕድሜ ማስያ'
    : 'Date Converter, Monthly Calendar, Saints Days, Movable Feasts & Age Calculator';
}

function convertEthToGreg() {
  const m = Number(document.getElementById('ethMonth').value);
  let d = Number(document.getElementById('ethDay').value);
  const y = Number(document.getElementById('ethYear').value);

  const maxDay = m === 13 ? (isEthLeapYear(y) ? 6 : 5) : 30;
  if (d > maxDay) {
    d = maxDay;
    document.getElementById('ethDay').value = maxDay;
  }
  if (d < 1) d = 1;

  const g = ethToGreg(y, m, d);
  document.getElementById('gregResult').textContent =
    dayNames[g.weekday] + ', ' + gregMonthNames[g.month - 1] + ' ' + g.day + ', ' + g.year + ' G.C.';

  const saint = monthlySaints[d];
  document.getElementById('saintResult').textContent = saint
    ? 'ቀን ' + d + ' (Day ' + d + '): ' + saint.am + ' — ' + saint.en
    : 'ጳጉሜን ' + d + ' (Pagume Day ' + d + ')';
}

function convertGregToEth() {
  const val = document.getElementById('gregInput').value;
  if (!val) return;
  const parts = val.split('-').map(Number);
  const e = gregToEth(parts[0], parts[1], parts[2]);

  document.getElementById('ethResult').textContent =
    dayNames[e.weekday] + ', ' + shortEthMonths[e.month] + ' ' + e.day + ', ' + e.year + ' ዓ.ም';

  const saint = monthlySaints[e.day];
  document.getElementById('gregSaintResult').textContent = saint
    ? 'ቀን ' + e.day + ' (Day ' + e.day + '): ' + saint.am + ' — ' + saint.en
    : 'ጳጉሜን ' + e.day;
}

function calculateAge() {
  const bm = Number(document.getElementById('birthMonth').value);
  const bd = Number(document.getElementById('birthDay').value);
  const by = Number(document.getElementById('birthYear').value);

  let years = todayEthGlobal.year - by;
  let months = todayEthGlobal.month - bm;
  let days = todayEthGlobal.day - bd;

  if (days < 0) {
    days += 30;
    months--;
  }
  if (months < 0) {
    months += 13;
    years--;
  }

  let nextBdayYear = todayEthGlobal.year;
  if (bm < todayEthGlobal.month || (bm === todayEthGlobal.month && bd < todayEthGlobal.day)) {
    nextBdayYear++;
  }
  const nextBdayMs = ethToGreg(nextBdayYear, bm, bd).ms;
  const todayMs = ethToGreg(todayEthGlobal.year, todayEthGlobal.month, todayEthGlobal.day).ms;
  const daysUntil = Math.round((nextBdayMs - todayMs) / MS_PER_DAY);

  const container = document.getElementById('ageResult');
  container.innerHTML = '';

  const boxes = [
    { val: years + ' Years', label: 'Exact Age (ዓመት)' },
    { val: months + ' Mos, ' + days + ' Days', label: 'Extra Months & Days' },
    { val: daysUntil + ' Days', label: 'Until Next Birthday (ቀጣይ ልደት)' }
  ];

  boxes.forEach(function (b) {
    const div = document.createElement('div');
    div.className = 'age-box';
    const strong = document.createElement('strong');
    strong.textContent = b.val;
    const span = document.createElement('span');
    span.textContent = b.label;
    div.appendChild(strong);
    div.appendChild(span);
    container.appendChild(div);
  });
}

function changeCalMonth(step) {
  let m = Number(document.getElementById('calMonthSelect').value) + step;
  let y = Number(document.getElementById('calYearInput').value);

  if (m > 13) { m = 1; y++; }
  if (m < 1) { m = 13; y--; }

  document.getElementById('calMonthSelect').value = m;
  document.getElementById('calYearInput').value = y;
  renderMonthGrid();
}

function renderMonthGrid() {
    const m = Number(document.getElementById('calMonthSelect').value);
  const y = Number(document.getElementById('calYearInput').value);
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';

  const firstDay = ethToGreg(y, m, 1);
  const startWeekday = firstDay.weekday;
  const totalDays = m === 13 ? (isEthLeapYear(y) ? 6 : 5) : 30;

  for (let i = 0; i < startWeekday; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-cell empty';
    grid.appendChild(empty);
  }

  for (let d = 1; d <= totalDays; d++) {
    const g = ethToGreg(y, m, d);
    const saint = monthlySaints[d];
    const isToday = (y === todayEthGlobal.year && m === todayEthGlobal.month && d === todayEthGlobal.day);

    const cell = document.createElement('div');
    cell.className = 'cal-cell' + (isToday ? ' today-cell' : '');

    const topDiv = document.createElement('div');
    topDiv.className = 'cell-top';

    const ethSpan = document.createElement('span');
    ethSpan.className = 'eth-num';
    ethSpan.textContent = d;

    const gregSpan = document.createElement('span');
    gregSpan.className = 'greg-num';
    gregSpan.textContent = shortGregMonths[g.month - 1] + ' ' + g.day;

    topDiv.appendChild(ethSpan);
    topDiv.appendChild(gregSpan);

    const saintDiv = document.createElement('div');
    saintDiv.className = 'cell-saint';
    saintDiv.textContent = saint ? saint.am.split('/')[0].trim() : 'ጳጉሜን';

    cell.appendChild(topDiv);
    cell.appendChild(saintDiv);

    cell.onclick = function () {
      document.getElementById('selectedDayInfo').textContent =
        'Selected: ' + shortEthMonths[m] + ' ' + d + ', ' + y + ' ዓ.ም  =  ' +
        dayNames[g.weekday] + ', ' + gregMonthNames[g.month - 1] + ' ' + g.day + ', ' + g.year + ' G.C.  |  ' +
        (saint ? saint.am + ' (' + saint.en + ')' : 'Pagume');
    };
    grid.appendChild(cell);
  }
}

function getOrthodoxEasterGreg(gYear) {
  const a = gYear % 4;
  const b = gYear % 7;
  const c = gYear % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31);
  const day = ((d + e + 114) % 31) + 1;
  const julianMs = Date.UTC(gYear, month - 1, day);
  return julianMs + 13 * MS_PER_DAY;
}

function renderMovableFeasts() {
  const ethYear = Number(document.getElementById('feastYearInput').value) || 2019;
  const gregSpringYear = ethYear + 8;
  const fasikaMs = getOrthodoxEasterGreg(gregSpringYear);

  const offsets = [
    { en: 'Fast of Nineveh', am: 'ጾመ ነነዌ', offset: -69 },
    { en: 'Great Lent Begins (Abiy Tsom)', am: 'ዐቢይ ጾም (ሁዳዴ)', offset: -55 },
    { en: 'Debre Zeit (Mid-Lent)', am: 'ደብረ ዘይት', offset: -28 },
    { en: 'Palm Sunday (Hosanna)', am: 'ሆሣዕና', offset: -7 },
    { en: 'Good Friday (Siklet)', am: 'ስቅለት', offset: -2 },
    { en: 'Ethiopian Easter (Fasika)', am: 'ትንሣኤ (ፋሲካ)', offset: 0 },
    { en: 'Rikbe Kahinat', am: 'ርክበ ካህናት', offset: 24 },
    { en: 'Ascension (Erget)', am: 'ዕርገት', offset: 39 },
    { en: 'Pentecost (Paraklitos)', am: 'ጰራቅሊጦስ', offset: 49 },
    { en: 'Fast of the Apostles', am: 'ጾመ ሐዋርያት', offset: 50 }
  ];

  const tbody = document.getElementById('movableTable');
  tbody.innerHTML = '';

  offsets.forEach(function (item) {
    const targetDate = new Date(fasikaMs + item.offset * MS_PER_DAY);
    const gy = targetDate.getUTCFullYear();
    const gm = targetDate.getUTCMonth() + 1;
    const gd = targetDate.getUTCDate();
    const eth = gregToEth(gy, gm, gd);

    const row = tbody.insertRow();
    const c1 = row.insertCell(0);
    const c2 = row.insertCell(1);
    const c3 = row.insertCell(2);
    const c4 = row.insertCell(3);

    c1.textContent = item.en;
    c1.style.fontWeight = 'bold';
    c2.textContent = item.am;

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = shortEthMonths[eth.month] + ' ' + eth.day + ', ' + eth.year + ' ዓ.ም';
    c3.appendChild(badge);

    c4.textContent = gregMonthNames[gm - 1] + ' ' + gd + ', ' + gy;
  });
}

function renderSaintsGrid() {
  const query = document.getElementById('saintSearch').value.toLowerCase();
  const grid = document.getElementById('saintsGrid');
  grid.innerHTML = '';

  for (let day = 1; day <= 30; day++) {
    const s = monthlySaints[day];
    if (s.am.toLowerCase().includes(query) || s.en.toLowerCase().includes(query) || String(day) === query) {
      const tile = document.createElement('div');
      tile.className = 'saint-tile';

      const badge = document.createElement('span');
      badge.className = 'saint-num';
      badge.textContent = 'ቀን ' + day + ' / Day ' + day;

      const amDiv = document.createElement('div');
      amDiv.className = 'saint-am';
      amDiv.textContent = s.am;

      const enDiv = document.createElement('div');
      enDiv.className = 'saint-en';
      enDiv.textContent = s.en;

      tile.appendChild(badge);
      tile.appendChild(amDiv);
      tile.appendChild(enDiv);
      grid.appendChild(tile);
    }
  }
}

function renderFestivals() {
  const tbody = document.getElementById('festivalTable');
  tbody.innerHTML = '';

  annualFestivals.forEach(function (f) {
    const row = tbody.insertRow();
    const c1 = row.insertCell(0);
    const c2 = row.insertCell(1);
    const c3 = row.insertCell(2);
    const c4 = row.insertCell(3);

    c1.textContent = f.date;
    c1.style.fontWeight = 'bold';
    c2.textContent = f.en;
    c3.textContent = f.am;

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = f.type;
    c4.appendChild(badge);
  });
}

function setToday() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  document.getElementById('gregInput').value = yyyy + '-' + mm + '-' + dd;
  convertGregToEth();

  todayEthGlobal = gregToEth(yyyy, Number(mm), Number(dd));
  document.getElementById('ethYear').value = todayEthGlobal.year;
  document.getElementById('ethMonth').value = todayEthGlobal.month;
  document.getElementById('ethDay').value = todayEthGlobal.day;
  convertEthToGreg();

  document.getElementById('calMonthSelect').value = todayEthGlobal.month;
  document.getElementById('calYearInput').value = todayEthGlobal.year;
  document.getElementById('feastYearInput').value = todayEthGlobal.year;

  document.getElementById('todayBanner').textContent =
    'Today: ' + shortEthMonths[todayEthGlobal.month] + ' ' + todayEthGlobal.day + ', ' + todayEthGlobal.year + ' ዓ.ም  |  ' +
    gregMonthNames[Number(mm) - 1] + ' ' + Number(dd) + ', ' + yyyy + ' G.C.';
}

window.onload = function () {
  populateMonthSelects();
  setToday();
  calculateAge();
  renderMonthGrid();
  renderMovableFeasts();
  renderSaintsGrid();
  renderFestivals();
};

