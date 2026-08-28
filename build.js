import { execSync } from 'child_process';
import fs from 'fs';

console.log('Starting full-stack build...');
execSync('npm install --prefix frontend && npm run build --prefix frontend', { stdio: 'inherit' });

if (fs.existsSync('frontend/dist')) {
  fs.mkdirSync('dist', { recursive: true });
  fs.cpSync('frontend/dist', 'dist', { recursive: true, force: true });
  console.log('Successfully created ./dist directory for Vercel deployment.');
}
