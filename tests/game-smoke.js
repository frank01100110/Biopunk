const fs=require('fs'),vm=require('vm'),assert=require('assert');let elements=new Map();const grad={addColorStop(){}};const ctx=new Proxy({}, {get(o,k){return o[k]||(()=>k.includes('Gradient')?grad:undefined)},set(o,k,v){o[k]=v;return true}});function el(){return {classList:{add(){},remove(){},toggle(){}},style:{},children:[],getContext(){return ctx},addEventListener(){},replaceChildren(){this.children=[]},append(...b){this.children.push(...b)},setAttribute(){},getBoundingClientRect(){return {left:0,top:0,width:122,height:122}}}}
const env={console,innerWidth:1280,innerHeight:800,devicePixelRatio:1,matchMedia:()=>({matches:false}),navigator:{maxTouchPoints:0},document:{body:el(),getElementById(k){if(!elements.has(k))elements.set(k,el());return elements.get(k)},createElement:el},window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},requestAnimationFrame(){},Math,Set};
const code=fs.readFileSync(require('path').join(__dirname,'../app/src/main/assets/index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];vm.createContext(env);vm.runInContext(code,env);function ev(s){return vm.runInContext(s,env)}
for(let i=0;i<100;i++){ev('start()');assert.equal(ev('run.map.rooms.length'),15);assert.equal(ev('run.map.links.length'),14);assert.equal(ev('run.map.rooms.filter(r=>r.type==="organ").length'),3);assert(ev('run.map.links.every(([a,b,c])=>valid(c.x+c.w/2,c.y+c.h/2,17))'))}
ev('start(); keys.d=true; update(.03);keys.d=false');assert(ev('run.p.x')>315);ev('dash();pulse();draw()');assert.equal(ev('run.p.dashCd'),0);assert.equal(ev('run.p.pulseCd'),0);ev('gain(run.p.next);gain(run.p.next);run.pending=0;dash();pulse();draw()');assert(ev('run.p.dashCd')>0);assert(ev('run.p.pulseCd')>0);
ev('let testR=run.map.rooms.find(r=>r.type==="organ");run.p.x=testR.x+100;run.p.y=testR.y+100;enterRoom(testR);run.p.dash=0;run.p.auto=true;shoot();draw()');assert(ev('run.enemies.length')>=8);assert(ev('run.bullets.some(b=>b.friend)'));
ev('for(let e of run.enemies)hurt(e,10000);gain(100);update(.03)');assert.equal(ev('mode'),'upgrade');assert.equal(ev('run.organs'),1);elements.get('choices').children[0].onclick();assert.equal(ev('mode'),'play');
ev('run.organs=3;let bossR=run.map.boss;run.p.x=bossR.x+100;run.p.y=bossR.y+100;enterRoom(bossR);draw();hurt(run.boss,999999);for(let i=0;i<65&&mode==="play";i++)update(.03)');assert.equal(ev('mode'),'end');assert(elements.get('modalcontent').innerHTML.includes('COLONIA DISTRUTTA'));console.log('PASS: 100 procedural maps, movement, dash, pulse, spawning, firing, mutation, organ and boss victory (mocked DOM/Canvas).');
// The same genotype powers editor, gameplay and archive; every mutation creates a visible anatomical layer.
ev('menu();openEditor()');
assert.equal(ev('mode'),'editor');
assert.equal(ev('genomeCost(editorGenome)'),0);
assert(ev('addGene("glands",1)'));assert(ev('addGene("glands",1)'));
assert(!ev('addGene("glands",1)'));
assert(ev('addGene("armor",1)'));assert(ev('addGene("armor",1)'));assert(ev('addGene("armor",1)'));
assert(ev('addGene("limbs",1)'));assert.equal(ev('genomeCost(editorGenome)'),8);
assert(!ev('addGene("eyes",1)'));
assert.equal(ev('baseStats(editorGenome).proj'),3);
assert.equal(ev('baseStats(editorGenome).max'),142);
ev('editorGenome.body="agile";editorGenome.color=pigments[2];editorGenome.name="Specimen Neuron";editorGenome.slots.limbs.a=1.5;editorGenome.slots.limbs.s=1.4;renderEditor();renderGeneticUI(1.0);profile.blueprint=copyGenome(editorGenome);start(profile.blueprint)');
assert.equal(ev('run.p.genome.name'),'Specimen Neuron');assert.equal(ev('run.p.r'),15);assert.equal(ev('run.p.proj'),3);assert.equal(ev('run.p.max'),127);assert.equal(ev('run.p.speed'),252);
for(let i=0;i<100;i++)assert.equal(ev('genomeCost(randomGenome())'),8);
for(const id of ev('muts.map(m=>m[0])')) {
  const count=ev('visualGenome(run.p).length');
  ev('run.p.mut['+JSON.stringify(id)+']=1;paintOrganism(ctx,run.p,1)');
  assert(ev('visualGenome(run.p).length')>count, id+' adds visible layer');
  ev('run.p.mut['+JSON.stringify(id)+']=2;paintOrganism(ctx,run.p,1)');
  assert(ev('visualGenome(run.p).length')>count+2, id+' repeated mutation adds more anatomy');
}
ev('finish(false);openArchive();renderGeneticUI(1.5)');
assert.equal(ev('mode'),'archive');assert.equal(ev('profile.archive[0].genome.name'),'Specimen Neuron');
assert.equal(ev('Object.keys(profile.archive[0].mut).length'),13);
assert.equal(ev('profile.archive[0].result'),'Assorbito');
ev('openEditor(profile.archive[0].genome)');
assert.equal(ev('editorGenome.name'),'Specimen Neuron');assert.equal(ev('genomeCost(editorGenome)'),8);
console.log('PASS: genetic workshop, 8-point budget, stats, 100 random builds, all 13 anatomical mutations + stacking, archive and blueprint reuse.');
ev('start(emptyGenome());run.p.mut={fang:1,leech:1};applySymbioses(run.p)');
assert.equal(ev('run.p.leech'),2);assert.equal(ev('run.p.synergies.length'),1);assert.equal(ev('applySymbioses(run.p).length'),0);assert.equal(ev('run.p.leech'),2);
assert(ev('visualGenome(run.p).some(a=>a.type==="hemofang")'));
ev('paintOrganism(ctx,run.p,1)');
console.log('PASS: anatomical symbiosis grant once and append a dedicated organ.');

// Zoom changes the camera only, survives orientation changes, and clamps to safe limits.
ev('start(emptyGenome());setZoom(2.5)');assert.equal(ev('zoomFactor'),2.5);assert.equal(ev('profile.cameraZoom'),2.5);assert.equal(ev('zoom/baseZoom'),2.5);
ev('setZoom(20)');assert.equal(ev('zoomFactor'),2.5);ev('setZoom(.01)');assert.equal(ev('zoomFactor'),.6);ev('setZoom(1);resize()');assert.equal(ev('zoomFactor'),1);
ev('cameraTouchDown({pointerType:"touch",pointerId:1,clientX:0,clientY:0});cameraTouchDown({pointerType:"touch",pointerId:2,clientX:100,clientY:0});cameraTouchMove({pointerId:2,clientX:200,clientY:0})');assert.equal(ev('zoomFactor'),2);ev('cameraTouchEnd({pointerId:2});cameraTouchEnd({pointerId:1})');assert.equal(ev('profile.cameraZoom'),2);assert.equal(ev('cameraPointers.size'),0);
console.log('PASS: camera zoom bounds, save, resize and two-finger pinch.');

// Morphologies, families and biomes.
assert.equal(ev('Object.keys(bodies).length'),6);
assert.equal(ev('Object.keys(locomotions).length'),8);
assert.equal(ev('bioWeapons.length'),16);
assert.equal(ev('new Set(bioWeapons.map(w=>w.kind)).size'),16);
for(let i=0;i<100;i++){ev('start(emptyGenome())');assert.equal(ev('new Set(run.map.rooms.map(r=>r.biome)).size'),6);assert(ev('run.map.rooms.every(r=>biomes[r.biome])'))}
ev('for(let b of Object.keys(bodies))for(let l of Object.keys(locomotions)){let g=emptyGenome();g.body=b;g.locomotion=l;let p={...baseStats(g),genome:g};paintOrganism(ctx,p,1)}');
for(const id of ev('bioWeapons.map(w=>w.id)')){
 ev('start(emptyGenome());run.p.weapons={};run.p.weapons['+JSON.stringify(id)+']=1;paintOrganism(ctx,run.p,1)');
 ev('weaponLevelUp(run.p,'+JSON.stringify(id)+');paintOrganism(ctx,run.p,1);weaponLevelUp(run.p,'+JSON.stringify(id)+');weaponLevelUp(run.p,'+JSON.stringify(id)+');paintOrganism(ctx,run.p,1)');
 assert.equal(ev('run.p.weapons['+JSON.stringify(id)+']'),3);
}
ev('start(emptyGenome());run.p.weapons={chelicera:3};run.enemies=[{x:run.p.x+30,y:run.p.y,r:12,hp:10000,max:10000,type:"mite"}];updateWeapons(.1,false)');
assert(ev('run.enemies[0].poison')>0);
ev('run.p.weapons={harpoon:3};run.p.weaponCd={};run.bullets=[];updateWeapons(.1,false)');
assert.equal(ev('run.bullets.length'),0);
ev('updateWeapons(.1,true)');
assert(ev('run.bullets.some(b=>b.weapon==="harpoon"&&b.pierce===3)'));
console.log('PASS: 100 six-biome maps, 48 body/locomotion combinations, 16 weapon families and three ranks, poison and ranged attack gating.');

// Simulate touch capability in a fresh VM; two independent thumbs, pinch and unlocked gestures.
const mobile={...env,matchMedia:()=>({matches:true}),navigator:{maxTouchPoints:5},localStorage:{getItem(){return null},setItem(){}}};
vm.createContext(mobile);vm.runInContext(code,mobile);
const m=s=>vm.runInContext(s,mobile);
m('start(emptyGenome());setZoom(1)');
assert(m('gestureMode()'));
m('cameraTouchDown({pointerType:"touch",pointerId:1,clientX:100,clientY:400});cameraTouchMove({pointerId:1,clientX:150,clientY:400});cameraTouchDown({pointerType:"touch",pointerId:2,clientX:950,clientY:400});run.time=.3;gestureTick()');
assert(m('stick.x')>.9);assert(m('fireHeld'));assert.equal(m('pinchIds'),null);
m('cameraTouchEnd({pointerId:2});cameraTouchEnd({pointerId:1})');assert(!m('fireHeld'));assert.equal(m('stick.x'),0);
m('gestureStart({pointerId:2,clientX:950,clientY:400});gestureMove({pointerId:2,clientX:950,clientY:300});gestureEnd({pointerId:2});');assert.equal(m('run.p.dashCd'),0);
m('gain(run.p.next);run.pending=0;gestureStart({pointerId:2,clientX:950,clientY:400});gestureMove({pointerId:2,clientX:950,clientY:300});gestureEnd({pointerId:2})');assert(m('run.p.dashCd')>0);assert(!m('run.p.unlockPulse'));
m('gain(run.p.next);run.pending=0;run.time=1;gestureStart({pointerId:2,clientX:950,clientY:400});gestureEnd({pointerId:2});run.time=1.2;gestureStart({pointerId:2,clientX:950,clientY:400});gestureEnd({pointerId:2})');assert(m('run.p.pulseCd')>0);
m('cameraTouchDown({pointerType:"touch",pointerId:3,clientX:100,clientY:400});cameraTouchDown({pointerType:"touch",pointerId:4,clientX:200,clientY:400});cameraTouchMove({pointerId:4,clientX:300,clientY:400})');assert.equal(m('zoomFactor'),2);assert(!m('fireHeld'));
console.log('PASS: gesture mode, two thumbs, locked and unlocked swipe, double tap, pinch isolation.');
