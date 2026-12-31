import test from 'node:test';
import assert from 'node:assert/strict';
import {QUALITY_TIERS,pickInitialQuality,createFrameLoop,drawPerfHud} from '../dist/frame-loop.js';
import {createSandboxState,runSandboxAction,sandboxPanelHTML,drawSandboxOverlay} from '../dist/sandbox.js';

test('initial quality follows device class without touching desktop defaults',()=>{
 assert.equal(pickInitialQuality({cores:8,memory:8,width:1440}),'high');
 assert.equal(pickInitialQuality({coarsePointer:true,cores:8,memory:8,width:390}),'balanced');
 assert.equal(pickInitialQuality({width:768}),'balanced');
 assert.equal(pickInitialQuality({cores:2,width:1440}),'lite');
 assert.equal(pickInitialQuality({memory:2,width:1440}),'lite');
 assert.equal(pickInitialQuality({saveData:true,cores:8,width:1440}),'lite');
 assert.equal(pickInitialQuality({}),'high');
});

test('frame loop runs the four layers in order and reports per-layer timings',()=>{
 const order=[];let clock=0;
 const loop=createFrameLoop({
  input:()=>order.push('input'),update:()=>order.push('update'),render:()=>order.push('render'),monitor:(stats)=>order.push('monitor:'+stats.frame),
  perf:()=>{clock+=1;return clock},initialQuality:'high'
 });
 const first=loop.tick(1000);
 assert.deepEqual(order,['input','update','render','monitor:1']);
 assert.equal(first.frame,1);assert.equal(first.dt,1/60);assert.equal(first.quality.key,'high');
 assert.deepEqual(first.stageMs,{input:1,update:1,render:1,monitor:1});
 const second=loop.tick(1000+1000/60);
 assert.equal(second.frame,2);assert.ok(Math.abs(second.fps-60)<0.01);
 assert.equal(loop.stats.frame,2);
});

test('resume resets the frame clock so a long pause does not jump dt',()=>{
 const loop=createFrameLoop({perf:()=>0});loop.tick(1000);loop.tick(1000+1000/60);
 loop.resetClock();const after=loop.tick(60000);
 assert.equal(after.dt,1/60);
 assert.equal(after.deltaMs,null);
 assert.ok(after.fps<240);
});

test('adaptive quality downgrades after 2s low fps and upgrades after 5s high fps, with hysteresis',()=>{
 const changes=[];
 const loop=createFrameLoop({perf:()=>0,initialQuality:'high',autoQuality:true,onQualityChange:t=>changes.push(t.key)});
 let now=0;loop.tick(now);
 for(let i=0;i<140;i++){now+=1000/30;loop.tick(now)} // ~4.6s at 30fps → high → balanced → lite
 assert.equal(loop.qualityKey,'lite');
 assert.deepEqual(changes,['balanced','lite']);
 const statsAtLow=loop.stats;assert.ok(statsAtLow.fps<45);assert.equal(statsAtLow.autoQuality,true);
 for(let i=0;i<330;i++){now+=1000/60;loop.tick(now)} // ~5.5s at 60fps → only one step up
 assert.equal(loop.qualityKey,'balanced');
 for(let i=0;i<310;i++){now+=1000/60;loop.tick(now)} // another 5.2s → high
 assert.equal(loop.qualityKey,'high');
 assert.deepEqual(changes,['balanced','lite','balanced','high']);
});

test('manual quality lock stops auto changes until setQuality("auto")',()=>{
 const changes=[];const loop=createFrameLoop({perf:()=>0,initialQuality:'high',onQualityChange:t=>changes.push(t.key)});
 loop.setQuality('lite');assert.equal(loop.autoQuality,false);assert.equal(loop.qualityKey,'lite');
 let now=0;loop.tick(now);for(let i=0;i<400;i++){now+=1000/60;loop.tick(now)}
 assert.equal(loop.qualityKey,'lite');assert.deepEqual(changes,['lite']);
 loop.setQuality('auto');assert.equal(loop.autoQuality,true);
 for(let i=0;i<330;i++){now+=1000/60;loop.tick(now)}
 assert.equal(loop.qualityKey,'balanced'); // 5s 后先升一档
 assert.deepEqual(changes,['lite','balanced']);
});

test('sandbox dev tab exposes manual quality choices and info panel shows perf',()=>{
 const state=createSandboxState();assert.equal(state.quality,'auto');
 state.tab='dev';
 const html=sandboxPanelHTML({room:{type:'start',layoutName:''},roomId:1,seedLabel:'S',floor:1},state);
 assert.ok(html.includes('data-sandbox="quality"'));
 assert.ok(html.includes('F3'));
 assert.deepEqual(runSandboxAction({},state,'quality','lite'),{done:true});
 assert.equal(state.quality,'lite');
 assert.deepEqual(runSandboxAction({},state,'quality','bogus'),{done:false});
 state.info=true;
 const texts=[];const ctx={save(){},restore(){},fillRect(){},fillText(t){texts.push(t)},set font(v){},set fillStyle(v){},set textAlign(v){},set textBaseline(v){}};
 drawSandboxOverlay(ctx,{room:{enemies:[],layoutName:''},enemyBullets:[],bullets:[],effects:[],floor:2,roomId:3,p:{},seedLabel:'ABC',sandbox:true},state,58,{fps:58,quality:QUALITY_TIERS.balanced,autoQuality:false,stageMs:{input:1,update:2,render:3,monitor:0.5}});
 assert.ok(texts.some(t=>t.includes('58 FPS')));
 assert.ok(texts.some(t=>t.includes('画质 均衡 · 手动')));
 assert.ok(texts.some(t=>t.includes('1.0/2.0/3.0/0.5 ms')));
 const hud=[];drawPerfHud({...ctx,fillText(t){hud.push(t)}},{fps:59.6,quality:QUALITY_TIERS.high,autoQuality:true,stageMs:{input:0.2,update:1.2,render:2.4,monitor:0.1}});
 assert.ok(hud[0].includes('FPS 60 · 高画质 · 自动'));
 assert.ok(hud[1].includes('输入 0.2 · 逻辑 1.2 · 渲染 2.4 · 监控 0.1 ms'));
});
