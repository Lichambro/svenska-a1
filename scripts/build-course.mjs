import fs from 'node:fs';

const rawDays = JSON.parse(fs.readFileSync('scripts/synced-days.json', 'utf8'));

// 1. Metadata: Ukrainian descriptive titles & 8 thematic modules
const MODULES = [
  { id: 1, titleUk: 'Знайомство, числа та час', titleSv: 'Hälsningar, siffror & tid', days: [1, 10] },
  { id: 2, titleUk: 'Дати, тиждень і родина', titleSv: 'Datum, vecka & familj', days: [11, 20] },
  { id: 3, titleUk: 'Робота, навчання та плани', titleSv: 'Jobb, studier & framtid', days: [21, 27] },
  { id: 4, titleUk: 'Їжа, покупки та кафе', titleSv: 'Mat, affär & fika', days: [28, 38] },
  { id: 5, titleUk: 'Кольори, одяг і магазин', titleSv: 'Färger, kläder & shopping', days: [39, 49] },
  { id: 6, titleUk: 'Школа, уроки та питання', titleSv: 'Skolan, lektioner & frågor', days: [50, 56] },
  { id: 7, titleUk: 'Минулий час, порядок слів і дім', titleSv: 'Preteritum, ordföljd & hem', days: [57, 67] },
  { id: 8, titleUk: 'Ферма, займенники, погода й пори року', titleSv: 'Bondgård, pronomen & väder', days: [68, 80] },
];

const DAY_TITLES_UK = {
  1: 'Привітальні фрази',
  2: 'Добрий ранок і прощання',
  3: 'Кава, чай і ввічливість',
  4: 'Як тебе звати?',
  5: 'Де ти живеш?',
  6: 'Числівники 0–1000',
  7: 'Мови світу',
  8: 'Якими мовами ти розмовляєш?',
  9: 'Скільки тобі років?',
  10: 'Місяці року',
  11: 'Дата і місце народження',
  12: 'Порядкові числівники 1–31',
  13: 'Дні тижня',
  14: 'Що ти робиш у будні й вихідні?',
  15: 'Особові займенники та дієслово har',
  16: 'Моя сім’я: діти',
  17: 'Родина: чоловік, дружина, брати й сестри',
  18: 'Присвійні займенники min / mitt / mina',
  19: 'Родовий відмінок (-s) та родичі',
  20: 'Друзі, хлопець і дівчина',
  21: 'Школа та професії',
  22: 'Робота чи навчання?',
  23: 'Інтереси та займенники din / vilken',
  24: 'Після роботи й школи',
  25: 'Хатні справи та комп’ютер',
  26: 'Майбутній час (ska + інфінітив)',
  27: 'Танці, футбол і фотографія',
  28: 'Прийоми їжі протягом дня',
  29: 'Сніданок: хліб, масло, сир',
  30: 'Напої до їжі',
  31: 'Обід і покупки в магазині',
  32: 'Холодильник, морозилка і продукти',
  33: 'Фрукти та овочі: що нам потрібно?',
  34: 'Гроші й оплата',
  35: 'Накриваємо на стіл',
  36: 'Суботні солодощі (lördagsgodis)',
  37: 'Дорого чи дешево? Порівняння прикметників',
  38: 'Кафе чи ресторан? Голодний і ситий',
  39: 'Кольори',
  40: 'Узгодження прикметників (en / ett / множина)',
  41: 'Купуємо одяг: розміри',
  42: 'Примірка: великий, малий, занадто',
  43: 'Одяг: визначена і невизначена форма',
  44: 'Одяг та аксесуари (4 форми іменників)',
  45: 'Годинник, шкарпетки, взуття',
  46: 'Зворотні дієслова одягання',
  47: 'На касі: карткою чи Swish?',
  48: 'Обмін одягу та чек',
  49: 'Повернення покупки та займенники den/det/dem',
  50: 'Школа й улюблені предмети (lära sig)',
  51: 'Класна кімната і словник',
  52: 'У класі: парти, вікна та ett-слова',
  53: 'Слухаємо і робимо нотатки',
  54: 'Домашні завдання та тести',
  55: 'Запитання та відповіді на уроці',
  56: 'Складно чи легко? Пояснення',
  57: 'Порядок слів (V2) і минулий час (Preteritum)',
  58: 'Що ти робив учора й торік?',
  59: 'Читання та університет',
  60: 'Як швидше вивчити шведську',
  61: 'Мій дім: прямий і зворотний порядок слів',
  62: 'Кімнати в домі та квартирі',
  63: 'Ванна кімната й душ',
  64: 'Моя спальня: меблі та кольори',
  65: 'Деталі кімнати: штори, шухляди, рослини',
  66: 'Час спати! (lägga sig / sova)',
  67: 'Сад і вулиця перед будинком',
  68: 'Життя на фермі в селі',
  69: 'Домашні тварини та улюбленці',
  70: 'Усі присвійні займенники',
  71: 'Об’єктні займенники (mig, dig, honom...)',
  72: 'Яка сьогодні погода?',
  73: 'Вітер і сніг',
  74: 'Температура, хмари й мороз',
  75: 'Гроза, грім і блискавка',
  76: 'Прогноз погоди по Швеції',
  77: 'Пори року: зима',
  78: 'Весна та велосипеди',
  79: 'Літо, озера й відпустка',
  80: 'Осінь і збір врожаю',
};

