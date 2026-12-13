export interface V2DrillItem {
  id: string;
  day: number;
  uk: string;
  orderType: 'rak' | 'omvand';
  tokens: string[];
  explanation: string;
}

export const V2_DRILLS: V2DrillItem[] = [
  {
    id: 'v2-1',
    day: 57,
    uk: 'Зараз я працюю. (зворотний порядок)',
    orderType: 'omvand',
    tokens: ['Nu', 'jobbar', 'jag'],
    explanation: 'Коли «Nu» на 1-му місці, дієслово «jobbar» іде 2-м, а підмет «jag» — 3-м.',
  },
  {
    id: 'v2-2',
    day: 57,
    uk: 'Я зараз працюю. (прямий порядок)',
    orderType: 'rak',
    tokens: ['Jag', 'jobbar', 'nu'],
    explanation: 'Прямий порядок: підмет «Jag» (1) + дієслово «jobbar» (2) + «nu».',
  },
  {
    id: 'v2-3',
    day: 57,
    uk: 'Учора я занотовував. (зворотний порядок)',
    orderType: 'omvand',
    tokens: ['Igår', 'antecknade', 'jag'],
    explanation: '«Igår» на 1-му місці вимагає дієслова «antecknade» на 2-му місці.',
  },
  {
    id: 'v2-4',
    day: 57,
    uk: 'Тут я жив. (зворотний порядок)',
    orderType: 'omvand',
    tokens: ['Här', 'bodde', 'jag'],
    explanation: 'Прислівник місця «Här» (1) + дієслово «bodde» (2) + «jag» (3).',
  },
  {
    id: 'v2-5',
    day: 61,
    uk: 'Сьогодні я хочу описати мій будинок.',
    orderType: 'omvand',
    tokens: ['I dag', 'vill', 'jag', 'beskriva', 'mitt', 'hus'],
    explanation: '«I dag» займає 1-шу позицію, тому допоміжне дієслово «vill» стоїть 2-м перед «jag».',
  },
  {
    id: 'v2-6',
    day: 61,
    uk: 'Я хочу описати мій будинок сьогодні.',
    orderType: 'rak',
    tokens: ['Jag', 'vill', 'beskriva', 'mitt', 'hus', 'i dag'],
    explanation: 'Прямий порядок: підмет «Jag» (1) + «vill» (2).',
  },
  {
    id: 'v2-7',
    day: 58,
    uk: 'Потім я дивився телевізор.',
    orderType: 'omvand',
    tokens: ['sedan', 'tittade', 'jag', 'på', 'teve'],
    explanation: 'Після «sedan» дієслово «tittade» іде другим, перед «jag».',
  },
  {
    id: 'v2-8',
    day: 53,
    uk: 'Коли вчитель говорить, я слухаю.',
    orderType: 'omvand',
    tokens: ['När läraren pratar', 'lyssnar', 'jag'],
    explanation: 'Ціле підрядне речення «När läraren pratar» є 1-м елементом, тому головне дієслово «lyssnar» стоїть одразу після нього!',
  },
  {
    id: 'v2-9',
    day: 63,
    uk: 'У ванній кімнаті є ванна.',
    orderType: 'omvand',
    tokens: ['I badrummet', 'finns', 'ett', 'badkar'],
    explanation: 'Обставина місця «I badrummet» (1) + дієслово «finns» (2).',
  },
  {
    id: 'v2-10',
    day: 67,
    uk: 'На вулиці перед будинком є багато автомобілів.',
    orderType: 'omvand',
    tokens: ['På gatan framför huset', 'är', 'det', 'många', 'bilar'],
    explanation: 'Група місця на 1-й позиції, далі дієслово «är» (2) + формальний підмет «det» (3).',
  },
  {
    id: 'v2-11',
    day: 70,
    uk: 'У Швеції взимку темніє.',
    orderType: 'omvand',
    tokens: ['I Sverige', 'blir', 'det', 'mörkare', 'på vintern'],
    explanation: '«I Sverige» (1) + дієслово «blir» (2) + «det» (3).',
  },
  {
    id: 'v2-12',
    day: 71,
    uk: 'Навесні стає світліше надворі.',
    orderType: 'omvand',
    tokens: ['På våren', 'blir', 'det', 'ljusare', 'ute'],
    explanation: '«På våren» (1) + «blir» (2) + «det» (3).',
  },
  {
    id: 'v2-13',
    day: 73,
    uk: 'У більшості відпустка влітку.',
    orderType: 'omvand',
    tokens: ['På sommaren', 'har', 'många', 'semester'],
    explanation: '«På sommaren» (1) + «har» (2) + підмет «många» (3).',
  },
  {
    id: 'v2-14',
    day: 74,
    uk: 'Восени надворі стає холодніше.',
    orderType: 'omvand',
    tokens: ['På hösten', 'blir', 'det', 'kallare', 'ute'],
    explanation: '«På hösten» (1) + «blir» (2) + «det» (3).',
  },
  {
    id: 'v2-15',
    day: 36,
    uk: 'Сьогодні субота.',
    orderType: 'omvand',
    tokens: ['I dag', 'är', 'det', 'lördag'],
    explanation: '«I dag» (1) + «är» (2) + «det» (3).',
  },
  {
    id: 'v2-16',
    day: 26,
    uk: 'Завтра я працюватиму.',
    orderType: 'omvand',
    tokens: ['I morgon', 'ska', 'jag', 'jobba'],
    explanation: '«I morgon» (1) + модальне дієслово «ska» (2) + «jag» (3) + інфінітив «jobba».',
  },
];
