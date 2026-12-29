const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const url = new URL(req.url).searchParams.get("url");
  if (!url || !/^https:\/\/(query[12]\.finance\.yahoo\.com|stooq\.com)\//.test(url))
    return new Response(JSON.stringify({ error: "bad url" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  return new Response(await r.text(), { status: r.status, headers: { ...cors, "Content-Type": r.headers.get("content-type") || "application/json" } });
});
