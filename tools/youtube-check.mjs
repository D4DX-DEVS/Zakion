// Self-check for the YouTube link helper: node tools/youtube-check.mjs
import assert from "node:assert/strict";
import { ytId, ytEmbed, ytShort } from "../src/lib/youtube.ts";

const ID = "dQw4w9WgXcQ";
for (const u of [`https://www.youtube.com/watch?v=${ID}`, `https://youtube.com/watch?feature=share&v=${ID}`, `https://youtu.be/${ID}?si=abc`, `https://www.youtube.com/embed/${ID}`, `https://www.youtube.com/shorts/${ID}`, `https://m.youtube.com/watch?v=${ID}&t=5s`]) assert.equal(ytId(u), ID, u);
for (const u of ["", "/media/2024/clip.mp4", "https://example.com/watch?v=" + ID, "https://www.youtube.com/watch?v=short", "javascript:alert(1)", undefined, null]) assert.equal(ytId(u), "", String(u));
// the player address comes from the id only, so nothing pasted after the id can reach it
assert.equal(ytId(`https://youtu.be/${ID}"><script>alert(1)</script>`), ID);
assert.ok(!ytEmbed(ID).includes("<"));
assert.ok(ytEmbed(ID).startsWith("https://www.youtube-nocookie.com/embed/" + ID));
assert.ok(ytShort(`https://www.youtube.com/shorts/${ID}`));
assert.ok(!ytShort(`https://www.youtube.com/watch?v=${ID}`) && !ytShort(`https://youtu.be/${ID}`));
console.log("youtube helper: all checks passed");
