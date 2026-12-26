import { test } from "node:test";
import assert from "node:assert/strict";
import { convert as convertPattern1 } from "../src/cognitive-load/sample1/pattern1.ts";
import { convert as convertPattern2 } from "../src/cognitive-load/sample1/pattern2.ts";

const cases = [
    [1, "Nihon"],
    [2, "Amerika"],
    [3, "Igirisu"],
    [4, "Furansu"],
    [5, "Doitsu"],
    [6, "Itaria"],
    [7, undefined]
];

for (const [rank, expected] of cases) {
    test(`順位 ${rank} の結果が一致する`, () => {
        assert.equal(convertPattern1(rank), expected);
        assert.equal(convertPattern2(rank), expected);
    });
}
