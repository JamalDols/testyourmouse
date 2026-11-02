const HOST = "testyourmouse.com";
const KEY = "7a5357b80c52b33422b44bd6e3c0eca6";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((res) => res.text());
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});

console.log(`IndexNow: ${res.status} ${res.statusText} (${urlList.length} URLs)`);
if (!res.ok) process.exit(1);
