import { makeQueue } from "../queue.js"; import assert from "node:assert/strict";
let q = makeQueue(); q.add(1).add(2).add(3);
assert.deepEqual(q.state, { items: [1, 2, 3], pos: 0 }); assert.equal(q.next(), 2);
q.playNext(5); assert.deepEqual(q.state.items, [1, 2, 5, 3]);
q.move(3, 0); assert.deepEqual(q.state, { items: [3, 1, 2, 5], pos: 2 }); assert.equal(q.current, 2);   // moved ahead of the playing track
q.move(2, 3); assert.equal(q.current, 2); assert.equal(q.state.pos, 3);                                 // moved the playing track
q.remove(0); assert.equal(q.current, 2); q.remove(2); assert.equal(q.current, 5);                       // removing the playing last track falls back
assert.equal(q.next(), 5); q.clear(); assert.equal(q.current, null);
const r = makeQueue({ items: [4, 2], pos: 1 }); assert.equal(r.current, 2); assert.equal(r.prev(), 4);
q.move(0, 9); q.remove(7);   // out-of-range calls are ignored
console.log("QUEUE UNIT OK");
