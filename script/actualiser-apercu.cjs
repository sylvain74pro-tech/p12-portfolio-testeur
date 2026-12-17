const fs = require("node:fs");
const path = require("node:path");

const cards = {};
for (const section of ["skills", "portfolio"]) {
    const file = path.join(__dirname, "../data", section + ".json");
    cards[section] = JSON.parse(fs.readFileSync(file, "utf8"));
}
const file = path.join(__dirname, "script.js");
const source = fs.readFileSync(file, "utf8");
const block = /^const localCards = \{[\s\S]*?\};/m;
if (!block.test(source)) throw new Error("Bloc localCards introuvable");
const data = JSON.stringify(cards, null, 4);
fs.writeFileSync(file, source.replace(block, () => "const localCards = " + data + ";"));