function getModuleForDay(day) {
  return MODULES.find((m) => day >= m.days[0] && day <= m.days[1])?.id ?? 1;
}

// 2. Curated Ukrainian text & translation fixes (preserves author's meaning, fixes machine translation & typos)
const UK_EXACT_FIXES = {
  'чоловік': 'узагальнено: люди / хтось', // only applied when sv === 'man'
};

function cleanUkGeneral(uk) {
  let s = uk
    .replace(/,,+/g, ',')
    .replace(/\)\)+/g, ')')
    .replace(/:\s*:/g, ':')
    .replace(/\s+([,?!.])/g, '$1')
    .replace(/xодити/g, 'ходити')
    .replace(/нe\b/g, 'не')
    .replace(/Kим/g, 'Ким')
    .replace(/Kава/g, 'Кава')
    .replace(/kупую/g, 'купую')
    .replace(/Hам/g, 'Нам')
    .replace(/Hема/g, 'Нема')
    .replace(/i\s/g, 'і ')
    .replace(/\bi\b/g, 'і')
    .replace(/матірмамина/g, 'матір')
    .replace(/покупи\b/g, 'покупки')
    .replace(/неробочій/g, 'неробочий')
    .replace(/Мальмё/g, 'Мальме')
    .replace(/першего травня/g, 'першого травня')
    .replace(/сердце/g, 'серце')
    .replace(/перекусюю/g, 'перекушую')
    .replace(/пью\b/g, "п'ю")
    .replace(/два бутерброда/g, 'два бутерброди')
    .replace(/два апельсина/g, 'два апельсини')
    .replace(/два ножа/g, 'два ножі')
    .replace(/два банана/g, 'два банани')
    .replace(/два томата/g, 'два помідори')
    .replace(/два сукні/g, 'дві сукні')
    .replace(/38го/g, '38-го')
    .replace(/однягатися/g, 'одягатися')
    .replace(/На васі/g, 'На вас')
    .replace(/жовтихі/g, 'жовтих')
    .replace(/одягаєтья/g, 'одягається')
    .replace(/візбму/g, 'візьму')
    .replace(/зберегігати/g, 'зберігати')
    .replace(/цитаю\b/g, 'читаю')
    .replace(/використовивати/g, 'використовувати')
    .replace(/повернив\b/g, 'повернув')
    .replace(/оскілки/g, 'оскільки')
    .replace(/множинf/g, 'множина')
    .replace(/2-а другий/g, '2-й другий')
    .replace(/19-е /g, '19-й ')
    .replace(/20-е /g, '20-й ')
    .replace(/24-е /g, '24-й ')
    .replace(/30-е /g, '30-й ')
    .replace(/дієслово\s+що/g, 'дієслово, що')
    .replace(/зрозуміти\s*,\s*читати/g, 'зрозуміти, читати')
    .replace(/словом з артиклем ett/g, 'слова з артиклем ett')
    .replace(/за дівчинка\./g, 'за дівчинку.')
    .replace(/ЧЕРВОНА/g, 'червоний')
    .replace(/\bЗелений\b/g, 'зелений')
    .replace(/\bБілий\b/g, 'білий')
    .replace(/сестра брата/g, 'сестра батька')
    .replace(/використовую ться/g, 'використовуються')
    .replace(/ett- слов:/g, 'ett-слів:')
    .replace(/Fika - Fiked/g, 'пити каву (fika) – пив(-ла) каву (fikade)')
    .replace(/Відображає дієслова:/g, 'Зворотні дієслова:')
    .replace(/взяти,\s*жовтий/g, 'взяти, жовтий')
    .replace(/Єнні\./g, 'Джіні.')
    .replace(/Аса\./g, 'Оса.')
    .replace(/вдома!/g, 'вдома!')
    .replace(/вдомa!/g, 'вдома!')
    .replace(/\s+/g, ' ')
    .trim();
  return s;
}

