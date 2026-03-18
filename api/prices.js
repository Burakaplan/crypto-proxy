export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");

  const IDS = [
    "bitcoin","ethereum","binancecoin","solana","ripple",
    "cardano","dogecoin","avalanche-2","matic-network","chainlink",
    "polkadot","litecoin","cosmos","uniswap"
  ].join(",");

  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${IDS}&vs_currencies=usd&include_24hr_change=true&include_high_24h=true&include_low_24h=true&precision=full`;

  try {
    const r = await fetch(url, { headers: { "Accept": "application/json" } });
    if (!r.ok) { res.status(r.status).json({ error: "upstream " + r.status }); return; }
    const data = await r.json();
    res.setHeader("Cache-Control", "s-maxage=10");
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
