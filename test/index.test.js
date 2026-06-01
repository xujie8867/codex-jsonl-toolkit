const assert = require("assert");
const { parseJsonl, countBy } = require("../src/index");

const rows = parseJsonl('{"t":"a"}\n{"t":"b"}\n{"t":"a"}\n');
assert.strictEqual(rows.length, 3);
assert.deepStrictEqual(countBy(rows, "t"), { a: 2, b: 1 });
console.log("ok");
