export default async function handler(req, res) {
  const { prompt_id } = req.query;
  
  if (!prompt_id) {
      return res.status(400).json({ error: 'Missing prompt_id' });
  }

  try {
    const response = await fetch(`https://zjnf0txuc6ma2u-9000.proxy.runpod.net/wait/${prompt_id}`);

    if (!response.ok) {
        throw new Error(`External API responded with ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Proxy wait error:', error);
    res.status(500).json({ error: 'Failed to check generation status' });
  }
}

