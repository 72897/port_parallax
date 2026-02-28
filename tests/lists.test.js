const test = require("node:test");
const assert = require("node:assert/strict");
const lists = require("../lists");

test("reads lists saved by the first version", () => {
  assert.deepEqual(lists.readList(["Helmet", "Helmet", 5]), { packed: ["Helmet"], own: [], date: "" });
});

test("damaged data gives an empty list", () => {
  const empty = { packed: [], own: [], date: "" };
  for (const saved of [null, undefined, "text", 7, { packed: "x", own: 3, date: "soon" }]) assert.deepEqual(lists.readList(saved), empty);
});

test("only items that are still on the list are counted", () => {
  assert.equal(lists.progress(["A", "B"], ["A", "Old"]), "1 of 2 packed");
  assert.equal(lists.progress(["A", "B"], ["B", "A"]), "All packed. Have a good trip!");
});

test("own items are cleaned and never doubled", () => {
  const state = lists.readList(null);
  assert.equal(lists.addOwn(state, "  First   aid kit ", ["Helmet"]), "");
  assert.deepEqual(state.own, ["First aid kit"]);
  assert.match(lists.addOwn(state, "helmet", ["Helmet"]), /already/);
  assert.match(lists.addOwn(state, "  ", []), /Type a name/);
});

test("the number of own items is limited", () => {
  const state = lists.readList(null);
  for (let i = 0; i < lists.MAX_OWN; i++) assert.equal(lists.addOwn(state, `Item ${i}`, []), "");
  assert.match(lists.addOwn(state, "One more", []), /up to 20/);
});
