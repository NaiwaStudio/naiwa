import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');

test('every shipped HTML page declares the site icon',()=>{
 for(const file of fs.readdirSync(dist).filter(name=>name.endsWith('.html'))){
  assert.match(read(path.join('dist',file)),/rel="icon"[^>]*href="assets\/icon-192\.png"/,`${file} missing favicon`);
 }
});

test('main page keeps accessible landmarks and Android manifest tracks the current release',()=>{
 const html=read('dist/index.html');
 assert.match(html,/<h1 class="sr-only">奶蛙的结合/);
 assert.match(html,/<div id="hearts" role="img" aria-label="生命/);
 assert.match(html,/<aside tabindex="0" aria-label="游戏信息面板">/);
 assert.match(read('dist/game.js'),/<div class="instructions" tabindex="0"/);
 const version=read('README.md').match(/version-(\d+\.\d+\.\d+)/)?.[1];
 assert.ok(version,'README version badge missing');
 const manifest=read('android/AndroidManifest.xml');
 assert.ok(manifest.includes(`android:versionName="${version}"`),`Android versionName does not match ${version}`);
 assert.match(manifest,/android:versionCode="16"/);
});