// Specific pair-level fixes keyed by exact Swedish text (trimmed)
const PAIR_UK_FIXES = {
  'man': 'узагальнена особа («люди / хтось / можна»)',
  'Man har': 'У людей є / мають (узагальнено)',
  'Ni har': 'Ви маєте (множина / ввічливо)',
  'man klär på sig': 'одягаються (узагальнено)',
  'Man lär sig nya saker.': 'Людина вчиться новому / Вчаться новому.',
  'På lördagar äter man godis:': 'По суботах їдять солодощі:',
  'Man kan bada i sjöarna.': 'В озерах можна купатися.',
  'heta': 'зватися / називатися',
  'det är, heta,': 'це є, зватися,',
  'din lärare, min lärare,': 'твій вчитель, мій вчитель,',
  'vilka, bästa, franska,': 'які, найкращі, французька,',
  'språk, vill, även, arabiska': 'мова, хочеться/хочу, також, арабська',
  'jag lär mig': 'я вчуся',
  'du lär dig': 'ти вчишся',
  'han lär sig': 'він вчиться',
  'vi lär oss': 'ми вчимося',
  'ni lär er': 'ви вчитеся',
  'de lär sig': 'вони вчаться',
  'ett ämne': 'предмет (у школі) / тема',
  'ämnet': 'предмет / тема (означ.)',
  'ämnen': 'предмети / теми',
  'ämnena': 'предмети / теми (означ.)',
  'Skolan är rolig.': 'Школа цікава / весела.',
  'Vilka är dina bästa ämnen?': 'Які твої улюблені предмети?',
  'Mina bästa ämnen är franska, engelska och svenska.': 'Мої найкращі предмети — французька, англійська та шведська.',
  'Jag tycker om att läsa många kurser på universitetet.': 'Мені подобається вивчати багато курсів в університеті.',
  'finnas - finns': 'існувати / знаходитися — є (det finns)',
  'gå - går': 'йти / ходити — йду, ходжу',
  'gå': 'йти / ходити',
  'för': 'занадто (перед прикметником) / для',
  'billig': 'дешевий',
  'dyr': 'дорогий',
  'gult (ett ord)': 'жовте (ett-слово)',
  'blått (ett-ord)': 'синє (ett-слово)',
  'grönt (ett-ord)': 'зелене (ett-слово)',
  'vitt (ett-ord)': 'біле (ett-слово)',
  'svart (ett-ord)': 'чорне (ett-слово)',
  'rött (ett-ord)': 'червоне (ett-слово)',
  'brunt (ett-ord)': 'коричневе (ett-слово)',
  'grått (ett-ord)': 'сіре (ett-слово)',
  'mörkt (ett-ord)': 'темне (ett-слово)',
  'ljust (ett-ord)': 'світле (ett-слово)',
  'viktigt (ett-ord)': 'важливе (ett-слово)',
  'snabbt': 'швидке / швидко',
  'tjockt (ett-ord)': 'товсте (ett-слово)',
  'tunt (ett-ord)': 'тонке (ett-слово)',
  'långt (ett-ord)': 'довге (ett-слово)',
  'kort (ett-ord)': 'коротке (ett-слово)',
  'olikt (ett-ord)': 'різне (ett-слово)',
  'riktigt (ett-ord)': 'справжнє (ett-слово)',
  'helt (ett-ord)': 'ціле (ett-слово)',
  '(det ersätter ett-ord)': '(det замінює іменник середнього роду ett)',
  '(den ersätter en-ord)': '(den замінює іменник загального роду en)',
  'Jag har ett jobb. Jag tycker om det.': 'У мене є робота. Вона мені подобається.',
  'Jag tycker om det.': 'Мені це (воно) подобається.',
  'Jag vill ha tröjan. Jag tycker om den.': 'Я хочу светр. Він мені подобається.',
  'Jag vill ha tröjan.': 'Я хочу цей светр.',
  'Tycker ni om att städa?': 'Ви любите прибирати?',
  'Vad ska ni göra nästa år?': 'Що ви збираєтеся робити наступного року?',
  'Vad ska du göra nästa vecka?': 'Що ти збираєшся робити наступного тижня?',
  'Vad ska du göra nästa torsdag?': 'Що ти збираєшся робити наступного четверга?',
  'Ska du laga mat?': 'Ти збираєшся готувати?',
  'Ska du laga mat i morgon?': 'Ти збираєшся готувати завтра?',
  '- Ska du laga mat?': '- Ти збираєшся готувати?',
  '- Ska du laga mat i morgon?': '- Ти збираєшся готувати завтра?',
  'mycket, snö, gatorna, blåsa,': 'багато, сніг, вулиці, дути/віяти,',
  'plocka': 'збирати (фрукти, квіти)',
  'ett prov': 'тест / іспит',
  'ett prov - två prov': 'один тест - два тести',
  'göra - gjort': 'робити — зробив (göra - gjorde; supinum: gjort)',
  'fika': 'пити каву зі смаколиком (фі́ка)',
  'Jag fikar.': 'Я п’ю каву зі смаколиком (фі́каю).',
  'äta middag': 'вечеряти (основна вечірня трапеза)',
  'äta kvällsmat': 'пізня вечеря / легкий вечірній перекус',
  'possessiva pronomen': 'присвійні займенники',
  'duschar': 'душі',
  'duscharna': 'душі (означ.)',
  'sova (infinitiv)': 'спати (інфінітив)',
  'jag sover (presens)': 'я сплю (теперішній час)',
  'jag sov (preteritum)': 'я спав(-ла) (минулий час)',
  'Man kan ta av sig de tjocka vinterkläderna och ta på sig tunnare kläder.':
    'Можна зняти теплий зимовий одяг і вдягнути легший.',
  'Är det dåligt väder?': 'Погода погана?',
  'känna': 'знати (людину) / відчувати',
  'plugga (studera)': 'вчитися (розмовне слово для studera)',
  'nästa': 'наступний / наступна / наступне',
  'en faster': 'тітка (сестра батька)',
  'en moster': 'тітка (сестра матері)',
  'en farmor': 'бабуся (татова мама)',
  'en mormor': 'бабуся (мамина мама)',
  'en farfar': 'дідусь (татів батько)',
  'en morfar': 'дідусь (мамин батько)',
  'en farbror': 'дядько (брат батька)',
  'en morbror': 'дядько (брат матері)',
  'din, ditt, dina, vilken, vilket, vilka': 'твій/твоє/твої (ваш), який/яке/які',
  'din – ditt – dina': 'твій – твоє – твої (ваш)',
  'en-ord – din, en film, din film': 'en-слово – din, en film, din film (твій фільм)',
  'ett-ord – ditt, ett intresse, ditt intresse': 'ett-слово – ditt, ett intresse, ditt intresse (твій інтерес)',
  'plural – dina, dina filmer, dina intressen': 'множина – dina, dina filmer, dina intressen (твої фільми/інтереси)',
  'Vilken film tycker du om?': 'Який фільм тобі подобається?',
  'Vilket är ditt intresse?': 'Який твій інтерес (чим ти цікавишся)?',
  'kavajen': 'піджак (означ.)',
  '(två) kavajer': '(два) піджаки',
  'kavajerna': 'піджаки (означ.)',
  'hel': 'цілий / весь',
  'hel (en-ord)': 'цілий / весь (en-слово)',
};

