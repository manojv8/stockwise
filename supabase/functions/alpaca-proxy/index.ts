const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const u = new URL(req.url);
  const path = u.searchParams.get("path") || "";
  if (!/^(stocks\/snapshots|v1beta1\/corporate-actions)/.test(path))
    return new Response(JSON.stringify({ error: "bad path" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
  const qs = u.searchParams.get("qs") || "";
  const base = path.startsWith("v1beta1") ? "https://data.alpaca.markets/" : "https://data.alpaca.markets/v2/";
  const r = await fetch(base + path + (qs ? "?" + qs : ""), {
    headers: { "APCA-API-KEY-ID": Deno.env.get("ALPACA_KEY") || "", "APCA-API-SECRET-KEY": Deno.env.get("ALPACA_SECRET") || "" },
  });
  return new Response(await r.text(), { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
});
