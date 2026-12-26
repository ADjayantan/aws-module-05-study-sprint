import test from 'node:test';
import assert from 'node:assert/strict';
import {handler} from '../src/handler.mjs';

const run = (minutes,method='GET') => handler({
  version:'2.0', requestContext:{http:{method}}, queryStringParameters:{minutes}
});

test('60 minutes includes a short final session and only two breaks', async () => {
  const response = await run('60');
  assert.equal(response.statusCode,200);
  assert.deepEqual(JSON.parse(response.body), {minutes:60,sessions:[25,25,10],breakMinutes:10,totalMinutes:70});
});
test('no break after the last block', async () => {
  for (const [minutes,total] of [[1,1],[25,25],[26,31],[50,55],[240,285]]) {
    assert.equal(JSON.parse((await run(String(minutes))).body).totalMinutes,total);
  }
});
test('all supported plans preserve study time', async () => {
  for(let i=1;i<=240;i++) {
    const plan=JSON.parse((await run(String(i))).body);
    assert.equal(plan.sessions.reduce((a,b)=>a+b),i);
    assert.ok(plan.sessions.every(n => n>=1 && n<=25));
    assert.equal(plan.totalMinutes,i+5*(plan.sessions.length-1));
  }
});
test('reject missing, repeated and invalid parameters', async () => {
  for(const value of [undefined,'','0','-1','2.5','25,30','1e2','241','a']) {
    assert.equal((await run(value)).statusCode,400);
  }
});
test('reject other methods', async () => assert.equal((await run('30','POST')).statusCode,405));
