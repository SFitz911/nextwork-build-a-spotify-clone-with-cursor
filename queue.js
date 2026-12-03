// Play-queue logic, kept free of the DOM so it can be tested on its own.
export function makeQueue(saved) {
  const q = { items: saved?.items ?? [], pos: saved?.pos ?? -1 };
  const api = {
    get state() { return { items: [...q.items], pos: q.pos }; },
    get current() { return q.items[q.pos] ?? null; },
    add(id) { q.items.push(id); if (q.pos < 0) q.pos = 0; return api; },
    playNext(id) { q.items.splice(q.pos + 1, 0, id); if (q.pos < 0) q.pos = 0; return api; },
    remove(i) {
      if (i < 0 || i >= q.items.length) return api;
      q.items.splice(i, 1);
      if (i < q.pos) q.pos--; else if (i === q.pos && q.pos >= q.items.length) q.pos = q.items.length - 1;
      return api;
    },
    move(from, to) {
      if (from === to || from < 0 || to < 0 || from >= q.items.length || to >= q.items.length) return api;
      const [x] = q.items.splice(from, 1); q.items.splice(to, 0, x);
      if (from === q.pos) q.pos = to;                          // the playing track moved
      else if (from < q.pos && to >= q.pos) q.pos--;            // something jumped from before it to after it
      else if (from > q.pos && to <= q.pos) q.pos++;            // something jumped from after it to before it
      return api;
    },
    next() { if (q.pos < q.items.length - 1) q.pos++; return api.current; },
    prev() { if (q.pos > 0) q.pos--; return api.current; },
    clear() { q.items = []; q.pos = -1; return api; },
  };
  return api;
}