function fixPair(sv, uk) {
  const s = sv.trim();
  if (PAIR_UK_FIXES[s]) return PAIR_UK_FIXES[s];
  return cleanUkGeneral(uk);
}

// 3. Pre-process specific 3-4 known wrap/shift glitches in synced-days.json
for (const d of rawDays) {
  // Fix D18 split header: "När används min, mitt, mina? (possessiva" + "pronomen)"
  if (d.day === 18) {
    const idx = d.rows.findIndex((r) => r.sv.startsWith('När används min'));
    if (idx !== -1 && d.rows[idx + 1]?.sv === 'pronomen)') {
      d.rows[idx].sv += ' ' + d.rows[idx + 1].sv;
      d.rows[idx].uk = 'Коли використовуються займенники min / mitt / mina (присвійні займенники)?';
      d.rows.splice(idx + 1, 1);
    }
  }
  // Fix D33 split line on p21
  if (d.day === 33) {
    const idx = d.rows.findIndex((r) => r.sv === '- Jag behöver potatis. Har vi potatis?');
    if (idx !== -1 && d.rows[idx + 1]?.sv === '- Nej, vi har inte potatis.') {
      d.rows[idx].uk = '— Мені потрібна картопля. У нас є картопля?';
      d.rows[idx + 1].uk = '— Ні, у нас немає картоплі.';
    }
  }
  // Fix D41 split line on p27
  if (d.day === 41) {
    const idx = d.rows.findIndex((r) => r.sv.startsWith('- Okej, här har du en klänning'));
    if (idx !== -1 && d.rows[idx + 1]?.sv.startsWith('38.')) {
      d.rows[idx].sv = '- Okej, här har du en klänning i storlek 38.';
      d.rows[idx + 1].sv = '- Tack så mycket.';
      d.rows[idx + 1].uk = '- Дуже дякую.';
    }
  }
  // Fix D44 & D45 noun table shift on p30
  if (d.day === 44) {
    d.rows = [
      { page: 30, sv: 'Nya ord:', uk: 'Нові слова:' },
      { page: 30, sv: 'obestämd form singular - en hatt', uk: 'невизначена форма, однина — капелюх' },
      { page: 30, sv: 'bestämd form singular – hatten', uk: 'визначена форма, однина — капелюх' },
      { page: 30, sv: 'obestämd form plural - (två) hattar', uk: 'невизначена форма, множина — (два) капелюхи' },
      { page: 30, sv: 'bestämd form plural - hattarna', uk: 'визначена форма, множина — капелюхи' },
      { page: 30, sv: 'en kavaj', uk: 'піджак' },
      { page: 30, sv: 'kavajen', uk: 'піджак (означ.)' },
      { page: 30, sv: '(två) kavajer', uk: '(два) піджаки' },
      { page: 30, sv: 'kavajerna', uk: 'піджаки (означ.)' },
      { page: 30, sv: 'en mössa', uk: 'шапка' },
      { page: 30, sv: 'mössan', uk: 'шапка (означ.)' },
      { page: 30, sv: '(två) mössor', uk: '(дві) шапки' },
      { page: 30, sv: 'mössorna', uk: 'шапки (означ.)' },
      { page: 30, sv: 'en keps', uk: 'кепка' },
      { page: 30, sv: 'kepsen', uk: 'кепка (означ.)' },
      { page: 30, sv: '(två) kepsar', uk: '(дві) кепки' },
      { page: 30, sv: 'kepsarna', uk: 'кепки (означ.)' },
      { page: 30, sv: 'ett par glasögon / glasögon', uk: 'окуляри' },
      { page: 30, sv: 'glasögonen (finns bara i plural)', uk: 'окуляри (використовується лише у множині)' },
    ];
  }
  if (d.day === 45) {
    d.rows = [
      { page: 30, sv: 'Nya ord:', uk: 'Нові слова:' },
      { page: 30, sv: 'obestämd form singular - en klocka', uk: 'невизначена форма, однина — годинник' },
      { page: 30, sv: 'bestämd form singular - klockan', uk: 'визначена форма, однина — годинник' },
      { page: 30, sv: 'obestämd form plural - (två) klockor', uk: 'невизначена форма, множина — (два) годинники' },
      { page: 30, sv: 'bestämd form plural - klockorna', uk: 'визначена форма, множина — годинники' },
      { page: 30, sv: 'en strumpa', uk: 'шкарпетка' },
      { page: 30, sv: 'strumpan', uk: 'шкарпетка (означ.)' },
      { page: 30, sv: '(två) strumpor', uk: '(дві) шкарпетки' },
      { page: 31, sv: 'strumporna', uk: 'шкарпетки (означ.)' },
      { page: 31, sv: 'en rock', uk: 'пальто' },
      { page: 31, sv: 'rocken', uk: 'пальто (означ.)' },
      { page: 31, sv: '(två) rockar', uk: '(два) пальта' },
      { page: 31, sv: 'rockarna', uk: 'пальта (означ.)' },
      { page: 31, sv: 'en sko', uk: 'черевик' },
      { page: 31, sv: 'skon', uk: 'черевик (означ.)' },
      { page: 31, sv: '(två) skor', uk: '(два) черевики' },
      { page: 31, sv: 'skorna', uk: 'черевики (означ.)' },
      { page: 31, sv: 'en T-shirt', uk: 'футболка' },
      { page: 31, sv: 'T-shirten', uk: 'футболка (означ.)' },
      { page: 31, sv: '(två) T-shirts', uk: '(дві) футболки' },
      { page: 31, sv: 'T-shirtsen', uk: 'футболки (означ.)' },
    ];
  }
}

