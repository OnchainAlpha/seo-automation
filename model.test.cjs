const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate("https://trail.example/ | Map | ").count, 1));
test("group repeated titles", () =>
  assert.equal(
    calculate("https://a.example/ | Routes | A\nhttps://a.example/b|routes|B").count,
    2,
  ));
test("optional grouping", () =>
  assert.equal(
    calculate("https://a.example/ | Map | A\nhttps://a.example/b|Map|B", false).count,
    0,
  ));
test("bad URL", () => assert.match(calculate("x|A|B").text, /invalid URL/));
test("empty batch", () => assert.equal(calculate("  ").text, ""));
