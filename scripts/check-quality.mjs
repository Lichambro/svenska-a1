import fs from 'node:fs';

const days = JSON.parse(fs.readFileSync('scripts/synced-days.json', 'utf8'));

// Check for any rows where Swedish and Ukrainian don't look aligned
// e.g. Swedish starts with 'en '/'ett '/'jag ' or '-' while Ukrainian doesn't match or has weird joins
for (const d of days) {
  for (let i = 0; i < d.rows.length; i++) {
    const r = d.rows[i];
    const svDashes = (r.sv.match(/^\s*[-–—]/g) || []).length;
    const ukDashes = (r.uk.match(/^\s*[-–—]/g) || []).length;
    const svQ = r.sv.endsWith('?');
    const ukQ = r.uk.endsWith('?');
    if (svQ !== ukQ && !r.sv.includes('?') && !r.uk.includes('?')) {
      // ignore if neither has ?
    }
    if ((svQ && !r.uk.includes('?')) || (ukQ && !r.sv.includes('?'))) {
      console.log(`Q mismatch D${d.day} p${r.page}: SV=[${r.sv}] || UK=[${r.uk}]`);
    }
    if (svDashes !== ukDashes && d.day > 2) {
      // just log non-trivial ones
      if (!r.sv.startsWith('obestämd') && !r.sv.startsWith('bestämd')) {
        console.log(`Dash mismatch D${d.day} p${r.page}: SV=[${r.sv}] || UK=[${r.uk}]`);
      }
    }
  }
}
