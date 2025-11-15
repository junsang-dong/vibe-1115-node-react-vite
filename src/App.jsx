import { useState, useEffect } from 'react'

// 명언 데이터 배열
const quotes = [
  { text: "성공은 준비된 자에게 찾아온다.", author: "루이 파스퇴르", tag: "성공" },
  { text: "도전은 성장의 시작이다.", author: "알베르트 아인슈타인", tag: "도전" },
  { text: "휴식은 더 나은 일을 위한 준비다.", author: "레오나르도 다 빈치", tag: "휴식" },
  { text: "성공의 비밀은 시작하는 것이다.", author: "마크 트웨인", tag: "성공" },
  { text: "도전하지 않으면 변화도 없다.", author: "프랭클린 D. 루스벨트", tag: "도전" },
  { text: "쉬는 시간도 일의 일부다.", author: "토마스 에디슨", tag: "휴식" },
  { text: "성공은 실패의 반대편에 있다.", author: "토니 로빈스", tag: "성공" },
  { text: "새로운 도전은 새로운 기회다.", author: "스티브 잡스", tag: "도전" },
  { text: "휴식 없이는 지속할 수 없다.", author: "아리스토텔레스", tag: "휴식" },
  { text: "포기하지 않으면 성공한다.", author: "나폴레온 힐", tag: "성공" },
  { text: "모든 위대한 일은 도전에서 시작된다.", author: "넬슨 만델라", tag: "도전" },
  { text: "휴식은 영혼의 양식이다.", author: "오스카 와일드", tag: "휴식" },
  { text: "꿈을 향해 나아가라.", author: "월트 디즈니", tag: "일반" },
  { text: "오늘 할 수 있는 일을 내일로 미루지 마라.", author: "벤자민 프랭클린", tag: "일반" },
  { text: "자신을 믿어라.", author: "빈스 롬바디", tag: "일반" },
  { text: "행동이 말보다 강하다.", author: "아브라함 링컨", tag: "일반" },
  { text: "변화는 성장의 증거다.", author: "마하트마 간디", tag: "일반" },
  { text: "인내는 쓰지만 그 열매는 달다.", author: "아리스토텔레스", tag: "일반" }
]

const languages = [
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' }
]

function App() {
  const [keyword, setKeyword] = useState('')
  const [currentQuote, setCurrentQuote] = useState(null)
  const [savedQuotes, setSavedQuotes] = useState([])
  const [selectedLanguage, setSelectedLanguage] = useState('ko')
  const [useAI, setUseAI] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // localStorage에서 저장된 명언 불러오기
  useEffect(() => {
    const saved = localStorage.getItem('savedQuotes')
    if (saved) {
      setSavedQuotes(JSON.parse(saved))
    }
  }, [])

  // 저장된 명언이 변경될 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem('savedQuotes', JSON.stringify(savedQuotes))
  }, [savedQuotes])

  // GPT API를 사용한 명언 생성
  const generateQuoteWithAI = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/generate-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          keyword: keyword.trim() || null,
          language: selectedLanguage
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate quote')
      }

      const data = await response.json()
      setCurrentQuote(data)
    } catch (err) {
      setError(err.message)
      console.error('Error generating quote:', err)
    } finally {
      setLoading(false)
    }
  }

  // 하드코딩된 명언 생성 (기존 방식)
  const generateQuoteFromLocal = () => {
    let filteredQuotes = []
    
    if (keyword.trim()) {
      // 키워드와 tag가 부분 일치하는 명언 필터링
      filteredQuotes = quotes.filter(quote => 
        quote.tag.toLowerCase().includes(keyword.toLowerCase()) ||
        keyword.toLowerCase().includes(quote.tag.toLowerCase())
      )
    }
    
    // 일치하는 태그가 없으면 일반 명언 카테고리에서 선택
    if (filteredQuotes.length === 0) {
      filteredQuotes = quotes.filter(quote => quote.tag === "일반")
    }
    
    // 필터링된 명언 중 랜덤 선택
    const randomIndex = Math.floor(Math.random() * filteredQuotes.length)
    setCurrentQuote(filteredQuotes[randomIndex])
  }

  const generateQuote = () => {
    if (useAI) {
      generateQuoteWithAI()
    } else {
      generateQuoteFromLocal()
    }
  }

  // 명언이 이미 저장되어 있는지 확인
  const isQuoteSaved = (quote) => {
    return savedQuotes.some(
      saved => saved.text === quote.text && saved.author === quote.author
    )
  }

  // 명언 저장하기
  const saveQuote = () => {
    if (currentQuote && !isQuoteSaved(currentQuote)) {
      setSavedQuotes([...savedQuotes, currentQuote])
    }
  }

  // 저장된 명언 삭제하기
  const removeSavedQuote = (index) => {
    setSavedQuotes(savedQuotes.filter((_, i) => i !== index))
  }

  return (
    <div className="app">
      <h1 className="title">오늘의 명언 생성기</h1>
      
      <div className="input-section">
        <div className="mode-toggle">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => setUseAI(e.target.checked)}
              className="toggle-checkbox"
            />
            <span className="toggle-text">
              {useAI ? '🤖 AI 생성' : '📚 로컬 명언'}
            </span>
          </label>
        </div>

        {useAI && (
          <div className="language-selector">
            <label className="language-label">언어 선택:</label>
            <div className="language-buttons">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`language-button ${selectedLanguage === lang.code ? 'active' : ''}`}
                  onClick={() => setSelectedLanguage(lang.code)}
                >
                  {lang.flag} {lang.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <input
          type="text"
          className="keyword-input"
          placeholder={useAI 
            ? "주제나 감정 키워드를 입력하세요 (선택사항)" 
            : "주제나 감정 키워드를 입력하세요 (예: 성공, 도전, 휴식)"}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !loading && generateQuote()}
          disabled={loading}
        />
        <button 
          className="generate-button" 
          onClick={generateQuote}
          disabled={loading}
        >
          {loading ? '⏳ 생성 중...' : '명언 생성하기'}
        </button>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}
      </div>

      {currentQuote && (
        <div className="quote-card">
          <p className="quote-text">"{currentQuote.text}"</p>
          <p className="quote-author">- {currentQuote.author}</p>
          <div className="quote-meta">
            <span className="quote-tag">{currentQuote.tag}</span>
            {currentQuote.language && (
              <span className="quote-language">
                {languages.find(l => l.code === currentQuote.language)?.flag || ''}
                {languages.find(l => l.code === currentQuote.language)?.name || currentQuote.language}
              </span>
            )}
          </div>
          {!isQuoteSaved(currentQuote) ? (
            <button className="save-button" onClick={saveQuote}>
              💾 저장하기
            </button>
          ) : (
            <button className="saved-button" disabled>
              ✓ 저장됨
            </button>
          )}
        </div>
      )}

      {savedQuotes.length > 0 && (
        <div className="saved-section">
          <h2 className="saved-title">저장된 명언 ({savedQuotes.length})</h2>
          <div className="saved-quotes-list">
            {savedQuotes.map((quote, index) => (
              <div key={index} className="saved-quote-card">
                <p className="saved-quote-text">"{quote.text}"</p>
                <p className="saved-quote-author">- {quote.author}</p>
                <div className="saved-quote-footer">
                  <span className="saved-quote-tag">{quote.tag}</span>
                  <button 
                    className="delete-button"
                    onClick={() => removeSavedQuote(index)}
                    title="삭제"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App

