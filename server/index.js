import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어
app.use(cors());
app.use(express.json());

// OpenAI 클라이언트 초기화
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 언어별 프롬프트 매핑
const languagePrompts = {
  ko: '한국어로',
  en: 'in English',
  ja: '日本語で',
  zh: '用中文',
  es: 'en español'
};

// 언어별 시스템 메시지
const getSystemMessage = (language) => {
  const messages = {
    ko: '당신은 영감을 주는 명언을 생성하는 전문가입니다. 사용자가 제공한 주제나 키워드에 맞는 깊이 있고 의미 있는 명언을 생성하세요. 명언은 짧고 강렬하며, 저자 이름도 함께 제공하세요.',
    en: 'You are an expert at generating inspiring quotes. Create deep and meaningful quotes that match the topic or keyword provided by the user. Quotes should be short and powerful, and include an author name.',
    ja: 'あなたはインスピレーションを与える名言を生成する専門家です。ユーザーが提供したトピックやキーワードに合った深く意味のある名言を生成してください。名言は短く力強く、著者名も含めてください。',
    zh: '你是一位生成鼓舞人心的名言的专家。根据用户提供的主题或关键词创建深刻而有意义的名言。名言应该简短有力，并包括作者姓名。',
    es: 'Eres un experto en generar citas inspiradoras. Crea citas profundas y significativas que coincidan con el tema o palabra clave proporcionada por el usuario. Las citas deben ser cortas y poderosas, e incluir un nombre de autor.'
  };
  return messages[language] || messages.en;
};

// GPT API를 사용한 명언 생성 엔드포인트
app.post('/api/generate-quote', async (req, res) => {
  try {
    const { keyword, language = 'ko' } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ 
        error: 'OpenAI API key is not configured. Please set OPENAI_API_KEY in .env file.' 
      });
    }

    // 사용자 메시지 구성
    const userMessage = keyword 
      ? `${languagePrompts[language]} "${keyword}" 주제에 대한 명언을 생성해주세요. 형식: "명언 텍스트" - 저자명`
      : `${languagePrompts[language]} 랜덤한 명언을 생성해주세요. 형식: "명언 텍스트" - 저자명`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: getSystemMessage(language)
        },
        {
          role: 'user',
          content: userMessage
        }
      ],
      temperature: 0.8,
      max_tokens: 150
    });

    const generatedText = completion.choices[0].message.content.trim();
    
    // 명언과 저자 분리
    const quoteMatch = generatedText.match(/["'](.+?)["']\s*[-–—]\s*(.+)/);
    
    let quoteText, author;
    if (quoteMatch) {
      quoteText = quoteMatch[1];
      author = quoteMatch[2].trim();
    } else {
      // 형식이 맞지 않으면 전체 텍스트를 명언으로 사용
      const parts = generatedText.split(/[-–—]/);
      quoteText = parts[0].replace(/["']/g, '').trim();
      author = parts[1] ? parts[1].trim() : 'Unknown';
    }

    res.json({
      text: quoteText,
      author: author,
      tag: keyword || 'AI Generated',
      language: language
    });

  } catch (error) {
    console.error('Error generating quote:', error);
    res.status(500).json({ 
      error: 'Failed to generate quote',
      message: error.message 
    });
  }
});

// 헬스 체크 엔드포인트
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    hasApiKey: !!process.env.OPENAI_API_KEY 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API endpoint: http://localhost:${PORT}/api/generate-quote`);
  if (!process.env.OPENAI_API_KEY) {
    console.warn('⚠️  WARNING: OPENAI_API_KEY is not set in .env file');
  }
});

