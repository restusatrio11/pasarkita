export default async function handler(req, res) {
  // URL Google Apps Script kamu
  const apiUrl =
    "https://script.google.com/macros/s/AKfycbxdguolt2CJplXVNqw4uM7hbl6_RZf9jUHMS2MwobOfegVHmbC3BMXTc0p0ursa77Vo/exec";

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.status(200).json(data);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ success: false, message: "Proxy request failed" });
  }
}
