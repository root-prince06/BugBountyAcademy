const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
for(const f of ['app.js','curriculum.js','sw.js'])new vm.Script(fs.readFileSync(f,'utf8'));
const modules=vm.runInNewContext(fs.readFileSync('curriculum.js','utf8')+'\ndays');
assert.equal(modules.length,30);
for(const m of modules){assert(m.title&&m.exercise&&m.url.startsWith('https://'));assert(m.commands.length);assert(m.media.length);assert(m.choices[m.answer]!==undefined);}
console.log('Syntax and curriculum structure validated.');
