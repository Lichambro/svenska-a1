import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = path.resolve('svenska-ukrainska-dag1-80.pdf');
const data = new Uint8Array(fs.readFileSync(pdfPath));
const doc = await pdfjsLib.getDocument({ data, verbosity: 0 }).promise;

const pages = [];

for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
  const page = await doc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 1 });
  const content = await page.getTextContent();
  const midX = viewport.width / 2;

  // Group items by approximate y coordinate within each column
  const leftItems = [];
  const rightItems = [];

  for (const item of content.items) {
    if (!item.str || !item.str.trim()) continue;
    const x = item.transform[4];
    const y = item.transform[5];
    // Skip header QR instruction and footer copyright line
    if (y > viewport.height - 95 && pageNum > 1) continue;
    if (y < 65) continue;
    if (pageNum === 1 && y > 610) {
      // Intro block spans full width on page 1
      leftItems.push({ x, y, str: item.str, intro: true });
      continue;
    }

    if (x < 260) {
      leftItems.push({ x, y, str: item.str });
    } else {
      rightItems.push({ x, y, str: item.str });
    }
  }

  function groupLines(items) {
    const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];
    for (const item of sorted) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(last.y - item.y) < 3.5) {
        last.parts.push(item);
      } else {
        lines.push({ y: item.y, parts: [item] });
      }
    }
    return lines.map((line) => {
      line.parts.sort((a, b) => a.x - b.x);
      let text = '';
      let prevEnd = null;
      for (const p of line.parts) {
        if (prevEnd !== null && p.x - prevEnd > 2 && !text.endsWith(' ') && !p.str.startsWith(' ')) {
          text += ' ';
        }
        text += p.str;
        prevEnd = p.x + (p.width || 0);
      }
      return { y: Math.round(line.y * 10) / 10, text: text.replace(/\s+/g, ' ').trim() };
    });
  }

  pages.push({
    page: pageNum,
    width: viewport.width,
    height: viewport.height,
    left: groupLines(leftItems),
    right: groupLines(rightItems),
  });
}

fs.mkdirSync('scripts', { recursive: true });
fs.writeFileSync('scripts/raw-pages.json', JSON.stringify(pages, null, 2), 'utf8');
console.log(`Extracted ${pages.length} pages to scripts/raw-pages.json`);
