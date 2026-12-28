// Boost make.fun's newest posts on X - entry validator
// Reads POSTS.json and validates each post URL format.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: string[] = data.posts ?? [];

if (posts.length < 1 || posts.length > 4) {
  console.error(`Expected 1-4 posts, got ${posts.length}`);
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (!pattern.test(post)) {
    console.error(`Invalid post URL: ${post}`);
    process.exit(1);
  }
  console.log(`OK ${post}`);
}
console.log(`Validated ${posts.length} post(s) for make.fun boost bounty.`);
