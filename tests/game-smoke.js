const fs=require('fs'),vm=require('vm'),assert=require('assert');let elements=new Map();const grad={addColorStop(){}};const ctx=new Proxy({}, {get(o,k){return o[k]||(()=>k.includes('Gradient')?grad:undefined)},set(o,k,v){o[k]=v;return true}});function el(){let classes=new Set();return {classList:{add(x){classes.add(x)},remove(x){classes.delete(x)},toggle(x,v){if(v===undefined)v=!classes.has(x);v?classes.add(x):classes.delete(x)},contains(x){return classes.has(x)}},style:{},children:[],getContext(){return ctx},addEventListener(){},replaceChildren(){this.children=[]},append(...b){this.children.push(...b)},setAttribute(){},getBoundingClientRect(){return {left:0,top:0,width:122,height:122}}}}
const env={console,innerWidth:1280,innerHeight:800,devicePixelRatio:1,matchMedia:()=>({matches:false}),navigator:{maxTouchPoints:0},document:{body:el(),getElementById(k){if(!elements.has(k))elements.set(k,el());return elements.get(k)},createElement:el},window:{addEventListener(){}},localStorage:{data:new Map(),getItem(k){return this.data.get(k)||null},setItem(k,v){this.data.set(k,v)},removeItem(k){this.data.delete(k)}},requestAnimationFrame(){},Math,Set};
const code=fs.readFileSync(require('path').join(__dirname,'../app/src/main/assets/index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];vm.createContext(env);vm.runInContext(code,env);function ev(s){return vm.runInContext(s,env)}
for(let i=0;i<60;i++){
 ev('start()');assert.equal(ev('run.map.regions.length'),7);assert.equal(ev('new Set(run.map.regions.map(r=>r.biome)).size'),7);assert(ev('run.map.regions.every(r=>valid(r.cx,r.cy,25))'));assert(ev('run.enemies.every(e=>valid(e.x,e.y,5))'));assert(ev('run.nutrients.every(n=>floorAt(n.x,n.y))'));assert(ev('run.enemies.length>180&&run.enemies.length<ECO_CAP'));assert(ev('run.map.rooms===undefined&&run.map.links===undefined'));
 ev('run.testIds=run.enemies.map(e=>e.id).join(",");for(let z of run.map.regions)enterRegion(z)');assert(ev('run.enemies.map(e=>e.id).join(",")===run.testIds'));
}
console.log('PASS: 60 continuous procedural worlds, all seven habitats, population initialized once, valid coordinates and no entry spawning.');
ev('start(randomGenome())');assert.equal(ev('run.p.stage'),1);assert.equal(ev('genomeCost(run.p.genome)'),0);assert.equal(ev('Object.keys(run.p.weapons).length'),0);assert(!ev('canFire(run.p)'));assert(!ev('run.p.unlockDash'));assert(!ev('run.p.unlockPulse'));assert(elements.get('organ-hud').classList.contains('hidden'));ev('activateCommand("acid");dash();neuralSense();draw()');assert.equal(ev('run.bullets.length'),0);
ev('run.nutrients[0].x=run.p.x;run.nutrients[0].y=run.p.y;ecosystemTick(.03)');assert(ev('run.p.biomass')>0);
ev('gain(10000)');assert.equal(ev('mode'),'play');assert(!ev('acquireEvolution(run.p,"weapon:mandible")'));assert(!ev('acquireEvolution(run.p,"base:colony")'));
ev('run.time=500;function develop(id){run.time+=60;run.p.energy=100;if(!acquireEvolution(run.p,id))throw Error(id)};develop("base:colony");develop("loc:flagellum");develop("base:secretory");develop("weapon:acid")');assert.equal(ev('run.p.stage'),2);assert(ev('run.p.unlockDash&&canFire(run.p)'));ev('dash()');assert(ev('run.p.dashCd>0'));
ev('develop("base:tissue");develop("base:oral");develop("base:muscle");develop("base:cuticle");develop("base:support");develop("weapon:mandible");develop("base:neural");develop("ability:pulse");neuralSense();draw()');assert(ev('run.p.pulseCd>0'));
ev('develop("base:complex");develop("base:apex");draw()');assert.equal(ev('run.p.stage'),6);assert(ev('run.p.r>12&&visualGenome(run.p).length>0'));
console.log('PASS: no XP interruptions, deterministic gated development, six complexity stages and unlocked anatomical actions.');
// NPCs have independent food/energy, births, death and distant movement.
ev('start();run.enemies=[];run.nutrients=[];let z=run.map.boss;let q=sampleZone(z,50);let hunter=spawn("ciliate",q.x,q.y,z);let victim=spawn("paramecium",q.x+5,q.y,z);hunter.energy=30;hunter.cd=0;victim.hp=1;let grid=buildEcoGrid(run.enemies);chooseEcologicalTarget(hunter,grid,buildEcoGrid([]));');
assert.equal(ev('hunter.target.id'),ev('victim.id'));ev('ecologicalStep(hunter,.1,grid,buildEcoGrid([]),2)');assert(ev('victim.dead'));assert.equal(ev('run.kills'),0);assert(ev('run.ecoDeaths===1&&run.nutrients.some(n=>n.kind==="carcass")'));
ev('let childParent=spawn("algae",q.x+50,q.y,z);childParent.energy=100;childParent.nextBreed=0;childParent.budAt=.1;run.time=10;ecologicalStep(childParent,.1,buildEcoGrid(run.enemies),buildEcoGrid(run.nutrients),2)');assert(ev('run.births===1'));assert(ev('run.enemies.some(e=>!e.mature&&e.type==="algae")'));assert(ev('childParent.energy<80'));
ev('start();let far=run.enemies.find(e=>e.type==="rotifer"&&hyp(e.x-run.p.x,e.y-run.p.y)>2000),oldAge=far.age;for(let i=0;i<100;i++){run.time+=.033;populationTick(.033)}');assert(ev('far.age>oldAge'));assert(ev('run.tiers.every(n=>n>0)'));assert(ev('run.enemies.length<=ECO_CAP'));
ev('start();let eggParent=run.enemies.find(e=>e.type==="copepod");eggParent.energy=100;eggParent.nextBreed=0;eggParent.budAt=.1;run.time=10;ecologicalStep(eggParent,.1,buildEcoGrid(run.enemies),buildEcoGrid(run.nutrients),2)');assert(ev('run.eggs.length===1'));ev('run.time=24;populationTick(.1)');assert(ev('run.eggs.length===0&&run.births>=1'));
ev('start();run.p.inv=1000;for(let i=0;i<600;i++){run.time+=.1;populationTick(.1)}');assert(ev('run.enemies.length>100&&run.enemies.length<=ECO_CAP'));assert(ev('run.births>0'));assert(ev('run.ecoDeaths>0'));assert(ev('run.enemies.every(e=>Number.isFinite(e.x)&&Number.isFinite(e.hp))'));
console.log('PASS: independent predation, decomposition, gestation, eggs, offspring, three simulation distances and one minute of autonomous ecology.');
ev('start();run.p.stage=4;run.p.weapons={acid:1};run.p.x=run.boss.x-100;run.p.y=run.boss.y;run.p.angle=0;enterRegion(run.map.boss);run.p.weaponCd={};attackApparatus("acid");draw()');assert(ev('run.bullets.some(b=>b.friend)'));ev('hurt(run.boss,999999);for(let i=0;i<65&&mode==="play";i++){run.p.inv=100;update(.03)}');assert.equal(ev('mode'),'end');assert(elements.get('modalcontent').innerHTML.includes('COLONIA DISTRUTTA'));
assert.equal(ev('profile.archive.length'),0);ev('openEditor()');assert.equal(ev('genomeCost(editorGenome)'),0);
ev('start();run.p.stage=3;run.p.weapons={mandible:1};let n=run.map.nurseries[0];run.p.x=n.x;run.p.y=n.y;updateHUD()');elements.get('morph-open').onclick();assert.equal(ev('mode'),'morph');elements.get('morph-right').onclick();assert(ev('run.p.parts["weapon:mandible:0"].rot')>.1);ev('renderGeneticUI(1)');elements.get('morph-back').onclick();assert.equal(ev('mode'),'play');
for(const id of ev('bioWeapons.map(w=>w.id)')){ev('run.p.stage=5;run.p.weapons={};run.p.weapons['+JSON.stringify(id)+']=1;paintOrganism(ctx,run.p,1);weaponLevelUp(run.p,'+JSON.stringify(id)+');weaponLevelUp(run.p,'+JSON.stringify(id)+');paintOrganism(ctx,run.p,1)');assert.equal(ev('run.p.weapons['+JSON.stringify(id)+']'),3)}
ev('for(let e of run.enemies)actor(e,1)');assert.equal(ev('bioWeapons.length'),18);
console.log('PASS: boss present from beginning and directly reachable, new primordial editor, chambers, 18 weapon families, all species draw.');
ev('start();setZoom(2.5)');assert.equal(ev('zoomFactor'),2.5);ev('setZoom(.01)');assert.equal(ev('zoomFactor'),.6);ev('setZoom(1);resize()');assert.equal(ev('zoomFactor'),1);
const mobile={...env,window:{addEventListener(){}},matchMedia:()=>({matches:true}),navigator:{maxTouchPoints:5},localStorage:{data:new Map(),getItem(k){return this.data.get(k)||null},setItem(k,v){this.data.set(k,v)},removeItem(k){this.data.delete(k)}}};vm.createContext(mobile);vm.runInContext(code,mobile);const m=s=>vm.runInContext(s,mobile);
m('start();setZoom(1)');assert(!m('gestureMode()'));assert(elements.get('touch').classList.contains('show'));m('profile.controlMode="gesture";syncControls()');assert(m('gestureMode()'));
m('cameraTouchDown({pointerType:"touch",pointerId:1,clientX:100,clientY:400});cameraTouchMove({pointerId:1,clientX:150,clientY:400});cameraTouchDown({pointerType:"touch",pointerId:2,clientX:950,clientY:400});run.time=.3;gestureTick()');assert(m('stick.x')>.9);assert(m('fireHeld'));assert.equal(m('pinchIds'),null);m('cameraTouchEnd({pointerId:2});cameraTouchEnd({pointerId:1})');
m('gestureStart({pointerId:2,clientX:950,clientY:400});gestureMove({pointerId:2,clientX:950,clientY:300});gestureEnd({pointerId:2});');assert.equal(m('run.p.dashCd'),0);m('growLocomotion(run.p,"flagellum");gestureStart({pointerId:2,clientX:950,clientY:400});gestureMove({pointerId:2,clientX:950,clientY:300});gestureEnd({pointerId:2})');assert(m('run.p.dashCd')>0);
m('run.p.unlockPulse=true;run.p.selectedCommand="sense";run.time=1;gestureStart({pointerId:2,clientX:950,clientY:400});gestureEnd({pointerId:2});run.time=1.2;gestureStart({pointerId:2,clientX:950,clientY:400});gestureEnd({pointerId:2})');assert(m('run.p.pulseCd')>0);
m('cameraTouchDown({pointerType:"touch",pointerId:3,clientX:100,clientY:400});cameraTouchDown({pointerType:"touch",pointerId:4,clientX:200,clientY:400});cameraTouchMove({pointerId:4,clientX:300,clientY:400})');assert.equal(m('zoomFactor'),2);assert(!m('fireHeld'));
console.log('PASS: classic default, optional gestures, swipe, double tap, pinch and zoom.');

// Regression: player grows while grazing an obstacle; old four-point movement deadlocked.
ev('start();let o={x:run.p.x+80,y:run.p.y,r:50,biome:"bacterial"};run.map.obstacles=[o];run.p.x=o.x-o.r-10;run.p.y=o.y;run.p.r=12');
assert(ev('valid(run.p.x,run.p.y,collisionRadius(run.p))'));
ev('run.p.r=29');assert(!ev('valid(run.p.x,run.p.y,collisionRadius(run.p))'));ev('move(run.p,-5,0)');assert(ev('valid(run.p.x,run.p.y,collisionRadius(run.p))'));assert(ev('run.p.x<o.x-o.r-21'));
ev('run.p.x=o.x;run.p.y=o.y;move(run.p,0,0)');assert(ev('valid(run.p.x,run.p.y,collisionRadius(run.p))'));
ev('run.p.x=run.map.bounds.x-2;run.p.y=WORLD_H/2;recoverPosition(run.p)');assert(ev('valid(run.p.x,run.p.y,collisionRadius(run.p))'));
ev('run.p.x=o.x-o.r-18;run.p.y=o.y;run.p.r=12;run.p.stage=2;run.p.evolved=2;run.p.r=29;openMorph()');ev('closeMorph()');assert(ev('valid(run.p.x,run.p.y,collisionRadius(run.p))'));ev('let beforeMove=run.p.x;move(run.p,-15,0)');assert(ev('run.p.x<beforeMove'));
console.log('PASS: collision after growth, exact center penetration, world edge recovery and evolution selection.');
m('profile.controlMode="classic";start();classicStickDown({pointerId:6,clientX:110,clientY:61});');assert(m('stick.x')>.8);m('openEvolution(null,"run")');assert.equal(m('stickId'),null);assert.equal(m('stick.x'),0);elements.get('evo-back').onclick();m('classicStickDown({pointerId:7,clientX:115,clientY:61});');assert(m('stick.x')>.9);m('classicStickEnd({pointerId:6})');assert(m('stick.x')>.9);m('classicStickEnd({pointerId:7})');assert.equal(m('stick.x'),0);
console.log('PASS: joystick captured again after evolution; late end event cannot reset new touch.');

// Drag & drop uses the same physical part coordinates as combat, with independent inventory.
ev('start();run.p.stage=3;run.p.weapons={acid:1};openMorph();let part=allParts(run.p).find(o=>o.type==="weapon");setPart(run.p,part.key,part.a,part.rot,part.s,true,false);renderMorph()');assert(!ev('canFire(run.p)'));assert(ev('allParts(run.p).some(o=>o.stored)'));
ev('let f=morphFrame($("morph-preview"),run.p);trayDown({pointerId:91,clientX:-15,clientY:-15},part.key);morphMove({pointerId:91,clientX:f.cx-16*f.unit,clientY:f.cy});morphEnd({pointerId:91,clientX:f.cx-16*f.unit,clientY:f.cy,type:"pointerup"})');assert(ev('canFire(run.p)'));assert(ev('Math.abs(angularDifference(allParts(run.p).find(o=>o.key===part.key).a,Math.PI))<.04'));
ev('morphTabTo("body");f=morphFrame($("morph-preview"),run.p);let oldShape=shapeOf(run.p).length;let handle=morphHandles(run.p)[0];morphDown({pointerId:92,clientX:f.cx+handle.x*f.unit,clientY:f.cy});morphMove({pointerId:92,clientX:f.cx+(handle.x+8)*f.unit,clientY:f.cy});morphEnd({pointerId:92,clientX:f.cx+(handle.x+8)*f.unit,clientY:f.cy,type:"pointerup"})');assert(ev('shapeOf(run.p).length>oldShape'));assert(ev('shapeStats(run.p).speed<1'));
ev('run.p.angle=0;run.enemies=[];let rear=spawn("ciliate",run.p.x-65,run.p.y,run.room),front=spawn("ciliate",run.p.x+65,run.p.y,run.room);let chosen=portTarget(run.p,weaponById("acid"),1,true)');assert.equal(ev('chosen.e.id'),ev('rear.id'));ev('setPart(run.p,part.key,0,0,1,false,false);chosen=portTarget(run.p,weaponById("acid"),1,true)');assert.equal(ev('chosen.e.id'),ev('front.id'));
ev('trayDown({pointerId:93,clientX:-15,clientY:-15},part.key);morphMove({pointerId:93,clientX:200,clientY:200});morphEnd({pointerId:93,clientX:200,clientY:200,type:"pointerup"})');assert(!ev('canFire(run.p)'));ev('closeMorph()');
console.log('PASS: pointer drag from tray to rear, body handles, direction-dependent target, remove to inventory.');
ev('menu();openAtlas()');assert.equal(ev('atlasData("mutations").length'),62);assert.equal(ev('atlasData("species").length'),40);assert.equal(ev('atlasData("biomes").length'),7);
ev('for(let tab of ["mutations","species","biomes"]){atlasTab=tab;renderAtlas();for(let x of atlasEntries){atlasSelected=x.id;drawAtlas(1)}}');
ev('let oldProfile=JSON.stringify(profile);startSandbox();sandboxInstall("weapon:claw");sandboxInstall("mut:regen");sandboxInstall("body:segmented");sandboxInstall("loc:arachnid");renderGeneticUI(1)');assert(ev('run.sandbox&&run.p.weapons.claw===1&&run.p.mut.regen===1'));assert(ev('allParts(run.p).some(o=>o.type==="locleg")'));elements.get('morph-install').onclick();elements.get('morph-back').onclick();ev('finish(false,true)');assert.equal(ev('mode'),'atlas');assert(ev('JSON.stringify(profile)===oldProfile'));
console.log('PASS: full 62-entry mutation atlas, all 40 species, seven biomes, sandbox isolation and movable legs.');
ev('start();run.p.stage=4;run.p.weapons={mandible:1};openMorph();let mand=allParts(run.p).find(o=>o.type==="weapon");morphSym=true;setPart(run.p,mand.key,1,1.2,1.3,false);morphSym=false');assert(ev('allParts(run.p).filter(o=>o.family==="weapon:mandible").some(o=>Math.abs(o.a+1)<.01&&Math.abs(o.rot+1.2)<.01)'));
ev('let mf=morphFrame($("morph-preview"),run.p),it=allParts(run.p).find(o=>o.key===mand.key),aa=anchorFor(run.p,it.a),mk=visualScale(run.p);let px=mf.cx+(aa.x+Math.cos(it.rot)*10*it.s)*mk*mf.unit,py=mf.cy+(aa.y+Math.sin(it.rot)*10*it.s)*mk*mf.unit;morphDown({pointerId:100,clientX:px,clientY:py});morphDown({pointerId:101,clientX:px+12,clientY:py});morphMove({pointerId:101,clientX:px+18,clientY:py+8});morphEnd({pointerId:101,clientX:px+18,clientY:py+8,type:"pointerup"});morphEnd({pointerId:100,clientX:px,clientY:py,type:"pointerup"})');assert(ev('allParts(run.p).find(o=>o.key===mand.key).s>1.3'));assert(ev('allParts(run.p).find(o=>o.key===mand.key).rot>1.2'));
console.log('PASS: symmetry and two-pointer rotation/scale.');

// Heritable variation and ecological consequences: mutation changes offspring, not adults.
ev('wireAtlas();let baseGenes=normalizeEcoGenome();let armored=ecoPhenotype("prey",{armor:4}),plain=ecoPhenotype("prey",baseGenes);let swift=ecoPhenotype("copepod",{motility:4}),standard=ecoPhenotype("copepod",baseGenes);');
assert(ev('armored.hp>plain.hp&&armored.resist<plain.resist&&armored.speed<plain.speed&&armored.metabolism>plain.metabolism'));
assert(ev('swift.speed>standard.speed&&swift.metabolism>standard.metabolism'));
assert(ev('ecoPhenotype("rotifer",{economy:4}).metabolism<ecoPhenotype("rotifer",{}).metabolism'));
ev('let mutationRolls=[0,0,0];let inherited=offspringGenome(baseGenes,()=>mutationRolls.shift())');assert(ev('inherited.armor===1&&baseGenes.armor===0'));
ev('start();let egg=spawn("copepod",run.p.x+30,run.p.y,run.room,false,{genes:{armor:4,feeding:2},generation:3});egg.energy=100;egg.budAt=.1;egg.nextBreed=0;run.time=10;ecologicalStep(egg,.1,buildEcoGrid([]),buildEcoGrid([]),0)');
assert(ev('run.eggs.length===1&&run.eggs[0].lineage.generation===4&&run.eggs[0].lineage.genes.armor>=3&&egg.genes.armor===4'));
ev('run.time=24;populationTick(.1)');assert(ev('run.enemies.some(e=>e.type==="copepod"&&e.generation===4&&e.genes.armor>=3)'));
ev('let before=egg.genes.armor;paintOrganism(ctx,run.p,0);actor(egg,1)');assert(ev('egg.genes.armor===before'));
assert(ev('ecologyLight({biome:"primordial"},0,0,0)>ecologyLight({biome:"heart"},0,0,0)'));
ev('menu();openAtlas();$("atlas-taxonomy").onclick()');assert.equal(elements.get('atlas-gallery').children.length,40);
ev('drawAtlas(1);$("atlas-search").value="volvox";renderAtlas()');assert.equal(elements.get('atlas-gallery').children.length,1);
elements.get('atlas-gallery').children[0].onclick();assert(ev('atlasSpeciesDetail&&atlasSelected==="algae"'));
elements.get('variant-extreme').onclick();ev('drawAtlas(2)');assert(ev('atlasRank===4'));
elements.get('atlas-test').onclick();assert(ev('mode==="play"&&run.sandbox&&run.enemies[0].genes.armor===4&&run.enemies[0].type==="algae"'));
ev('menu();openAtlas();$("atlas-taxonomy").onclick();$("atlas-search").value="does-not-exist";renderAtlas();drawAtlas(3)');assert.equal(elements.get('atlas-gallery').children[0].textContent,'Nessun organismo trovato');
ev('$("atlas-search").value="";renderAtlas();$("atlas-gallery").children[0].onclick();$("atlas-return").onclick()');assert.equal(elements.get('atlas-gallery').children.length,40);
console.log('PASS: visual gallery, scientific search, natural/adapted/extreme preview and sandbox; inherited genome, egg lineage, energetic trade-offs and light gradient.');

// Independent active organ commands, actual anatomical mounting, payload effects.
ev('menu();start();run.p.stage=4;run.p.weapons={acid:1,harpoon:1,mandible:1};run.p.unlockPulse=true;run.enemies=[];refreshCommands()');
assert(ev('commandList(run.p).filter(c=>weaponById(c.id)).length===3&&commandList(run.p).some(c=>c.id==="sense")'));
ev('updateWeapons(.1)');assert.equal(ev('run.bullets.length'),0);
ev('let oldEnergy=run.p.energy;activateCommand("acid")');assert(ev('run.bullets.length>0&&run.bullets.every(b=>b.weapon==="acid"&&b.payload==="corrosive")&&run.p.energy<oldEnergy'));
assert(ev('run.p.weaponCd.acid>0&&!run.p.weaponCd.harpoon'));let shots=ev('run.bullets.length');ev('activateCommand("acid")');assert.equal(ev('run.bullets.length'),shots);
ev('acquireSecretion(run.p,"neuro");run.p.payloads.harpoon="neuro";activateCommand("harpoon")');assert(ev('run.bullets.some(b=>b.weapon==="harpoon"&&b.payload==="neuro")'));
ev('let senseCount=run.bullets.length;neuralSense()');assert(ev('run.p.senseUntil>run.time&&run.bullets.length===senseCount'));
ev('let sensorPart=allParts(run.p).find(o=>o.id==="neural");setPart(run.p,sensorPart.key,sensorPart.a,sensorPart.rot,sensorPart.s,true,false);run.p.mut.regen=1');assert(!ev('abilityMounted(run.p,"pulse")'));
ev('let acidParts=allParts(run.p).filter(o=>o.id==="acid");for(let it of acidParts)setPart(run.p,it.key,it.a,it.rot,it.s,true,false);run.p.weaponCd.acid=0');assert(!ev('activateCommand("acid")'));assert(!ev('commandList(run.p).some(c=>c.id==="acid")'));
ev('let foe=spawn("tardigrade",run.p.x+30,run.p.y,run.room,false,{genes:{armor:2},generation:0});for(let id of ["neuro","cyto","corrosive","adhesive","irritant","repellent","digestive"])weaponHit(foe,.1,"harpoon",1,id)');
assert(ev('foe.stun>0&&foe.poison>0&&foe.corrosion>0&&foe.adhesive>0&&foe.irritation>0&&foe.repellent>0'));
console.log('PASS: no default attacks, independent cooldowns/energy, distinct payloads, installed organ requirement, neural sensing without weapon damage.');

// Renewable biomass, species-specific diet, broods with parent response and real lost offspring.
ev('start();run.p.stage=2;run.p.weapons={};run.nutrients=[];run.flora=[];run.eggs=[];let patch=spawnFood("diatom",run.p.x,run.p.y);');
assert(!ev('playerCanEat(patch,run.p)'));ev('run.p.weapons.hammer=1');assert(ev('playerCanEat(patch,run.p)'));
ev('let biomass=patch.biomass;consumeResource(patch,run.p);');assert(ev('patch.biomass<biomass&&!patch.dead'));
ev('let reduced=patch.biomass;for(let i=0;i<20;i++)updateFlora(.2)');assert(ev('patch.biomass>reduced&&patch.biomass<=patch.capacity'));
ev('let guardian=spawn("detritivore",run.p.x+25,run.p.y,run.room);let brood=makeBrood(guardian,run.p.x,run.p.y,{genes:guardian.genes,generation:1});run.flora=[];run.p.feedCd=0;nutritionTick(.05)');
assert(ev('brood.quantity===2&&guardian.anger>0&&run.eatenEggs===1'));
ev('let breeder=spawn("copepod",run.p.x+35,run.p.y,run.room);let carried=makeBrood(breeder,breeder.x,breeder.y,{genes:breeder.genes,generation:1});updateBroodPositions();let carryX=carried.x;breeder.x+=10;updateBroodPositions()');assert(ev('carried.carried&&carried.x!==carryX'));
ev('run.enemies=[guardian];run.eggs=[brood];while(brood.quantity>0)consumeResource(brood,run.p);run.time=brood.hatchAt+1;populationTick(.1)');assert(ev('run.births===0&&run.eggs.length===0'));
ev('menu();wireAtlas();openAtlas();$("atlas-ecology").onclick();atlasCategory="Risorsa vivente";renderAtlas()');assert.equal(elements.get('atlas-gallery').children.length,6);ev('drawAtlas(4)');
elements.get('atlas-gallery').children[0].onclick();assert(ev('atlasSpeciesDetail&&atlasSelected==="filament"'));ev('drawAtlas(5)');
elements.get('atlas-test').onclick();assert(ev('mode==="play"&&run.sandbox&&run.flora.some(q=>q.type==="filament")'));
console.log('PASS: six living food classes, renewable biomass, anatomical diet, guarded/carrying brood, eaten eggs cannot hatch, food gallery and sandbox.');

// Sensor mounting, angular detection, passive/active signals and documented gallery.
ev('menu();start();run.map.obstacles=[];run.p.angle=0;run.p.stage=6;run.p.sensors={};run.p.x=run.map.root.cx;run.p.y=run.map.root.cy;let distant={x:run.p.x+180,y:run.p.y,r:8,type:"ciliate",motion:50};');
assert.equal(ev('perception(run.p,distant)'),null);
ev('acquireSensor(run.p,"chemical")');assert.equal(ev('perception(run.p,distant)'),'chemical');
ev('run.p.sensors={vision:3};let eyes=allParts(run.p).filter(o=>o.type==="sensor");for(let it of eyes)setPart(run.p,it.key,it.a,0,2,false,false)');
assert.equal(ev('perception(run.p,distant)'),'detail');
ev('for(let it of eyes)setPart(run.p,it.key,it.a,Math.PI,2,false,false)');assert.notEqual(ev('perception(run.p,distant)'),'detail');
ev('run.p.sensors={electro:1};run.p.energy=100;let oldShots=run.bullets.length');assert(ev('commandList(run.p).some(c=>c.id==="electro")'));
assert(ev('electroSense()&&run.p.energy===95&&run.p.electroCd===8&&run.bullets.length===oldShots'));assert(!ev('electroSense()'));
ev('for(let it of allParts(run.p).filter(o=>o.type==="sensor"))setPart(run.p,it.key,it.a,it.rot,it.s,true,false)');
assert(!ev('commandList(run.p).some(c=>c.id==="electro")'));
assert.equal(ev('atlasData("senses").length'),6);assert.equal(ev('atlasData("apparatus").length'),18);
assert(ev('Object.keys(senseData).every(id=>atlasPhotoCatalog[id]?.src.startsWith("data:image/jpeg;base64,")&&atlasPhotoCatalog[id].license&&atlasPhotoCatalog[id].source)'));
ev('menu();openAtlas();$("atlas-anatomy").onclick();atlasCategory="Apparato sensoriale";renderAtlas();drawAtlas(10)');assert.equal(elements.get('atlas-gallery').children.length,6);
elements.get('atlas-gallery').children[0].onclick();assert(ev('atlasSpeciesDetail&&atlasSelected==="sensor:photo"'));
elements.get('atlas-test').onclick();assert(ev('run.sandbox&&run.omniscient===false&&run.p.sensors.photo===1'));
console.log('PASS: sensory anatomy, direction, chemical traces, independent electroreception, offline photo attribution and sensory sandbox.');

// Universal 2-column atlas, no photographs overlaid on cards, separate detail modes.
ev('menu();openAtlas();for(let tab of ["mutations","species","biomes","apparatus","senses","food"]){atlasTab=tab;atlasSpeciesDetail=false;atlasSelected=null;renderAtlas();if(atlasCards.length!==atlasEntries.length)throw Error(tab);drawAtlas(20)}');
ev('atlasTab="apparatus";atlasSpeciesDetail=false;atlasSelected=null;renderAtlas()');
assert.equal(elements.get('atlas-gallery').children.length,18);
assert(ev('atlasCards.every(card=>card.canvas&&card.entry.weapon)'));
elements.get('atlas-gallery').children[2].onclick();assert(ev('atlasSpeciesDetail&&atlasView==="isolated"'));
elements.get('atlas-installed').onclick();assert(ev('atlasView==="installed"'));ev('drawAtlas(21)');
assert(ev('previewPhenotype({weapon:"mandible"}).previewParts.length===2&&previewPhenotype({weapon:"mandible"}).previewParts.every(x=>x.type==="weapon")'));
assert(ev('previewPhenotype({sensor:"vision"}).previewParts.every(x=>x.type==="sensor")'));
ev('for(let e of [...atlasData("mutations"),...atlasData("senses"),...atlasData("biomes"),...atlasData("species"),...atlasData("food")])drawCatalogEntry($("atlas-preview"),e,1)');
assert(ev('atlasData("species").length===40&&new Set(atlasData("species").map(e=>e.scientific)).size===40&&atlasData("species").every(e=>!e.scientific.includes("spp.")&&e.id!=="boss")'));
ev('start();let seeded=new Set(run.enemies.map(e=>e.type));');assert(ev('atlasData("species").every(e=>seeded.has(e.id))'));assert(ev('run.enemies.length<ECO_CAP'));
assert(ev('species.bdello.diet.every(x=>["ecoli","pseudomonas"].includes(x))&&species.vorticella.speed===0&&species.chlorella.speed===0'));
ev('run.p.stage=4;run.p.weapons={mandible:1,chelicera:1,raptorial:1,claw:1,hammer:1,stinger:1};for(let id of ["mandible","chelicera","raptorial","claw","hammer"]){let parts=visualGenome(run.p).filter(o=>o.id===id);if(parts.length!==2||parts[0].handed!==-parts[1].handed||Math.abs(parts[0].a+parts[1].a)>1e-10)throw Error(id)}let single=allParts(run.p).find(o=>o.id==="stinger");setPart(run.p,single.key,1,1,1,false,true)');
assert(ev('visualGenome(run.p).filter(o=>o.id==="stinger").length===1'));
ev('startSandbox();$("sandbox-catalog-toggle").onclick();$("sandbox-catalog-search").value="cheliceri";renderSandboxCatalog()');
assert(elements.get('sandbox-catalog').children.length>=1);elements.get('sandbox-catalog').children[0].onclick();assert(ev('run.p.weapons.chelicera===1'));
console.log('PASS: all six atlas galleries, 40 distinct real species seeded, dedicated isolated and mounted previews, bilateral reflection, single organ stays single, visual sandbox catalog.');

// Modular anatomy and cycle-preserving persistent ecosystem.
ev('start();run.p.stage=4;run.p.weapons={mandible:1,tail:1};let cpart=allParts(run.p).find(o=>o.id==="mandible"),tpart=allParts(run.p).find(o=>o.id==="tail");let rootPort=weaponPorts(run.p,weaponById("mandible"))[0];if(!attachPart(run.p,cpart.key,tpart.key))throw Error("attach");let newPort=weaponPorts(run.p,weaponById("mandible"))[0]');assert(ev('newPort.depth===1&&newPort.eff<1&&hyp(rootPort.x-newPort.x,rootPort.y-newPort.y)>5'));assert(!ev('attachPart(run.p,tpart.key,cpart.key)'));
ev('run.enemies[0].target=run.enemies[1];run.enemies[1].target=run.enemies[0];run.p.biomass=123;run.p.geneDNA=45;run.time=77;run.explored.add("test-save");run.bullets.push({hit:new Set([7]),life:1});run.savedCount=run.enemies.length');assert(ev('saveRunSlot("1",true)'));ev('menu();loadRunSlot("1")');assert(ev('run.p.biomass===123&&run.time===77&&run.enemies.length===run.savedCount&&run.enemies[0].target.target===run.enemies[0]&&run.explored.has("test-save")&&run.bullets.at(-1).hit.has(7)&&run.p.parts[cpart.key].parent===tpart.key'));assert(ev('run.map.regions.includes(run.map.root)'));
ev('menu();openAtlas();openEvolution("weapon:mandible","atlas");drawEvolution(1)');assert(ev('evoNodes()["weapon:mandible"].req.includes("base:oral")'));assert(ev('new Set(Object.keys(atlasGroups).flatMap(t=>atlasData(t).map(x=>x.id))).size===Object.keys(atlasGroups).flatMap(t=>atlasData(t)).length'));
console.log('PASS: modular port position, load and cycle protection, complete save/load with circular references and sets, independent atlas categories and graphic prerequisite graph.');

// Android native back delegates to a single navigator. Test every active mode and its parent.
const back=()=>ev('window.biopunkBack()');
function returns(from,to){assert.equal(ev('mode'),from);assert.equal(back(),false);assert.equal(ev('mode'),to)}
ev('menu()');assert.equal(back(),true);
ev('openEditor()');returns('editor','menu');
ev('mode="settings";$("settings").classList.remove("hidden")');returns('settings','menu');
ev('openSaveScreen("load")');returns('saves','menu');
ev('openAtlas();atlasTab="anatomy";atlasSelected="weapon:mandible";atlasSpeciesDetail=true;renderAtlas();openEvolution("weapon:mandible","atlas")');returns('evolution','atlas');assert(ev('atlasSpeciesDetail&&atlasSelected==="weapon:mandible"'));returns('atlas','atlas');assert(!ev('atlasSpeciesDetail'));returns('atlas','menu');
ev('start();let navRun=run;run.p.biomass=77;openEvolution(null,"run")');returns('evolution','play');assert(ev('run===navRun&&run.p.biomass===77'));returns('play','pause');assert(ev('readRunSlot("auto").meta.id===run.saveId'));ev('openSaveScreen("save","pause")');returns('saves','pause');returns('pause','play');assert(ev('run===navRun'));
ev('openMorph("run");openEvolution("weapon:mandible","morph");openMorph("evolution")');returns('morph','evolution');returns('evolution','morph');returns('morph','play');
ev('openEvolution("weapon:mandible","run");openMorph("evolution")');returns('morph','evolution');returns('evolution','play');
ev('finish(false,true)');returns('end','menu');
ev('openAtlas();atlasTab="anatomy";atlasSelected="weapon:mandible";atlasSpeciesDetail=true;renderAtlas();openEvolution("weapon:mandible","atlas");startSandbox()');returns('morph','play');ev('sandboxPanel()');returns('sandbox','play');returns('play','pause');returns('pause','play');ev('finish(false,true)');assert.equal(ev('mode'),'evolution');returns('evolution','atlas');assert(ev('atlasSpeciesDetail'));returns('atlas','atlas');returns('atlas','menu');
assert(/#evo-viewport\{position:relative/.test(fs.readFileSync(require('path').join(__dirname,'../app/src/main/assets/index.html'),'utf8')));
console.log('PASS: Android back delegates every active mode, preserves run and atlas detail, returns from sandbox, root exits, and graph viewport contains canvas.');

// The visual perception remains the same entity geometry through its sensing transition.
ev('menu();start();let signalTest={x:run.p.x+100,y:run.p.y,r:4};let seenPaint=0;let noSignal={x:run.p.x+1000,y:run.p.y,r:4};renderPerceived(noSignal,null,[],"food",()=>seenPaint++)');assert.equal(ev('seenPaint'),0);
ev('renderPerceived(signalTest,"chemical",[],"food",()=>seenPaint++)');assert(ev('seenPaint===1&&perceivedVisuals.get(signalTest).value>0&&perceivedVisuals.get(signalTest).value<.6'));
ev('let lowerSignal=perceivedVisuals.get(signalTest).value;run.time+=.05;renderPerceived(signalTest,"detail",[],"food",()=>seenPaint++)');assert(ev('seenPaint===2&&perceivedVisuals.get(signalTest).value>lowerSignal&&perceivedVisuals.get(signalTest).value<1'));
ev('run.time+=.9;renderPerceived(signalTest,"detail",[],"food",()=>seenPaint++)');assert(ev('perceivedVisuals.get(signalTest).value>.99'));ev('run.time+=.05;renderPerceived(signalTest,null,[],"food",()=>seenPaint++)');assert(ev('perceivedVisuals.get(signalTest).value<1'));ev('run.time+=.9;renderPerceived(signalTest,null,[],"food",()=>seenPaint++)');assert(ev('perceivedVisuals.get(signalTest).value<.025'));
assert(!/function drawSignal\(/.test(code));
// Reproduce the user's C1 situation, far from a camera, then return to develop.
ev('wireEvolution();start();run.time=74;run.p.biomass=125;run.p.geneDNA=59;run.p.energy=96;let cameraHome=run.map.nurseries[0];run.p.x=cameraHome.x+cameraHome.r+15;run.p.y=cameraHome.y;updateHUD()');assert(!ev('nearNursery()'));assert(!elements.get('evo-open').classList.contains('hidden'));assert(ev('run.evoReadyIds.includes("base:colony")&&nearestNursery().n===cameraHome'));assert(elements.get('evo-guide').textContent.includes('Camera'));ev('openEvolution(null,"run")');assert.equal(ev('mode'),'evolution');assert(ev('evoSelected==="base:colony"'));assert(elements.get('evo-acquire').disabled);elements.get('evo-acquire').onclick();assert.equal(ev('run.p.stage'),1);
ev('closeEvolution();run.p.x=cameraHome.x;run.p.y=cameraHome.y;openEvolution("base:colony","run")');assert(!elements.get('evo-acquire').disabled);elements.get('evo-acquire').onclick();assert.equal(ev('run.p.stage'),2);assert(ev('run.p.biomass===91&&run.p.geneDNA===49'));
assert(!/id="archive(?:-open)?"/.test(fs.readFileSync(require('path').join(__dirname,'../app/src/main/assets/index.html'),'utf8').split('<script>')[0]));assert.equal(ev('profile.archive.length'),0);assert(ev('savePrefix==="biopunk_save_110_"'));
console.log('PASS: no sensory proxies, gradual opacity/detail, evolution always accessible, nearest-camera guidance, acquisition gated, archive removed, save schema retained.');

// The visual layer is reused, composites once per frame, and retains animated geometry.
ev('menu();start();let cachedBackdrop=worldBackdrop(run.map),cachedCells=mapCells(run.map);let layerBefore=perceptionLayer.canvas;let layerComposites=0,paintCalls=0;let previousDrawImage=ctx.drawImage;ctx.drawImage=function(...args){if(args[0]===perceptionLayer.canvas)layerComposites++};beginPerceptionFrame(W/2,H/2);for(let i=0;i<24;i++){let q={x:run.p.x+100,y:run.p.y,r:4};renderPerceived(q,"chemical",[],"food",c=>paintCalls++)}finishPerceptionFrame();ctx.drawImage=previousDrawImage');assert(ev('layerComposites===1&&paintCalls===24&&perceptionLayer.canvas===layerBefore&&worldBackdrop(run.map)===cachedBackdrop&&mapCells(run.map)===cachedCells'));
assert(ev('visibleEntity({x:cam.x,y:cam.y,r:5})&&!visibleEntity({x:cam.x+W/zoom*2,y:cam.y,r:5})'));
assert(!/ctx\.filter='blur/.test(code));
ev('start();let distantGroup=run.enemies.filter(e=>hyp(e.x-run.p.x,e.y-run.p.y)>2000);run.time+=.016;populationTick(.016)');assert(ev('distantGroup.length>10&&new Set(distantGroup.map(e=>e.ecoDue)).size>10'));
ev('let perfDistant=evaluateDistant();function evaluateDistant(){return run.enemies.find(e=>e.ecoTier===2&&!e.dead)};let elapsedStart=perfDistant.age+perfDistant.stepDt;perfDistant.nextBreed=run.time+100;for(let i=0;i<120;i++){run.time+=.016;populationTick(.016)}');assert(ev('perfDistant.dead||Math.abs(perfDistant.age+perfDistant.stepDt-elapsedStart-1.92)<.02'));
console.log('PASS: shared perception compositing, immutable map caching, camera culling, staggered ecological work and conserved simulation time.');

// Evolution gallery, objective and non-destructive comparison.
ev('menu();start();run.time=74;run.p.biomass=125;run.p.geneDNA=59;run.p.energy=96;openEvolution(null,"run")');
assert(ev('evoView==="list"&&evoListTab==="all"&&evoCards.length>0&&evoCards.some(q=>evoReady(run.p,q.node))'));
assert(elements.get('evo-graph-view').classList.contains('hidden'));
ev('renderEvoScreen(1);openEvoDetail("base:colony")');
assert(ev('evoView==="detail"&&evoPreview!==run.p&&evoPreview.stage===2&&run.p.stage===1&&run.p.biomass===125&&evoRank(run.p,"base:colony")===0'));
ev('openEvoGraph("base:colony");renderEvoScreen(2)');assert(ev('evoView==="graph"'));back();assert(ev('evoView==="detail"'));back();assert(ev('evoView==="list"'));back();assert(ev('mode==="play"'));
ev('openEvolution(null,"run");openEvoDetail("weapon:mandible");setEvolutionGoal("weapon:mandible")');
assert(ev('goalFor(run.p).id==="weapon:mandible"&&!goalFor(run.p).done'));
assert(ev('objectivePlan(run.p,"weapon:mandible").at(-1).id==="weapon:mandible"&&objectivePlan(run.p,"weapon:mandible").some(q=>q.id==="base:oral")'));
assert(ev('run.p.stage===1&&evoRank(run.p,"weapon:mandible")===0'));
back();assert(!elements.get('evo-goal').classList.contains('hidden'));
ev('evoListTab="all";$("evo-list-search").value="Mandibole";renderEvoCards()');assert(ev('evoCards.length>0&&evoCards.every(q=>q.node.title.toLowerCase().includes("mandibole")||q.node.desc.toLowerCase().includes("mandibole"))'));
ev('saveRunSlot("2");menu();loadRunSlot("2")');assert(ev('goalFor(run.p).id==="weapon:mandible"'));
console.log('PASS: visual gallery, research, hierarchical navigation, non-destructive previews, guided objective and persisted goal.');

// Laboratory sections, functional grouping, individual plans, in-theme picker and morph navigation.
ev('menu();start();run.time=240;run.p.biomass=700;run.p.geneDNA=400;run.p.energy=100;acquireEvolution(run.p,"base:colony",true);let labCam=run.map.nurseries[0];run.p.x=labCam.x;run.p.y=labCam.y;openEvolution(null,"run")');
assert(ev('evoSection==="develop"&&evoCards.every(q=>!q.node.id.startsWith("mod:"))'));
assert(elements.get('evo-functions').children.length>=5);
ev('evoSetCategory("Percezione");evoListTab="all";renderEvoCards()');assert(ev('evoCards.length>0&&evoCards.every(q=>evoCategory(q.node)==="Percezione")'));
ev('evoSetSection("specialize")');assert(ev('evoCards.every(q=>evoSpecialization(run.p,q.node))'));
ev('acquireEvolution(run.p,"weapon:mandible",true);evoSetSection("specialize");evoListTab="all";renderEvoCards();evoFamily="weapon:mandible";renderEvoCards()');
assert(ev('evoCards.every(q=>evoFamilyKey(q.node)==="weapon:mandible")&&evoCards.some(q=>q.node.id==="mod:mandible:force")'));
ev('openEvoDetail("mod:mandible:force")');assert(!elements.get('evo-actionbar').classList.contains('hidden'));assert(ev('evoPreview!==run.p&&!run.p.mods.mandible&&evoPreview.mods.mandible.force===1'));
ev('openEvoPath("mod:mandible:force")');assert(ev('evoView==="path"&&evoPathCards.at(-1).node.id==="mod:mandible:force"'));assert(elements.get('evo-actionbar').classList.contains('hidden'));
ev('openEvoGraph("mod:mandible:force");$("evo-target").onclick()');assert(ev('evoPicker'));assert(elements.get('evo-target-options').children.length>0);back();assert(!ev('evoPicker'));assert(ev('evoView==="graph"'));back();assert(ev('evoView==="path"'));back();assert(ev('evoView==="detail"'));back();assert(ev('evoView==="list"'));
ev('openLabMorph()');assert.equal(ev('mode'),'morph');elements.get('morph-back').onclick();assert(ev('mode==="evolution"&&evoView==="list"&&evoSection==="specialize"'));
ev('evoSetSection("develop");evoListTab="owned";renderEvoCards()');assert(ev('evoCards.some(q=>q.node.id==="weapon:mandible")'));
const labMarkup=fs.readFileSync(require('path').join(__dirname,'../app/src/main/assets/index.html'),'utf8').split('<script>')[0].split('id="evolution"')[1].split('id="upgrade"')[0];assert(!labMarkup.includes('<select'));assert(!code.includes("circ(0,6,R+4,'#03090977')"));
console.log('PASS: laboratory sections, biological categories, apparatus-specific specializations, guided path, custom picker, fixed action bar, morph return and removed shadow.');

// Morphogenesis: tap-to-place, fixed paginated tray, contextual tools and cancelled drag.
ev('menu();start();run.p.stage=3;run.p.weapons={mandible:1,acid:1,tail:1};run.p.sensors={photo:1};openMorph();let uiPart=allParts(run.p).find(o=>o.id==="acid");setPart(run.p,uiPart.key,uiPart.a,uiPart.rot,uiPart.s,true,false);morphSelect(uiPart.key)');
assert(ev('morphPlace&&morphTab==="organs"'));assert(elements.get('morph-organs').children.length<=3);assert(!elements.get('morph-auto').classList.contains('hidden'));
ev('let uiFrame=morphFrame($("morph-preview"),run.p);morphDown({pointerId:201,clientX:uiFrame.cx-uiFrame.unit*run.p.r,clientY:uiFrame.cy});morphEnd({pointerId:201,clientX:uiFrame.cx-uiFrame.unit*run.p.r,clientY:uiFrame.cy,type:"pointerup"})');assert(ev('!morphPlace&&!allParts(run.p).find(o=>o.key===uiPart.key).stored'));assert(ev('Math.abs(angularDifference(allParts(run.p).find(o=>o.key===uiPart.key).a,Math.PI))<.04'));
ev('let oldParts=JSON.stringify(run.p.parts);trayDown({pointerId:202,clientX:5,clientY:150},uiPart.key);morphMove({pointerId:202,clientX:uiFrame.cx,clientY:uiFrame.cy})');assert(ev('JSON.stringify(run.p.parts)===oldParts'));ev('morphEnd({pointerId:202,clientX:uiFrame.cx,clientY:uiFrame.cy,type:"pointercancel"})');assert(ev('JSON.stringify(run.p.parts)===oldParts'));
ev('morphSelect(uiPart.key);let selectedBefore=JSON.stringify(run.p.parts);let uiTestuif=morphFrame($("morph-preview"),run.p),uiTestmounted=allParts(run.p).find(o=>o.key===uiPart.key),uiTestapos=partPose(run.p,uiTestmounted),uiTestvs=visualScale(run.p);let uiTestmx=uiTestuif.cx+(uiTestapos.x+Math.cos(uiTestapos.rot)*10*uiTestmounted.s)*uiTestvs*uiTestuif.unit,uiTestmy=uiTestuif.cy+(uiTestapos.y+Math.sin(uiTestapos.rot)*10*uiTestmounted.s)*uiTestvs*uiTestuif.unit;morphDown({pointerId:203,clientX:uiTestmx,clientY:uiTestmy});morphEnd({pointerId:203,clientX:uiTestmx,clientY:uiTestmy,type:"pointerup"})');assert(ev('JSON.stringify(run.p.parts)===selectedBefore'));
ev('morphPageTo(1)');assert(ev('morphPage===1'));assert(elements.get('morph-organs').children.length<=3);
ev('morphTabTo("body")');assert(elements.get('morph-organ-panel').classList.contains('hidden'));assert(!elements.get('morph-body-panel').classList.contains('hidden'));ev('setMorphShape(run.p,{length:1.5,width:1.25});refreshMorphStats()');assert.equal(elements.get('morph-length-val').textContent,'150%');ev('morphTabTo("organs");morphSelect(uiPart.key);morphPayloadSheet(true)');assert(ev('morphPayloadOpen'));back();assert(ev('mode==="morph"&&!morphPayloadOpen'));
ev('start();growLocomotion(run.p,"flagellum");openMorph();let c1dash=allParts(run.p).find(o=>o.type==="dash");assertC1();function assertC1(){if(!c1dash)throw Error("missing dash");setPart(run.p,c1dash.key,c1dash.a,c1dash.rot,c1dash.s,false,false);paintOrganism(ctx,run.p,1);drawMorph($("morph-preview"),run.p,1)}');assert(ev('run.p.stage===1&&abilityMounted(run.p,"dash")'));
console.log('PASS: tap placement, non-destructive cancelled drag, no tap relocation, paginated tray, body controls, secretion back and primordial organ rendering.');

// Use the same confirmation handler as the Android WebView.
ev('menu();profile.vit=5;profile.atk=5;start();let cleanStats=[run.p.max,run.p.damage];profile.vit=0;profile.atk=0;start()');
assert(ev('cleanStats[0]===run.p.max&&cleanStats[1]===run.p.damage&&run.guideId==="base:colony"'));
assert(!/playMenu|Evoluzione permanente|profile\.(atk|vit)/.test(code));
ev('run.p.energy=99;gain(10,"flora:a",15);gain(10,"flora:a",15);updateHUD()');
assert(ev('run.gains.amount.join(",")==="14,7,1"&&run.p.energy===100'));
assert.equal(elements.get('plus-energy').textContent,'+1% Energia');
ev('run.time=2;updateHUD();openEvolution(null,"run");evoSetCategory("Percezione")');
assert(elements.get('gains').classList.contains('hidden'));
assert(ev('evoCards.length>0&&evoCards.every(q=>!evoReady(run.p,q.node))'));
assert(ev('evoListReason(run.p,evoNodes()["base:colony"]).includes("20 biomassa")'));
ev('closeEvolution();let home15=run.map.nurseries[0];run.p.x=home15.x;run.p.y=home15.y;run.time=450;gain(2500);function develop15(id){openEvolution(id,"run");if($("evo-acquire").disabled)throw Error(id+" "+$("evo-action-status").textContent);$("evo-acquire").onclick();if(mode!=="play")throw Error(mode)};develop15("base:colony");run.time+=30;develop15("sensor:chemical")');
assert(ev('sensorPorts(run.p).some(o=>o.id==="chemical")&&run.growth.keys.length>0'));
ev('for(let step of objectivePlan(run.p,"weapon:mandible"))if(!step.done){run.time+=50;run.p.energy=100;develop15(step.id)}');
assert(ev('commandList(run.p).some(c=>c.id==="mandible")&&commandNodes.has("mandible")&&allParts(run.p).every(o=>!o.stored)'));
ev('menu();loadRunSlot("auto")');assert(ev('commandNodes.has("mandible")&&run.foodDiversity["flora:a"]===1'));
console.log('PASS: resource deltas, diversity, capped energy, guidance, blocked categories, automatic sensor and mandible installation, action button and autosave.');
