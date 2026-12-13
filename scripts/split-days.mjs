import fs from 'node:fs';

const pages = JSON.parse(fs.readFileSync('scripts/raw-pages.json', 'utf8'));

// Flatten left and right streams, tracking page numbers and y positions,
// and split by Dag N / День N (or N день)
function extractStream(side) {
  const blocks = [];
  let current = null;
  for (const p of pages) {
    const lines = p[side];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (p.page === 1 && side === 'left' && line.y > 370) continue;
      if (p.page === 1 && side === 'right' && line.y > 370) continue;

      let dayMatch = null;
      if (side === 'left') {
        dayMatch = line.text.match(/^Dag\s+(\d+)\b(.*)$/i);
      } else {
        dayMatch =
          line.text.match(/^(?:День|ДЕНЬ)\s+(\d+)(?:[\s.\-–]|$)(.*)$/i) ||
          line.text.match(/^(\d+)\s+день(?:[\s.\-–]|$)(.*)$/i);
      }

      if (dayMatch) {
        if (current) blocks.push(current);
        current = {
          day: Number(dayMatch[1]),
          header: line.text,
          pageStart: p.page,
          lines: [],
        };
      } else if (current) {
        current.lines.push({ page: p.page, y: line.y, text: line.text });
      }
    }
  }
  if (current) blocks.push(current);
  return blocks;
}

const leftDays = extractStream('left');
const rightDays = extractStream('right');

console.log('Left days count:', leftDays.length, 'Right days count:', rightDays.length);
const leftNums = leftDays.map((d) => d.day);
const rightNums = rightDays.map((d) => d.day);
for (let i = 1; i <= 80; i++) {
  if (!leftNums.includes(i)) console.log('Missing left day:', i);
  if (!rightNums.includes(i)) console.log('Missing right day:', i);
}

const merged = [];
for (let i = 1; i <= 80; i++) {
  const l = leftDays.find((d) => d.day === i);
  const r = rightDays.find((d) => d.day === i);
  merged.push({
    day: i,
    svHeader: l?.header ?? '',
    ukHeader: r?.header ?? '',
    svLines: l?.lines.map((x) => x.text) ?? [],
    ukLines: r?.lines.map((x) => x.text) ?? [],
  });
}

fs.writeFileSync('scripts/raw-days.json', JSON.stringify(merged, null, 2), 'utf8');
console.log('Saved scripts/raw-days.json');
