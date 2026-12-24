import assert from "node:assert/strict";
import test from "node:test";
import { getBlogPostWithSeoFallback, getSeoPost } from "../dist/index.js";

const CHINESE = "ai-寫作草稿語氣不一致排查";

/** The slug the API reads from the request, and how many requests were made. */
async function slugsAsked(call) {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.NOTFAIR_SEO_API_KEY;
  process.env.NOTFAIR_SEO_API_KEY = "nfbl_test";
  const asked = [];
  globalThis.fetch = async (url) => {
    asked.push(new URL(url).searchParams.get("slug"));
    return new Response("{}", { status: 404 });
  };
  try {
    await call();
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.NOTFAIR_SEO_API_KEY;
    else process.env.NOTFAIR_SEO_API_KEY = originalKey;
  }
  return asked;
}

for (const [name, given, expected] of [
  ["plain", "plain-address", "plain-address"],
  ["non-English, as the list returns it", CHINESE, CHINESE],
  ["non-English, as Next.js passes it", encodeURIComponent(CHINESE), CHINESE],
  ["literal percent sign", "save-50%-today", "save-50%-today"],
  ["literal percent sign, as Next.js passes it", encodeURIComponent("save-50%-today"), "save-50%-today"],
]) {
  test(`asks the API for the readable slug: ${name}`, async () => {
    assert.deepEqual(await slugsAsked(() => getSeoPost(given)), [expected]);
    assert.deepEqual(await slugsAsked(() => getBlogPostWithSeoFallback(given, () => null)), [expected]);
  });
}

test("the site's own lookup still receives the slug unchanged", async () => {
  const encoded = encodeURIComponent(CHINESE);
  let received;
  await slugsAsked(() => getBlogPostWithSeoFallback(encoded, (slug) => { received = slug; return null; }));
  assert.equal(received, encoded);
});
