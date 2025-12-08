export default async function handler(req, res) {
  const { filename, subfolder, type } = req.query;

  try {
    const params = new URLSearchParams({
        filename: filename,
        subfolder: subfolder || '',
        type: type || 'output'
    });

    // Use port 8188 and /view endpoint as per user instruction
    const response = await fetch(`https://zjnf0txuc6ma2u-8188.proxy.runpod.net/view?${params}`);

    if (!response.ok) {
        throw new Error(`External API responded with ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader('Content-Type', 'image/png');
    res.send(buffer);
  } catch (error) {
    console.error('Proxy image error:', error);
    res.status(500).json({ error: 'Failed to fetch image' });
  }
}

