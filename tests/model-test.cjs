const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../public'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
let count=0;function check(desc,fn){fn();count++;console.log('PASS '+desc)}
// Execute the actual app's pure validation/migration functions without DOM initialisation.
const src=read('app.js');const pure=src.slice(0,src.indexOf('let state=blank()'));
const ctx={};vm.createContext(ctx);vm.runInContext(read('seed.js')+'\n'+read('simulations.js')+'\n'+pure+'\nthis.api={SIMS,SEED,validFeed,migrate,esc,themes,curriculum,ecosystems}',ctx);const a=ctx.api;
check('50 distinct models',()=>{assert.equal(a.SIMS.length,50);assert.equal(new Set(a.SIMS.map(s=>s.title)).size,50)});
check('Every model finite over 101 points (5,050 calculations)',()=>{for(const s of a.SIMS){assert.ok(s.max>s.min&&s.initial>=s.min&&s.initial<=s.max);for(let i=0;i<=100;i++)assert.ok(Number.isFinite(s.fn(s.min+(s.max-s.min)*i/100)),s.title)}});
check('All 24 themes, 20 curriculum divisions, 10 ecosystems',()=>{assert.equal(a.themes.length,24);assert.equal(a.curriculum.length,20);assert.equal(a.ecosystems.length,10)});
check('Baseline public feed validates',()=>assert.ok(a.validFeed(a.SEED)));
check('Private audience rejected',()=>assert.equal(a.validFeed({...a.SEED,audience:'private'}),false));
check('Bad schema rejected',()=>assert.equal(a.validFeed({...a.SEED,schema:99}),false));
check('Duplicate article IDs rejected',()=>assert.equal(a.validFeed({...a.SEED,articles:[...a.SEED.articles,a.SEED.articles[0]]}),false));
check('Invalid question answer rejected',()=>assert.equal(a.validFeed({...a.SEED,questions:[{...a.SEED.questions[0],answer:99}]}),false));
check('Orphaned question rejected',()=>assert.equal(a.validFeed({...a.SEED,questions:[{...a.SEED.questions[0],article:'missing'}]}),false));
check('Non-HTTPS source rejected',()=>assert.equal(a.validFeed({...a.SEED,articles:[{...a.SEED.articles[0],source:'javascript:alert(1)'}],questions:[]}),false));
check('HTML escaped',()=>assert.equal(a.esc('<script>"&'), '&lt;script&gt;&quot;&amp;'));
check('Version 1 learning-state migration',()=>{const s=a.migrate({version:1,bookmarks:['homeostasis'],read:['homeostasis'],answers:{q1:0},drafts:[{id:'draft-1',title:'Test',body:'Body'}],dark:true});assert.equal(s.version,2);assert.equal(s.bookmarks[0],'homeostasis');assert.equal(s.answers.q1,0);assert.equal(s.drafts.length,1);assert.equal(s.dark,true)});
check('Invalid state is sanitised',()=>{const s=a.migrate({theme:999,bookmarks:['a','a','<x>'],answers:{q:99},scale:100});assert.equal(s.theme,0);assert.equal(s.bookmarks.length,1);assert.equal(s.answers.q,undefined);assert.equal(s.scale,1)});
check('Manifest, referenced PWA shell files exist',()=>{const m=JSON.parse(read('manifest.webmanifest'));assert.equal(m.display,'standalone');for(const i of m.icons)assert.ok(fs.existsSync(path.join(root,i.src)));for(const f of ['index.html','style.css','app.js','simulations.js','seed.js','sw.js','content.json'])assert.ok(fs.existsSync(path.join(root,f)))});
console.log(count+' groups passed');
