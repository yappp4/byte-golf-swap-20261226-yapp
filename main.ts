import fs from "node:fs";
const file = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + file, "utf8");
const done = data.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + file.replace(".in", ".out"), done);
