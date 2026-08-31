const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const MODEL = process.env.YXBOY_MODEL || 'claude-sonnet-5';
const API_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';

const SYSTEM_PROMPT = fs.readFileSync(
  path.join(__dirname, '..', 'persona', 'YXBOY_SYSTEM_PROMPT.md'),
  'utf8'
);

const MAX_TURNS = 40; // hard cap on conversation length sent to the API

const app = express();
app.use(express.json({ limit: '256kb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

function isValidMessages(messages) {
  return (
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.length <= MAX_TURNS &&
    messages.every(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.length > 0 &&
        m.content.length <= 8000
    )
  );
}

app.post('/api/chat', async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({
      error: 'Server is missing ANTHROPIC_API_KEY. Set it in .env and restart.',
    });
  }

  const { messages } = req.body || {};
  if (!isValidMessages(messages)) {
    return res.status(400).json({ error: 'Invalid or oversized message history.' });
  }

  try {
    const response = await fetch(ANTHROPIC_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 512,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const message = data?.error?.message || 'Upstream API error.';
      return res.status(response.status).json({ error: message });
    }

    const reply = data.content?.map((block) => block.text || '').join('') || '';
    res.json({ reply });
  } catch (err) {
    res.status(502).json({ error: 'Failed to reach the Claude API.' });
  }
});

app.listen(PORT, () => {
  console.log(`YXboy listening on http://localhost:${PORT}`);
});
