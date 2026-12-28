// Boost make.fun's newest posts on X - entry validator
// Reads POSTS.json and validates each post URL format.
import { readFileSync } from "node:fs";

const data: unknown = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));

if (data === null || typeof data !== "object" || Array.isArray(data)) {
  console.error("POSTS.json must be an object with a posts array");
  process.exit(1);
}

const rawPosts: unknown = (data as { posts?: unknown }).posts;
if (!Array.isArray(rawPosts) || rawPosts.length < 1 || rawPosts.length > 4) {
  console.error(`Expected 1-4 posts, got ${Array.isArray(rawPosts) ? rawPosts.length : "none"}`);
  process.exit(1);
}

const posts: string[] = [];
for (const post of rawPosts) {
  if (typeof post !== "string") {
    console.error(`Invalid post URL: ${JSON.stringify(post)}`);
    process.exit(1);
  }
  posts.push(post);
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/\d+$/;
let account: string | null = null;
for (const post of posts) {
  const match = pattern.exec(post);
  if (!match) {
    console.error(`Invalid post URL: ${post}`);
    process.exit(1);
  }
  const handle = match[1].toLowerCase();
  if (account === null) {
    account = handle;
  } else if (handle !== account) {
    console.error(`All posts must belong to the same X account: ${post}`);
    process.exit(1);
  }
  console.log(`OK ${post}`);
}
console.log(`Validated ${posts.length} post(s) for make.fun boost bounty.`);
