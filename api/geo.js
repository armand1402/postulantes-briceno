module.exports = function handler(req, res) {
  const d = (h) => { const v = req.headers[h]; try { return v ? decodeURIComponent(v) : "" } catch { return v || "" } };
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ city: d("x-vercel-ip-city"), reg: d("x-vercel-ip-country-region"), pais: d("x-vercel-ip-country") });
}
