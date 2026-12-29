import test from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from './analyze.mjs';
import {readFileSync} from 'node:fs';
const sample=x=>JSON.parse(readFileSync(new URL('./examples/'+x+'.json', import.meta.url)));
const measure=a=>analyze({a,b:a,thresholdMs:16}).a;
test('equal FPS and p99 can hide different burst lengths',()=>{
 const {a,b}=analyze(sample('burst'));
 assert.equal(a.avgFps,b.avgFps);assert.equal(a.p99Ms,b.p99Ms);
 assert.equal(a.longest.durationMs,38);assert.equal(b.longest.durationMs,152);assert.equal(b.longest.startMs,384);
 assert.equal(a.episodes,4);assert.equal(b.episodes,1);
});
test('spread sample',()=>assert.equal(analyze(sample('spread')).b.episodes,4));
test('a higher threshold can hide all bursts',()=>assert.equal(analyze(sample('threshold')).b.longest,null));
test('strict threshold; boundary splits episodes',()=>assert.equal(measure([17,16,17]).episodes,2));
test('trailing run included and bounds are 1-based',()=>assert.deepEqual(measure([4,18,20]).longest,{from:2,to:3,startMs:4,durationMs:38}));
test('longest duration, not most frames',()=>assert.equal(measure([18,19,3,51]).longest.from,4));
test('invalid samples rejected',()=>{for(const a of [[],[0],[1,-1],[Infinity],['1'],[NaN]]) assert.throws(()=>measure(a));});
test('compute from total time',()=>assert.equal(measure([10,30]).avgFps,50));
