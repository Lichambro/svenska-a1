import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  throw new Error('dist/ not found. Run "npm run build" first.');
}

const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'svenska-a1-pages-'));

try {
  fs.cpSync(distDir, tmpDir, { recursive: true });
  fs.writeFileSync(path.join(tmpDir, '.nojekyll'), '', 'utf8');

  const run = (cmd) => execSync(cmd, { cwd: tmpDir, stdio: 'inherit' });
  run('git init -b gh-pages');
  run('git add -A');
  run('git commit -m "Deploy Svenska A1 PWA to GitHub Pages"');
  run(`git push -f "${remoteUrl}" gh-pages`);

  console.log('Pushed dist/ to gh-pages branch.');
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
