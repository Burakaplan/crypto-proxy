export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");

  const { type, id } = req.query;

  try {
    if (type === "history") {
      if (!id) { res.status(400).json({ error: "id gerekli" }); return; }
      // Son 7 gün saatlik veri = 168 nokta
      const url = `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7&interval=hourly`;
      const r = await fetch(url, { headers: { Accept: "application/json" } });
      if (!r.ok) { res.status(r.status).json({ error: "upstream " + r.status }); return; }
      const data = await r.json();
      res.setHeader("Cache-Control", "s-maxage=300");
      res.json({ prices: (data.prices || []).map(p => p[1]) });
    } else {
      const IDS = ["bitcoin","ethereum","binancecoin","solana","ripple","cardano","dogecoin","avalanche-2","matic-network","chainlink","polkadot","litecoin","cosmos","uniswap"].join(",");
      const url = `https://api.coingecko.com/api/v3/simple/price?ids=${IDS}&vs_currencies=usd&include_24hr_change=true&include_high_24h=true&include_low_24h=true&precision=full`;
      const r = await fetch(url, { headers: { Accept: "application/json" } });
      if (!r.ok) { res.status(r.status).json({ error: "upstream " + r.status }); return; }
      const data = await r.json();
      res.setHeader("Cache-Control", "s-maxage=10");
      res.json(data);
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
