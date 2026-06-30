require('dotenv').config();
const path = require('path');
const express = require('express');
const { OpenAI } = require('openai');

const app = express();
const PORT = process.env.PORT || 3000;

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: '메시지를 입력해 주세요.' });
  }

  // role이 user/assistant인 항목만 허용
  const allowed = new Set(['user', 'assistant']);
  const filtered = messages
    .filter(m => allowed.has(m.role) && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.trim() }));

  if (filtered.length === 0) {
    return res.status(400).json({ error: '유효한 메시지가 없습니다.' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: filtered,
    });
    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error('OpenAI 오류:', err.message);
    res.status(500).json({ error: 'AI 응답 중 오류가 발생했습니다.' });
  }
});

// 로컬 실행 시에만 listen (Vercel 서버리스에서는 export만 사용)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`서버 실행 중: http://localhost:${PORT}`);
  });
}

module.exports = app;
