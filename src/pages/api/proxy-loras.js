export default async function handler(req, res) {
  try {
    const response = await fetch('https://zjnf0txuc6ma2u-9000.proxy.runpod.net/loras');
    
    if (!response.ok) {
        throw new Error(`External API responded with ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ items: [], error: 'Failed to fetch LoRAs' });
  }
}

