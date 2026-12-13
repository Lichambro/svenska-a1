import fs from 'node:fs';

const pages = JSON.parse(fs.readFileSync('scripts/raw-pages.json', 'utf8'));

const allRows = [];

for (const p of pages) {
  const left = p.left.filter((l) => !(p.page === 1 && l.y > 370));
  const right = p.right.filter((l) => !(p.page === 1 && l.y > 370));

  let i = 0;
  let j = 0;
  let currentRow = null;
  let yOffset = 0;

  while (i < left.length || j < right.length) {
    const l = left[i];
    const r = right[j];
    const prevL = i > 0 ? left[i - 1] : null;
    const prevR = j > 0 ? right[j - 1] : null;
    const lNewPara = l && (!prevL || prevL.y - l.y > 17.5);
    const rNewPara = r && (!prevR || prevR.y - r.y > 17.5);

    const exactMatch = l && r && Math.abs(l.y - r.y) <= 3.5;
    const offsetMatch = l && r && yOffset !== 0 && Math.abs(l.y + yOffset - r.y) <= 3.5;
    const paraSync =
      l && r && lNewPara && rNewPara && Math.abs(l.y - r.y) <= 32;

    if (exactMatch) {
      yOffset = 0;
      if (currentRow) allRows.push(currentRow);
      currentRow = { page: p.page, y: l.y, sv: l.text, uk: r.text };
      i++;
      j++;
    } else if (offsetMatch) {
      if (currentRow) allRows.push(currentRow);
      currentRow = { page: p.page, y: l.y, sv: l.text, uk: r.text };
      i++;
      j++;
    } else if (paraSync) {
      yOffset = r.y - l.y;
      if (currentRow) allRows.push(currentRow);
      currentRow = { page: p.page, y: l.y, sv: l.text, uk: r.text };
      i++;
      j++;
    } else if (l && (!r || l.y + yOffset > r.y + 3.5)) {
      if (currentRow) {
        currentRow.sv += ' ' + l.text;
      } else {
        currentRow = { page: p.page, y: l.y, sv: l.text, uk: '' };
      }
      i++;
    } else if (r) {
      if (currentRow) {
        currentRow.uk += (currentRow.uk ? ' ' : '') + r.text;
      } else {
        currentRow = { page: p.page, y: r.y, sv: '', uk: r.text };
      }
      j++;
    }
  }
  if (currentRow) allRows.push(currentRow);
}

const days = [];
let curDay = null;

for (const row of allRows) {
  const m = row.sv.match(/^Dag\s+(\d+)\b(.*)$/i);
  if (m) {
    if (curDay) days.push(curDay);
    curDay = {
      day: Number(m[1]),
      svTitle: row.sv,
      ukTitle: row.uk,
      rows: [],
    };
  } else if (curDay) {
    curDay.rows.push(row);
  }
}
if (curDay) days.push(curDay);

fs.writeFileSync('scripts/synced-days.json', JSON.stringify(days, null, 2), 'utf8');
console.log('Synced days:', days.length);