// 4. Split any accidentally merged 2-sentence rows where both sides have matching sentence counts
function splitMergedSentences(rows) {
  const out = [];
  for (const r of rows) {
    // Only split if it's clearly multiple sentences (not dialogue headers/grammar) and counts match
    const svParts = r.sv.split(/(?<=[.?!])\s+(?=[A-ZÅÄÖ-])/).filter(Boolean);
    const ukParts = r.uk.split(/(?<=[.?!])\s+(?=[А-ЯІЇЄҐA-Z—-])/).filter(Boolean);
    if (
      svParts.length > 1 &&
      svParts.length === ukParts.length &&
      !/^Förklaring:|^Repetition|^Nya ord/i.test(r.sv)
    ) {
      for (let k = 0; k < svParts.length; k++) {
        out.push({ ...r, sv: svParts[k].trim(), uk: ukParts[k].trim() });
      }
    } else {
      out.push(r);
    }
  }
  return out;
}

// 5. Parse each Day into structured fields
function parseDay(d) {
  const rows = splitMergedSentences(d.rows).map((r) => ({
    ...r,
    sv: r.sv.trim(),
    uk: fixPair(r.sv, r.uk),
  }));

  const repetition = [];
  const words = [];
  const sentences = [];
  const grammar = [];

  let mode = 'auto'; // 'repetition' | 'words' | 'grammar' | 'sentences' | 'auto'
  // Special days without "Nya ord:" header
  if ([6, 10, 12, 13].includes(d.day)) mode = 'words';
  if (d.day === 70) mode = 'words';

  let curGrammar = null;
  const pushGrammarLine = (titleSv, titleUk, sv, uk) => {
    if (!curGrammar) {
      curGrammar = { titleSv, titleUk, lines: [] };
      grammar.push(curGrammar);
    }
    if (sv || uk) curGrammar.lines.push({ sv, uk });
  };

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const sv = r.sv;
    const uk = r.uk;

    // Detect section transitions
    if (/^(Repetition av ord|repetition av ord|Repetera ord):?/i.test(sv)) {
      curGrammar = null;
      mode = 'repetition';
      const restSv = sv.replace(/^(Repetition av ord|repetition av ord|Repetera ord):?\s*/i, '');
      const restUk = uk.replace(/^(Повторення слів|Повторюємо слова|Повторіть слова)\s*:?\s*/i, '');
      if (restSv) {
        repetition.push({ sv: restSv, uk: restUk });
      }
      continue;
    }

    if (/^(Fem ord|Orden|orden|Nya ord|De nya orden):?/i.test(sv)) {
      curGrammar = null;
      mode = 'words';
      const restSv = sv.replace(/^(Fem ord|Orden|orden|Nya ord|De nya orden):?\s*/i, '');
      const restUk = uk.replace(/^(П'ять слів|Слова|Нові слова)\s*:?\s*/i, '');
      if (restSv) {
        // Comma-separated inline word list (Days 1-9, 11, 15)
        const svTokens = restSv.split(/,\s*/).map((s) => s.trim()).filter(Boolean);
        const ukTokens = restUk.split(/,\s*/).map((s) => s.trim()).filter(Boolean);
        if (svTokens.length > 1 && svTokens.length === ukTokens.length) {
          svTokens.forEach((t, idx) => {
            words.push(buildWord(d.day, words.length + 1, t, fixPair(t, ukTokens[idx])));
          });
        } else {
          words.push(buildWord(d.day, words.length + 1, restSv, fixPair(restSv, restUk)));
        }
      }
      continue;
    }

    if (/^(Förklaring|Grammatik|grammatik|När används|Komparera|Komparation|Rak ordföljd|personliga pronomen objektsformen)/i.test(sv)) {
      mode = 'grammar';
      curGrammar = { titleSv: sv, titleUk: uk, lines: [] };
      grammar.push(curGrammar);
      continue;
    }

    if (/^(Dialog|Scen)\s*\d*:?$/i.test(sv)) {
      curGrammar = null;
      mode = 'sentences';
      continue;
    }

    // Detect transition from repetition -> sentences (when no "Nya ord:" follows, e.g., Day 12)
    const looksLikeSentence =
      /^[-–—]/.test(sv) ||
      (/[.?!]$/.test(sv) && sv.split(/\s+/).length >= 2) ||
      /^[A-ZÅÄÖ][a-zåäö]+\s+(är|har|heter|bor|talar|gör|går|jobbar|arbetar|tycker|äter|dricker|ska|kan|vill|får|läser|skriver|lyssnar|besöker|ger|hittar|känner|möter|regnar|blåser|snöar|blir|finns)\b/.test(sv);

    if (mode === 'repetition') {
      // Check if we actually entered sentences or grammar without Nya ord header
      if (looksLikeSentence && !sv.endsWith(',')) {
        mode = 'sentences';
      } else {
        repetition.push({ sv, uk });
        continue;
      }
    }

    if (mode === 'grammar') {
      // Check if sentences started after grammar block, or if "Nya ord:" didn't appear
      if (/^[-–—]/.test(sv) || (d.day === 40 && !/(en-ord|ett-ord|plural)/i.test(sv) && /^(en |ett |två )/.test(sv))) {
        // Keep adjective agreement examples inside grammar or words
      }
      // On Day 23, "Grammatik: possessiva pronomen" ends the day after sentences;
      // On Day 49, "Grammatik – den, det, dem" ends the day with examples;
      // On Day 57, "verb i preteritum" is a verb table!
      if (/^verb i preteritum/i.test(sv)) {
        curGrammar = null;
        mode = 'words';
        continue;
      }
      if (/^[-–—]/.test(sv) || (/^[A-ZÅÄÖ].*[.?!]$/.test(sv) && sv.split(/\s+/).length >= 4 && d.day !== 1 && d.day !== 24 && d.day !== 49 && d.day !== 57 && d.day !== 61)) {
        curGrammar = null;
        mode = 'sentences';
      } else {
        pushGrammarLine(curGrammar.titleSv, curGrammar.titleUk, sv, uk);
        continue;
      }
    }

    if (mode === 'words') {
      // Did we transition into sentences?
      const isDialogueStart = /^[-–—]/.test(sv) || /^(Pojken|Flickan|Kvinnan|Mannen|Anders|Anna|I klädaffären):/i.test(sv);
      const isFullSentence =
        /[.?!]$/.test(sv) &&
        sv.split(/\s+/).length >= 3 &&
        !/^(Man säger även|Ett-ord som|obestämd|bestämd)/i.test(sv) &&
        !(d.day === 1 && /^Bra/.test(sv)) &&
        !(d.day === 44 && /plural\)$/.test(sv));

      // Special: Day 15 pronoun conjugation table (`Jag har`, `Du har`...) -> keep in words/grammar!
      // Special: Day 46 Presens table (`jag klär på mig`...) -> keep in words/grammar!
      // Special: Day 50 `jag lär mig`... -> keep in words!
      if (isDialogueStart || isFullSentence) {
        mode = 'sentences';
      } else {
        // Check if it's a 4-form noun group continuation or 3-form verb continuation or adj group
        if (tryMergeIntoPreviousWord(words, sv, uk, d.day)) {
          continue;
        }
        // Skip header-only labels like "Presens" or "reflexivt verb:"
        if (/^(Presens|reflexivt verb:|Grammatik|Komparera|Komparation)/i.test(sv)) {
          continue;
        }
        words.push(buildWord(d.day, words.length + 1, sv, uk));
        continue;
      }
    }

    // Default / sentences mode
    // Check Day 2 sentence-like note "Man säger även: Vi ses senare!"
    if (d.day === 2 && /^Man säger även:/i.test(sv)) {
      sentences.push({
        id: `d${d.day}-s${sentences.length + 1}`,
        day: d.day,
        sv: 'Vi ses senare!',
        uk: 'До зустрічі! Побачимось!',
        isDialogue: false,
      });
      continue;
    }

    if (/^(Gör likadant på:|Gör så här)/i.test(sv)) {
      grammar.push({ titleSv: sv, titleUk: uk, lines: [] });
      continue;
    }

    const isDialogue = /^[-–—]/.test(sv) || /^(Pojken|Flickan|Kvinnan|Mannen|Anders|Anna):/.test(sv);
    sentences.push({
      id: `d${d.day}-s${sentences.length + 1}`,
      day: d.day,
      sv: sv.replace(/^[-–—]\s*/, ''),
      uk: uk.replace(/^[-–—]\s*/, ''),
      isDialogue,
    });
  }

  return {
    day: d.day,
    module: getModuleForDay(d.day),
    titleSv: d.svTitle,
    titleUk: `День ${d.day} — ${DAY_TITLES_UK[d.day] || d.ukTitle}`,
    repetition: flattenRepetition(repetition),
    words,
    sentences,
    grammar,
  };
}

