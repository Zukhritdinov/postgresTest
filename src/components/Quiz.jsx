import React, { useState, useEffect } from 'react';

export default function Quiz({ quiz, openQuiz, onCompleted }) {
  // Multiple Choice state
  const [selectedOption, setSelectedOption] = useState(null);
  const [mcSubmitted, setMcSubmitted] = useState(false);
  const [mcCorrect, setMcCorrect] = useState(false);

  // Open-ended state
  const [openAnswer, setOpenAnswer] = useState('');
  const [openSubmitted, setOpenSubmitted] = useState(false);
  const [openCorrect, setOpenCorrect] = useState(false);

  // Reset state when quiz data changes
  useEffect(() => {
    setSelectedOption(null);
    setMcSubmitted(false);
    setMcCorrect(false);
    setOpenAnswer('');
    setOpenSubmitted(false);
    setOpenCorrect(false);
  }, [quiz, openQuiz]);

  // Handle Multiple Choice click
  const handleOptionClick = (idx) => {
    if (mcSubmitted) return; // Prevent clicking again

    setSelectedOption(idx);
    setMcSubmitted(true);
    
    const isCorrect = idx === quiz.correctAnswer;
    setMcCorrect(isCorrect);
    
    onCompleted('mc', isCorrect);
  };

  // Handle Open-ended submit
  const handleOpenSubmit = (e) => {
    e.preventDefault();
    if (!openAnswer.trim()) return;

    setOpenSubmitted(true);
    
    // Normalize user answer and correct answer:
    // convert to lowercase, trim spaces, handle special characters (e.g. quote variations)
    const userVal = openAnswer.trim().toLowerCase().replace(/['`’‘“"”]/g, "'");
    const correctVal = openQuiz.correctAnswer.trim().toLowerCase().replace(/['`’‘“"”]/g, "'");

    const isCorrect = userVal === correctVal;
    setOpenCorrect(isCorrect);

    onCompleted('open', isCorrect);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* 1. Multiple Choice Quiz */}
      <div className="quiz-container glass-panel animate-slide-in">
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="badge badge-blue" style={{ borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0' }}>1</span>
          Yopiq Test (Variantlar)
        </h3>
        
        <p className="quiz-question">{quiz.question}</p>
        
        <div className="options-list">
          {quiz.options.map((opt, idx) => {
            let btnClass = "option-btn";
            if (mcSubmitted) {
              if (idx === quiz.correctAnswer) {
                btnClass += " correct";
              } else if (idx === selectedOption) {
                btnClass += " incorrect";
              }
            }

            return (
              <button
                key={idx}
                className={btnClass}
                onClick={() => handleOptionClick(idx)}
                disabled={mcSubmitted}
              >
                <span style={{ fontWeight: '700', marginRight: '8px' }}>
                  {String.fromCharCode(65 + idx)})
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {mcSubmitted && (
          <div className={`feedback-msg ${mcCorrect ? 'success' : 'error'} animate-fade-in`} style={{ marginTop: '12px' }}>
            {mcCorrect ? (
              <>
                <span>✅</span>
                <div><strong>To'g'ri!</strong> Barakalla, keyingi savolga o'tsangiz bo'ladi.</div>
              </>
            ) : (
              <>
                <span>❌</span>
                <div>
                  <strong>Noto'g'ri!</strong> To'g'ri javob: <strong>{quiz.options[quiz.correctAnswer]}</strong>. 
                  Nazariyani qayta o'qib ko'rishni tavsiya qilamiz.
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* 2. Open-ended Quiz */}
      <div className="quiz-container glass-panel animate-slide-in">
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="badge badge-blue" style={{ borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0' }}>2</span>
          Ochiq Savol
        </h3>

        <p className="quiz-question">{openQuiz.question}</p>

        <form onSubmit={handleOpenSubmit} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            className="text-input-field"
            value={openAnswer}
            onChange={(e) => setOpenAnswer(e.target.value)}
            disabled={openSubmitted && openCorrect}
            placeholder="Javobingizni bu yerga yozing..."
            autoComplete="off"
            spellCheck="false"
          />
          <button 
            type="submit" 
            className="glowing-btn" 
            disabled={(openSubmitted && openCorrect) || !openAnswer.trim()}
            style={{ whiteSpace: 'nowrap' }}
          >
            Tekshirish
          </button>
        </form>

        {openSubmitted && (
          <div className={`feedback-msg ${openCorrect ? 'success' : 'error'} animate-fade-in`} style={{ marginTop: '12px' }}>
            {openCorrect ? (
              <>
                <span>✅</span>
                <div><strong>To'g'ri!</strong> Javobingiz qabul qilindi.</div>
              </>
            ) : (
              <>
                <span>❌</span>
                <div>
                  <strong>Noto'g'ri javob!</strong> Iltimos, qaytadan urinib ko'ring yoki nazariyadagi atamalarga e'tibor bering.
                  {/* Provide a helper hint if they are stuck */}
                  <span style={{ display: 'block', fontSize: '0.8rem', marginTop: '4px', opacity: 0.8 }}>
                    Yordam: To'g'ri javob <code>{openQuiz.correctAnswer}</code> shaklida yozilishi kerak.
                  </span>
                </div>
              </>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
