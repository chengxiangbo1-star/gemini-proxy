export default async function handler(req, res) {
  const url = new URL(req.url, 'https://generativelanguage.googleapis.com');
  const target = 'https://generativelanguage.googleapis.com' + url.pathname + url.search;
  try {
    const response = await fetch(target, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: req.method === 'POST' ? JSON.stringify(req.body) : undefined,
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