function flattenRepetition(repRows) {
  const items = [];
  for (const r of repRows) {
    const svParts = r.sv.split(/,\s*/).map((s) => s.trim()).filter(Boolean);
    const ukParts = r.uk.split(/,\s*/).map((s) => s.trim()).filter(Boolean);
    if (svParts.length === ukParts.length) {
      svParts.forEach((sv, i) => items.push({ sv, uk: ukParts[i] }));
    } else {
      items.push({ sv: r.sv.replace(/,\s*$/, ''), uk: r.uk.replace(/,\s*$/, '') });
    }
  }
  return items;
}

function detectPos(sv, day) {
  if (day === 6 && /^\d+\s/.test(sv)) return 'number';
  if (day === 12 && /^\d+:/.test(sv)) return 'ordinal';
  if (/^(en|ett)\s+/i.test(sv)) return 'noun';
  if (/^(jag|du|han|hon|man|vi|ni|de|mig|dig|honom|henne|oss|er|dem|min|mitt|mina|din|ditt|dina|sin|sitt|sina|hans|hennes|vår|vårt|våra|ert|era|deras)\b/i.test(sv)) return 'pronoun';
  if (/\((en-ord|ett-ord|plural)\)/i.test(sv)) return 'adj';
  if (/^[a-zåäö]+\s+[–-]\s+[a-zåäö]+$/i.test(sv)) return 'verb';
  if (/\((infinitiv|presens|preteritum)\)/i.test(sv)) return 'verb';
  return 'other';
}

