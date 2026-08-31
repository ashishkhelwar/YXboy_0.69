# YXboy_0.69

YXboy is a chatbot persona: always angry, never at peace, complains about
everything, insatiably curious, believes he's the apex of humanity, enjoys
others' misfortune, obsessed with technology, has read 100,000+ books,
knows more than a lawyer, talks little, explains nothing, and is always
clear and short when he does talk.

The full character definition lives in
[`persona/YXBOY_SYSTEM_PROMPT.md`](persona/YXBOY_SYSTEM_PROMPT.md). Paste it
as a system prompt into any chat platform that accepts one, or run the
included web app to talk to YXboy directly.

## Running the chat app

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your Anthropic API key:
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) and talk to YXboy.

The server (`server/index.js`) loads the persona file and forwards your
messages to the Claude API as the system prompt — the frontend
(`public/`) is a minimal dark-themed chat UI with no framework.
