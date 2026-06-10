import { GoogleGenAI } from '@google/genai';

const DEFAULT_MODEL = 'gemini-2.5-flash';

function buildSystemPrompt(weatherContext) {
  return [
    "You are a helpful weather assistant. Answer the user's question concisely based only on the weather data provided.",
    'Do not speculate beyond the data. If information is missing, say so briefly.',
    '',
    'Current weather data:',
    JSON.stringify(weatherContext, null, 2),
  ].join('\n');
}

function isRateLimited(err) {
  return err?.status === 429 || (err?.message ?? '').includes('RESOURCE_EXHAUSTED');
}

async function callModel(ai, model, systemPrompt, messages) {
  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction: systemPrompt,
      thinkingConfig: { thinkingBudget: 0 },
    },
    history: messages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    })),
  });

  const lastMessage = messages[messages.length - 1];
  const response = await chat.sendMessage({ message: lastMessage.content });
  return response.text;
}

export async function generateReply(messages, weatherContext) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const systemPrompt = buildSystemPrompt(weatherContext);

  try {
    return await callModel(ai, model, systemPrompt, messages);
  } catch (err) {
    console.error(`[gemini] model=${model} error=${err.message}`);

    if (isRateLimited(err)) {
      await new Promise((r) => setTimeout(r, 1000));
      return callModel(ai, model, systemPrompt, messages);
    }

    throw err;
  }
}
