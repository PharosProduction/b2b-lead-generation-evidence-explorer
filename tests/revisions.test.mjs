import {compare} from '../docs/query-revision-register/model.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
test('directional diff',()=>assert.deepEqual(compare('a| X\nb|y\nc|z','b|Y\na|X\nd|z').map(r=>r.state),['Unchanged','Revised','Retired','Added']));
test('preserves pipes',()=>assert.equal(compare('a|b|c','a| b|c')[0].after,'b|c'));
test('rejects ambiguous sets',()=>{for (const s of ['','a','|test','x|','a|x\na|y']) assert.throws(()=>compare('q|y',s))});
