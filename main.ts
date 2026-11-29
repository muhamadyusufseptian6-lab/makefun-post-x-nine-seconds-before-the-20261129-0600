// main.ts — entry program for the make.fun bounty
// "Nine seconds before the deadline" (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry is a single post on X: a 9-second vertical video about the last
// seconds before a contest closes, posted natively from the public account
// @budipetirr with make.fun / @makefunai and the play code in its text.
// This program does the one job the bounty gives it: it hands the house the
// post's address by copying POST.json from the repository root into the
// output directory. The house reads the post itself from X; nothing this
// program writes about the post is scored.
//
// Node 22, standard library only. No network, no clock, no files outside
// this repository, so two runs write the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root is the directory this file lives in.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader mounts the repository at /bot and collects output at /output;
// local runs override both with environment variables.
const botDir = process.env.MAKEFUN_BOT_DIR ?? repoRoot;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");

let post;
try {
  post = JSON.parse(readFileSync(sourcePath, "utf8"));
} catch (error) {
  console.error(`could not read POST.json at ${sourcePath}: ${(error as Error).message}`);
  process.exit(1);
}

if (typeof post !== "object" || post === null || Array.isArray(post)) {
  console.error("POST.json must hold a JSON object with a url field");
  process.exit(1);
}
if (typeof post.url !== "string" || post.url.length === 0) {
  console.error("POST.json must hold a url string");
  process.exit(1);
}

// The gate only accepts an X post address: x.com or twitter.com, a handle,
// /status/, and digits only for the id.
const postAddress = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (!postAddress.test(post.url)) {
  console.error(
    "POST.json url must be an X post address like https://x.com/<handle>/status/<id>",
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POST.json"));
console.log(`POST.json copied to ${join(outputDir, "POST.json")}`);
