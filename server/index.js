import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { generateReply } from './geminiService.js';

if (!process.env.GEMINI_API_KEY) {
  console.error('[server] GEMINI_API_KEY is missing — set it in server/.env');
  process.exit(1);
}

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/ai-forecaster/chat', async (req, res) => {
  const { messages, weatherContext } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages must be a non-empty array' });
  }
  if (!weatherContext || typeof weatherContext !== 'object') {
    return res.status(400).json({ error: 'weatherContext is required' });
  }

  try {
    const reply = await generateReply(messages, weatherContext);
    res.json({ reply });
  } catch (err) {
    console.error('[server] chat error:', err.message);
    res.status(500).json({ error: 'Failed to get a response from the AI. Please try again.' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`);
});
