// loc-bench.mjs
import fetch from "node-fetch";

const API_URL = "http://localhost:3000/ai/get-review"; 

function generateCode(lines) {
  return Array.from({ length: lines }, (_, i) => `console.log("Line ${i+1}");`).join("\n");
}

async function testLOC(lines) {
  const body = { code: generateCode(lines) };

  const start = Date.now();
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const end = Date.now();

  const ms = end - start;
  console.log(`LOC=${lines} → ${ms} ms, status=${res.status}`);
}

(async () => {
  for (const lines of [50, 100, 200, 250, 300, 350]) {
    await testLOC(lines);
  }
})();
