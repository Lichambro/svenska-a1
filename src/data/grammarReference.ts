export interface GrammarTopic {
  id: string;
  titleUk: string;
  titleSv: string;
  days: number[];
  summaryUk: string;
  rules: {
    label: string;
    formula?: string;
    examples: { sv: string; uk: string }[];
  }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'nouns-forms',
    titleUk: 'Рід іменників (en / ett) та 4 форми',
    titleSv: 'Substantiv: obestämd & bestämd form',
    days: [16, 24, 42, 43, 44, 45, 52],
    summaryUk:
      'У шведській мові є два роди: загальний (en-слова, ~75% слів) і середній (ett-слова). Кожен іменник має 4 основні форми: неозначену однину, означену однину (суфікс -en/-et), неозначену множину й означену множину.',
    rules: [
      {
        label: 'Означена форма однини (bestämd form singular)',
        formula: 'en-слово + -(e)n  |  ett-слово + -(e)t',
        examples: [
          { sv: 'en bok → boken', uk: 'книга → (ця) книга' },
          { sv: 'ett hus → huset', uk: 'будинок → (цей) будинок' },
          { sv: 'en jacka → jackan', uk: 'куртка → (ця) куртка' },
        ],
      },
      {
        label: 'Особливість ett-слів на приголосний (Dag 24, 52)',
        formula: 'ett + приголосний: однина = множина',
        examples: [
          { sv: 'ett barn – två barn', uk: 'одна дитина – двоє дітей' },
          { sv: 'ett jobb – två jobb', uk: 'одна робота – дві роботи' },
          { sv: 'ett fönster – två fönster', uk: 'одне вікно – два вікна' },
          { sv: 'ett prov – två prov', uk: 'один тест – два тести' },
        ],
      },
    ],
    table: {
      headers: ['Однина (неозн.)', 'Однина (озн.)', 'Множина (неозн.)', 'Множина (озн.)'],
      rows: [
        ['en jacka', 'jackan', 'jackor', 'jackorna'],
        ['en bil', 'bilen', 'bilar', 'bilarna'],
        ['en bok', 'boken', 'böcker', 'böckerna'],
        ['ett rum', 'rummet', 'rum', 'rummen'],
        ['ett äpple', 'äpplet', 'äpplen', 'äpplena'],
      ],
    },
  },
  {
    id: 'pronouns-subject-object',
    titleUk: 'Особові та об’єктні займенники',
    titleSv: 'Personliga pronomen (subjekt & objekt)',
    days: [15, 49, 71],
    summaryUk:
      'Особові займенники виступають підметом (хто?), а об’єктні — додатком (кого? кому?). Зверніть увагу: man означає узагальнену особу («люди, хтось, можна»), а замість предметів вживають den (для en-слів), det (для ett-слів), dem (множина).',
    rules: [
      {
        label: 'Заміна іменників займенниками den / det / dem (Dag 49)',
        examples: [
          { sv: 'Jag tycker om kjolen. → Jag tycker om den.', uk: 'Мені подобається спідниця (en). → Вона мені подобається.' },
          { sv: 'Jag har ett jobb. → Jag tycker om det.', uk: 'У мене є робота (ett). → Вона мені подобається.' },
          { sv: 'Jag har två barn. → Jag älskar dem.', uk: 'У мене двоє дітей. → Я люблю їх.' },
        ],
      },
    ],
    table: {
      headers: ['Підмет (хто?)', 'Об’єкт (кого?)', 'Переклад'],
      rows: [
        ['jag', 'mig', 'я / мене'],
        ['du', 'dig', 'ти / тебе'],
        ['han', 'honom', 'він / його'],
        ['hon', 'henne', 'вона / її'],
        ['den / det', 'den / det', 'він, вона, воно (предмети)'],
        ['man', '—', 'люди / хтось (узагальнено)'],
        ['vi', 'oss', 'ми / нас'],
        ['ni', 'er', 'ви / вас'],
        ['de', 'dem', 'вони / їх'],
      ],
    },
  },
  {
    id: 'possessive-pronouns',
    titleUk: 'Присвійні займенники (min, din, sin...) та родовий -s',
    titleSv: 'Possessiva pronomen & Genitiv',
    days: [18, 19, 23, 70],
    summaryUk:
      'Присвійні займенники min, din, sin, vår, er узгоджуються з родом і числом іменника, до якого належать. А hans, hennes, deras не змінюються! Для належності до людини додається суфікс -s без апострофа.',
    rules: [
      {
        label: 'Родовий відмінок на -s (Genitiv, Dag 19)',
        formula: 'іменник + s (без апострофа)',
        examples: [
          { sv: 'mammas barn', uk: 'мамина дитина' },
          { sv: 'min pappas mamma', uk: 'мама мого тата (farmor)' },
          { sv: 'höstens färger', uk: 'кольори осені' },
        ],
      },
      {
        label: 'sin / sitt / sina (свій, Dag 70)',
        examples: [
          { sv: 'Barnen tar fram sina cyklar.', uk: 'Діти дістають свої велосипеди.' },
        ],
      },
    ],
    table: {
      headers: ['Хто?', 'en-слово', 'ett-слово', 'Множина'],
      rows: [
        ['jag (мій)', 'min hund', 'mitt hus', 'mina hundar'],
        ['du (твій)', 'din hund', 'ditt hus', 'dina hundar'],
        ['свій', 'sin hund', 'sitt hus', 'sina hundar'],
        ['han (його)', 'hans hund', 'hans hus', 'hans hundar'],
        ['hon (її)', 'hennes hund', 'hennes hus', 'hennes hundar'],
        ['vi (наш)', 'vår hund', 'vårt hus', 'våra hundar'],
        ['ni (ваш)', 'er hund', 'ert hus', 'era hundar'],
        ['de (їхній)', 'deras hund', 'deras hus', 'deras hundar'],
      ],
    },
  },
  {
    id: 'verbs-tenses',
    titleUk: 'Дієслова: Теперішній, Минулий і Майбутній час',
    titleSv: 'Verb: Infinitiv, Presens, Preteritum & Futurum',
    days: [26, 46, 50, 57, 60, 66, 71],
    summaryUk:
      'У шведській дієслова НЕ змінюються за особами (jag/du/han/vi/de har). Майбутній час легко утворюється через ska + інфінітив без att.',
    rules: [
      {
        label: 'Майбутній час (Futurum, Dag 26)',
        formula: 'ska + infinitiv (без att)',
        examples: [
          { sv: 'Jag ska jobba i morgon.', uk: 'Я працюватиму завтра.' },
          { sv: 'Vi ska inte handla efter skolan.', uk: 'Ми не будемо робити покупки після школи.' },
        ],
      },
      {
        label: 'Зворотні дієслова (Reflexiva verb, Dag 46, 50)',
        formula: 'jag ... mig | du ... dig | han/hon/man/de ... sig | vi ... oss | ni ... er',
        examples: [
          { sv: 'Jag klär på mig.', uk: 'Я одягаюся.' },
          { sv: 'Vi lär oss svenska.', uk: 'Ми вчимося шведської.' },
          { sv: 'Nu ska jag gå och lägga mig.', uk: 'Зараз я піду лягати спати.' },
        ],
      },
    ],
    table: {
      headers: ['Infinitiv', 'Presens (зараз)', 'Preteritum (вчора)'],
      rows: [
        ['arbeta', 'arbetar', 'arbetade'],
        ['byta', 'byter', 'bytte'],
        ['skriva', 'skriver', 'skrev'],
        ['dricka', 'dricker', 'drack'],
        ['gå', 'går', 'gick'],
        ['vara', 'är', 'var'],
        ['ha', 'har', 'hade'],
        ['få', 'får', 'fick'],
      ],
    },
  },
  {
    id: 'adjectives',
    titleUk: 'Прикметники: узгодження та ступені порівняння',
    titleSv: 'Adjektiv: böjning & komparation',
    days: [37, 40, 42, 51, 56, 61, 69],
    summaryUk:
      'Прикметник змінюється залежно від роду й числа іменника: для ett-слів зазвичай додається -t, для множини — -a. Також у курсі розглядаються ступені порівняння (-are / -ast та винятки).',
    rules: [
      {
        label: 'Узгодження за родом і числом (Dag 40)',
        formula: 'en gul banan | ett gult äpple | två gula bananer',
        examples: [
          { sv: 'en röd tomat', uk: 'червоний помідор' },
          { sv: 'ett rött äpple', uk: 'червоне яблуко' },
          { sv: 'två röda tomater', uk: 'два червоні помідори' },
        ],
      },
      {
        label: 'Порівняння з än («ніж», Dag 37, 42)',
        examples: [
          { sv: 'Tomater är billigare än kött.', uk: 'Помідори дешевші, ніж м’ясо.' },
          { sv: 'Pojken är mindre än flickan.', uk: 'Хлопчик менший за дівчинку.' },
        ],
      },
    ],
    table: {
      headers: ['Звичайний (en/ett/pl)', 'Вищий (більш)', 'Найвищий (най-)'],
      rows: [
        ['dyr / dyrt / dyra', 'dyrare', 'dyrast'],
        ['billig / billigt / billiga', 'billigare', 'billigast'],
        ['stor / stort / stora', 'större', 'störst'],
        ['liten / litet / små', 'mindre', 'minst'],
        ['bra', 'bättre', 'bäst'],
        ['dålig / dåligt / dåliga', 'sämre', 'sämst'],
        ['mycket', 'mer', 'mest'],
      ],
    },
  },
  {
    id: 'word-order-v2',
    titleUk: 'Порядок слів: правило V2 (дієслово завжди друге)',
    titleSv: 'Ordföljd: rak & omvänd ordföljd',
    days: [57, 61],
    summaryUk:
      'У шведському розповідному реченні дієслово-присудок завжди стоїть на 2-му місці! Якщо на 1-е місце винести час або місце (Nu, I dag, Igår, På vintern), підмет переміщується ПІСЛЯ дієслова.',
    rules: [
      {
        label: 'Прямий порядок (Rak ordföljd)',
        formula: 'Підмет (1) + Дієслово (2) + ...',
        examples: [
          { sv: 'Jag jobbar nu.', uk: 'Я зараз працюю.' },
          { sv: 'Jag vill beskriva mitt hus i dag.', uk: 'Я хочу описати мій будинок сьогодні.' },
        ],
      },
      {
        label: 'Зворотний порядок (Omvänd ordföljd)',
        formula: 'Час / Місце (1) + Дієслово (2) + Підмет (3) + ...',
        examples: [
          { sv: 'Nu jobbar jag.', uk: 'Зараз я працюю.' },
          { sv: 'Igår antecknade jag.', uk: 'Вчора я занотовував.' },
          { sv: 'I dag vill jag beskriva mitt hus.', uk: 'Сьогодні я хочу описати мій будинок.' },
        ],
      },
    ],
  },
  {
    id: 'question-words',
    titleUk: 'Питальні слова: vilken / vilket / vilka, vad, var, när',
    titleSv: 'Frågeord & negation (inte / ingen)',
    days: [4, 5, 9, 11, 22, 23, 34],
    summaryUk:
      'Заперечення inte ставиться після дієслова (Jag jobbar inte). Для заперечення іменників без артикля вживають ingen (en), inget (ett), inga (множина).',
    rules: [
      {
        label: 'vilken / vilket / vilka («який / яке / які», Dag 23)',
        examples: [
          { sv: 'Vilken film tycker du om?', uk: 'Який фільм (en) тобі подобається?' },
          { sv: 'Vilket är ditt intresse?', uk: 'Який твій інтерес (ett)?' },
          { sv: 'Vilka är dina intressen?', uk: 'Які твої інтереси (множина)?' },
        ],
      },
      {
        label: 'ingen / inget / inga («жодного / немає», Dag 34)',
        examples: [
          { sv: 'Jag har inga pengar.', uk: 'У мене немає грошей.' },
          { sv: 'Bananer är inget godis!', uk: 'Банани — це не цукерки!' },
        ],
      },
    ],
  },
];