function buildWord(day, idx, sv, uk) {
  const pos = detectPos(sv, day);
  const w = {
    id: `d${day}-w${idx}`,
    day,
    sv,
    uk,
    pos,
  };

  // Extract gender & noun pair like "en dotter - två döttrar" or "ett bröd – brödet - två bröd"
  const enMatch = sv.match(/^(en|ett)\s+([^\s–]+?)(?:\s+[–-]\s+([^\s–]+?))?(?:\s+[–-]\s+(?:två|flera)\s+([^\s–]+))?$/i);
  if (enMatch && !/^(en|ett)\s+par\b/i.test(sv)) {
    w.gender = enMatch[1].toLowerCase();
    w.pos = 'noun';
    const base = `${w.gender} ${enMatch[2]}`;
    if (enMatch[3] && !/^(två|flera)$/i.test(enMatch[3])) {
      w.forms = { indefSg: base, defSg: enMatch[3] };
      if (enMatch[4]) w.forms.indefPl = enMatch[4];
    } else {
      const plMatch = sv.match(/(?:två|flera)\s+([a-zåäöA-ZÅÄÖ-]+)/i);
      const defMatch = sv.match(/^.+?\s+[–-]\s+([a-zåäöA-ZÅÄÖ-]+)\s*$/);
      w.forms = { indefSg: base };
      if (plMatch) w.forms.indefPl = plMatch[1];
      else if (defMatch && !defMatch[1].includes(' ')) w.forms.defSg = defMatch[1];
    }
    w.sv = base;
    w.uk = uk.split(/\s+[–-]\s+/)[0].replace(/^(один|одна|одне)\s+/i, '').trim() || uk;
  }

  // Handle "obestämd form singular - en hatt"
  const obestMatch = sv.match(/^obestämd form singular\s*[–-]\s*(en|ett)\s+(.+)$/i);
  if (obestMatch) {
    w.gender = obestMatch[1].toLowerCase();
    w.pos = 'noun';
    w.sv = `${w.gender} ${obestMatch[2].trim()}`;
    w.forms = { indefSg: w.sv };
    w.uk = uk.replace(/^невизначена форма,\s*однина\s*[—–-]?\s*/i, '').trim();
  }

  // Handle verb pair "arbeta - arbetar" (presens) vs preteritum day 57 "byta - bytte"
  const verbPair = sv.match(/^([a-zåäö]+(?:\s+[a-zåäö]+)?)\s*[–-]\s*([a-zåäö]+(?:\s+[a-zåäö]+)?)$/i);
  if (verbPair && !enMatch && !obestMatch && pos !== 'noun') {
    const [, v1, v2] = verbPair;
    if (day === 57) {
      w.pos = 'verb';
      w.sv = v1;
      w.forms = { infinitiv: v1, preteritum: v2 };
    } else if (/^(söder|väster|öster|norr)$/i.test(v1)) {
      w.pos = 'other';
    } else if (v2.endsWith('r') || v2 === 'kan' || v2 === 'vill' || v2 === 'ska' || v2 === 'får' || v2 === 'finns') {
      w.pos = 'verb';
      w.sv = v1;
      w.forms = { infinitiv: v1, presens: v2 };
      w.uk = uk.split(/\s*[–-]\s*/)[0].trim();
    }
  }

  // Handle "(infinitiv)" style verbs from Day 60, 66, 71, 78, 79, 80
  if (/\(infinitiv\)/i.test(sv)) {
    w.pos = 'verb';
    const base = sv.replace(/\s*\(infinitiv\)/i, '').trim();
    w.sv = base;
    w.forms = { infinitiv: base };
    w.uk = uk.replace(/\s*\(інфінітив\)/i, '').trim();
  }

  // Handle adjective "(en-ord)"
  const adjEn = sv.match(/^([a-zåäö]+)\s*\(en-ord\)/i);
  if (adjEn) {
    w.pos = 'adj';
    w.sv = adjEn[1];
    w.forms = { enForm: adjEn[1] };
    w.uk = uk.replace(/\s*\(en-слово\)|\s*\(загальний рід\)|\s*\(одне слово\)/gi, '').trim();
  }

  return w;
}

