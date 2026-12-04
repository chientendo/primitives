import { Plugin } from "@opencode/plugin";
import { readFileSync } from "node:fs";

// Same file the ponytail skill loads, so the always-on rules cannot drift.
const rules = readFileSync(
  new URL("../../skills/ponytail/SKILL.md", import.meta.url),
  "utf8",
).replace(/^---\n[\s\S]*?\n---\n/, "");

export default Plugin.define({
  id: "ponytail",
  async setup(ctx) {
    await ctx.session.hook("context", (event) => {
      event.system.push({ type: "text", text: rules });
    });
  },
});
