const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const skillNames = [
  "adapting-knowledge-os-dashboard",
  "ai-solution-decision-kernel-validation",
  "designing-forest-coral-ui",
];
const forbidden = [
  /Youdao-Pilot/i,
  /Harper/i,
  /\/Users\//,
  /codex.*executable/i,
  /api[_ -]?key/i,
];

function readSkill(name) {
  return fs.readFileSync(path.join(root, "skills", name, "SKILL.md"), "utf8");
}

test("public Skill packages exist with minimal Agent Skills frontmatter", () => {
  for (const name of skillNames) {
    const text = readSkill(name);
    assert.match(text, new RegExp(`^---\\nname: ${name}\\ndescription: Use when .+\\n---`, "s"));
    const frontmatter = text.slice(4, text.indexOf("\n---", 4));
    assert.equal(frontmatter.split("\n").length, 2);
  }
});

test("public Skill text contains no private Vault marker", () => {
  for (const name of skillNames) {
    const text = readSkill(name);
    for (const marker of forbidden) assert.doesNotMatch(text, marker, `${name} contains ${marker}`);
  }
});

test("dashboard Skill supports configurable mappings instead of fixed personal paths", () => {
  const text = readSkill("adapting-knowledge-os-dashboard");
  assert.match(text, /Inbox/);
  assert.match(text, /Projects/);
  assert.match(text, /Notes/);
  assert.match(text, /可配置|configurable/i);
  assert.match(text, /单文件|single-file/i);
  assert.match(text, /不.*网络|network.*not|local-first/i);
});

test("visual Skill preserves the forest-coral roles in expanded content", () => {
  const text = readSkill("designing-forest-coral-ui");
  for (const term of ["ink", "paper", "green", "red", "gradient"]) assert.match(text.toLowerCase(), new RegExp(term));
  assert.match(text, /展开|expanded/i);
  assert.match(text, /字体|typography/i);
  assert.match(text, /对比度|contrast/i);
});

test("AI solution validation Skill preserves product-value and staged-evaluation gates", () => {
  const text = readSkill("ai-solution-decision-kernel-validation");
  for (const term of ["baseline", "Smoke", "Development", "Holdout", "business contract", "final content"]) {
    assert.match(text, new RegExp(term, "i"));
  }
  assert.match(text, /Stop if the next call cannot change a product decision/i);
  assert.match(text, /Schema echo/i);
  assert.match(text, /publishing the change remains an explicit release decision/i);
});
