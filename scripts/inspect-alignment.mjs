import fs from 'node:fs';

const pages = JSON.parse(fs.readFileSync('scripts/raw-pages.json', 'utf8'));

// Extract logical lines per day on each side, merging ONLY genuine line-wraps!
// A line is a genuine wrap continuation if:
// - deltaY <= 16.5 (normal single line spacing is ~14.6; blank line gap is ~28+)
// - AND it's inside a wrapped sentence or comma-list or explanation (not a standalone word/form/dialogue line starting with '-' or 'en '/'ett ')
function extractLogicalLines(side) {
  const days = {};
  let curDay = 0;

  for (const p of pages) {
    const lines = p[side].filter((l) => !(p.page === 1 && l.y > 370));
    let prevY = null;
    let prevText = '';

    for (let i = 0; i < lines.length; i++) {
      const { y, text } = lines[i];
      const dm =
        side === 'left'
          ? text.match(/^Dag\s+(\d+)\b(.*)$/i)
          : text.match(/^(?:День|ДЕНЬ)\s+(\d+)(?:[\s.\-–]|$)(.*)$/i) ||
            text.match(/^(\d+)\s+день(?:[\s.\-–]|$)(.*)$/i);

      if (dm) {
        curDay = Number(dm[1]);
        days[curDay] = { day: curDay, header: text, items: [] };
        prevY = y;
        prevText = text;
        continue;
      }
      if (!curDay) continue;

      const deltaY = prevY !== null ? prevY - y : 999;
      const items = days[curDay].items;
      const prevItem = items[items.length - 1];

      // Determine if `text` is a continuation of `prevItem.text`
      const isSamePageTight = deltaY > 0 && deltaY <= 16.2;
      const startsNewDialogue = /^[-–—]/.test(text);
      const startsNewSection =
        /^(Fem ord|Orden:|orden:|Repetition|Repetera|Повторення|Повторіть|Nya ord|De nya orden|Нові слова|Grammatik|grammatik|Граматика|граматика|Förklaring|Пояснення|Dialog|Діалог|Scen|Сцена|Kompar|Порівня|Ступені|obestämd|bestämd|невизначена|визначена|Presens|Теперішній|verb i|Дієслова|När används|Коли|Rak ordföljd|Omvänd|Прямий|Зворотн)/i.test(
          text
        );
      const prevEndedSentence = /[.?!]$/.test(prevText);
      const prevIsHeaderOnly = /:\s*$/.test(prevText) && !/^(Repetition|Repetera|Fem ord|Orden|orden|Nya ord|Повторення|Повторіть|П'ять слів|Слова|Нові слова|Förklaring|Пояснення)/i.test(prevText);
      // Inside word lists, items rarely wrap unless they have a comma or parenthetical or don't start with article/number/pronoun
      const looksLikeWordForm =
        /^(en |ett |\(två\)|två |\d+\s|\d+:[ae]|jag |du |han |hon |man |vi |ni |de |min |mitt |mina |din |ditt |dina |sin |sitt |sina |hans |hennes |vår |vårt |våra |er |ert |era |deras |один |одна |одне |\(дв|мій|твій|свій|його|її|наш|ваш|їх|я |ти |він |вона |ми |ви |вони )/i.test(
          text
        );

      const isContinuation =
        prevItem &&
        isSamePageTight &&
        !startsNewDialogue &&
        !startsNewSection &&
        !prevEndedSentence &&
        !prevIsHeaderOnly &&
        !looksLikeWordForm &&
        // Also if prev ended with comma (like repetition list) or hyphen/lowercase continuation or prev is a sentence that didn't end
        (/[,]$/.test(prevText) ||
          /^[a-zåäöа-яіїєґ0-9(]/i.test(text) &&
            (/\s/.test(prevText) && !/ - /.test(prevText) && !/\(en-ord\)|\(ett-ord\)|\(plural\)|\(en-слово\)|\(ett-слово\)|\(множина\)/i.test(prevText)));

      if (isContinuation) {
        prevItem.text += ' ' + text;
        prevItem.lines.push(text);
      } else {
        items.push({ page: p.page, y, text, lines: [text] });
      }
      prevY = y;
      prevText = text;
    }
  }
  return days;
}

const L = extractLogicalLines('left');
const R = extractLogicalLines('right');

let exact = 0;
for (let d = 1; d <= 80; d++) {
  if (L[d].items.length === R[d].items.length) {
    exact++;
  } else {
    console.log(`Day ${d}: L=${L[d].items.length} vs R=${R[d].items.length}`);
  }
}
console.log(`Exact count match: ${exact}/80 days`);
