import test from 'node:test';
import assert from 'node:assert/strict';
import {quarterTurn} from '../src/ops.js';
test('four turns preserve pressure samples and upright labels in a mixed selection', () => {
  const groupIds=['g'];
  const items=[
    {id:'a',type:'rectangle',x:10,y:12,width:75,height:40,groupIds},
    {id:'b',type:'text',x:145,y:20,width:32,height:16,groupIds},
    {id:'c',type:'freedraw',x:140,y:22,points:[[0,0,0.6],[-4,6,0.3]],width:4,height:6,groupIds},
    {id:'d',type:'ellipse',x:0,y:20,width:32,height:16},
  ];
  const ids=['a','b','c'];
  let next=quarterTurn(items,ids);
  assert.equal(next[0].width,40);
  assert.equal(next[1].width,32);
  assert.deepEqual(next[2].points,[[0,0,0.6],[-6,-4,0.3]]);
  assert.equal(next[3],items[3]);
  for (let i=0;i<3;i++) next=quarterTurn(next,ids);
  for (const [i, {version,...el}] of next.entries()) assert.deepEqual(el,items[i]);
  assert.equal(quarterTurn(items,[]),items);
});