function tryMergeIntoPreviousWord(words, sv, uk, day) {
  const prev = words[words.length - 1];
  if (!prev) return false;

  // 1. Noun 4-form continuation: bestämd sg, indef pl, def pl
  if (prev.pos === 'noun' && prev.forms) {
    const strippedPrefix = sv
      .replace(/^bestämd form singular\s*[–-]\s*/i, '')
      .replace(/^obestämd form plural\s*[–-]\s*/i, '')
      .replace(/^bestämd form plural\s*[–-]\s*/i, '');
    const cleanForm = strippedPrefix
      .replace(/^\(två\)\s+/i, '')
      .replace(/^två\s+/i, '')
      .trim();

    // Ensure it doesn't start a new noun or pronoun or sentence
    if (
      !/^(en |ett |jag |du |han |hon |vi |ni |de |ett par )/i.test(strippedPrefix) &&
      !strippedPrefix.includes(' - ') &&
      cleanForm.split(/\s+/).length <= 2
    ) {
      if (!prev.forms.defSg) {
        prev.forms.defSg = cleanForm;
        return true;
      }
      if (!prev.forms.indefPl) {
        prev.forms.indefPl = cleanForm;
        return true;
      }
      if (!prev.forms.defPl) {
        prev.forms.defPl = cleanForm;
        return true;
      }
    }
  }

  // 2. Verb 3-form continuation: presens & preteritum (Days 60, 66, 71, 72-80)
  if (prev.pos === 'verb' && prev.forms && !prev.forms.preteritum) {
    const cleaned = sv.replace(/\s*\((presens|preteritum)\)/i, '').trim();
    if (/^(jag|det)\s+/i.test(cleaned) || prev.sv === 'sova' || prev.sv === 'berätta' || prev.sv === 'besöka') {
      const bareVerb = cleaned.replace(/^(jag|det)\s+/i, '').trim();
      if (!prev.forms.presens) {
        prev.forms.presens = bareVerb;
        return true;
      }
      if (!prev.forms.preteritum) {
        prev.forms.preteritum = bareVerb;
        return true;
      }
    }
  }

  // 3. Adjective agreement continuation: ett-ord, plural, comparative, superlative
  if (prev.pos === 'adj' && prev.forms) {
    const ettM = sv.match(/^([a-zåäö]+)\s*\(ett-ord\)/i);
    if (ettM && !prev.forms.ettForm) {
      prev.forms.ettForm = ettM[1];
      return true;
    }
    const plM = sv.match(/^([a-zåäö]+)\s*\(plural\)/i);
    if (plM && !prev.forms.pluralForm) {
      prev.forms.pluralForm = plM[1];
      return true;
    }
    // Check plain ett/plural lines right after en-form (e.g. Day 51 snabb/snabbt/snabba, Day 64 molnig/molnigt/molniga)
    if (!prev.forms.ettForm && (sv === prev.sv + 't' || sv === prev.sv.replace(/d$/, 'tt') || sv === prev.sv + 'tt' || sv === 'litet')) {
      prev.forms.ettForm = sv;
      return true;
    }
    if (!prev.forms.pluralForm && (sv === prev.sv + 'a' || sv === 'små' || sv === 'lila' || sv === 'rosa')) {
      prev.forms.pluralForm = sv;
      return true;
    }
  }

  return false;
}

const parsedDays = rawDays.map(parseDay);

// Stats check
let totalWords = 0;
let totalSentences = 0;
let totalNounsWithForms = 0;
let totalVerbsWithForms = 0;
for (const d of parsedDays) {
  totalWords += d.words.length;
  totalSentences += d.sentences.length;
  totalNounsWithForms += d.words.filter((w) => w.pos === 'noun' && w.forms?.defSg).length;
  totalVerbsWithForms += d.words.filter((w) => w.pos === 'verb' && (w.forms?.presens || w.forms?.preteritum)).length;
}

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync(
  'src/data/course.json',
  JSON.stringify({ modules: MODULES, days: parsedDays }, null, 2),
  'utf8'
);

console.log({
  days: parsedDays.length,
  totalWords,
  totalSentences,
  totalNounsWithForms,
  totalVerbsWithForms,
});
