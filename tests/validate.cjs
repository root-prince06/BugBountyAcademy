const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert(scripts.length);
for(const s of scripts)new vm.Script(s[1]);
const modules=JSON.parse(html.match(/const days=(\[.*?\]);\nconst phases/s)[1]);
assert.equal(modules.length,30);
for(const m of modules){assert(m.title&&m.exercise&&m.url.startsWith('https://'));assert(m.commands.length);assert(m.media.length);assert(m.choices[m.answer]!==undefined);}
assert(html.includes('function moduleSupplement'));
assert(html.includes('function workspaceHub'));
console.log('Syntax and curriculum structure validated; browser interactions not tested.');
