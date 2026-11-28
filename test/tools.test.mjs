import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.resolve(__dirname, "../tools_manifest.json");
const tools = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const toolMap = new Map(tools.map(t => [t.name, t]));

test("Manifest Integrity: agent-core declares exactly 10 tools", () => {
  assert.equal(tools.length, 10, "Tool count must match manifest");
});

const EXPECTED_TOOLS = [
  "extract_clean_markdown",
  "validate_sql_query_ast",
  "heal_malformed_json",
  "prune_context_skeleton",
  "estimate_bitcoin_mempool_fees",
  "synthesize_safe_regex",
  "redact_sensitive_pii",
  "verify_agent_command_safety",
  "expand_search_queries",
  "plan_context_token_budget"
];

for (const name of EXPECTED_TOOLS) {
  test(`Audit tool schema & hints: ${name}`, () => {
    const tool = toolMap.get(name);
    assert.ok(tool, `Tool ${name} must exist`);
    assert.equal(typeof tool.name, "string");
    assert.ok(tool.description && tool.description.length > 20);
    assert.equal(typeof tool.inputSchema, "object");
    assert.equal(tool.inputSchema.type, "object");
    assert.ok(tool.annotations);
    assert.equal(typeof tool.annotations.readOnlyHint, "boolean");
    assert.equal(typeof tool.annotations.destructiveHint, "boolean");
    assert.equal(typeof tool.annotations.idempotentHint, "boolean");
    assert.equal(typeof tool.annotations.openWorldHint, "boolean");
  });
}
