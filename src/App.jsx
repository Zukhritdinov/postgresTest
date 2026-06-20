import React, { useState, useEffect } from 'react';
import { topicsData } from './data/topicsData';
import { executeSql } from './utils/sqlSimulator';
import MarkdownRenderer from './components/MarkdownRenderer';
import Quiz from './components/Quiz';
import SQLPractice from './components/SQLPractice';
import LiveDatabase from './components/LiveDatabase';

// Curated questions for the Final Exam
const finalExamQuestions = [
  {
    question: "PostgreSQL qanday turdagi ma'lumotlar bazasini boshqarish tizimi?",
    options: [
      "Faqat no-SQL MBBT",
      "Ob'ekt-relyatsion (ORDBMS)",
      "Tarmoqli MBBT",
      "Faqat fayllar bilan ishlovchi tizim"
    ],
    correctAnswer: 1,
    topic: "Intro"
  },
  {
    question: "PostgreSQL super-foydalanuvchisining standart nomi nima?",
    options: [
      "admin",
      "root",
      "postgres",
      "system"
    ],
    correctAnswer: 2,
    topic: "Install"
  },
  {
    question: "psql konsolida barcha bazalar ro'yxatini ko'rish komandasi qaysi?",
    options: [
      "\\dt",
      "\\d",
      "\\l",
      "\\q"
    ],
    correctAnswer: 2,
    topic: "Get Started"
  },
  {
    question: "Jadval yaratishda foydalaniladigan SQL operatori qaysi?",
    options: [
      "NEW TABLE",
      "CREATE TABLE",
      "ALTER TABLE",
      "ADD TABLE"
    ],
    correctAnswer: 1,
    topic: "CREATE TABLE"
  },
  {
    question: "Jadvalga yangi ustun qo'shish buyrug'i qanday yoziladi?",
    options: [
      "ALTER TABLE jadval ADD COLUMN ustun_nomi TURI;",
      "ALTER TABLE jadval INSERT COLUMN ustun_nomi TURI;",
      "UPDATE TABLE jadval ADD ustun_nomi TURI;",
      "ALTER TABLE jadval MODIFY COLUMN ustun_nomi TURI;"
    ],
    correctAnswer: 0,
    topic: "ADD COLUMN"
  },
  {
    question: "UPDATE operatorida WHERE sharti yozilmasa nima bo'ladi?",
    options: [
      "Faqat birinchi qator yangilanadi",
      "So'rov xatolik berib to'xtaydi",
      "Jadvaldagi barcha qatorlar o'zgarib ketadi",
      "Hech qaysi qator yangilanmaydi"
    ],
    correctAnswer: 2,
    topic: "UPDATE"
  },
  {
    question: "Ustun ma'lumot turini o'zgartirish uchun ALTER TABLE bilan qaysi kalit so'z ishlatiladi?",
    options: [
      "CHANGE",
      "MODIFY",
      "SET",
      "TYPE"
    ],
    correctAnswer: 3,
    topic: "ALTER COLUMN"
  },
  {
    question: "Jadvalni bazadan butunlay o'chirib tashlash qaysi buyruq orqali bajariladi?",
    options: [
      "DELETE TABLE jadval;",
      "REMOVE TABLE jadval;",
      "DROP TABLE jadval;",
      "TRUNCATE TABLE jadval;"
    ],
    correctAnswer: 2,
    topic: "DROP TABLE"
  },
  {
    question: "Quyidagilardan qaysi biri relyatsion ma'lumotlarda 'teng emas' operatori hisoblanadi (standart SQLda)?",
    options: [
      "==",
      "<>",
      "||",
      "&&"
    ],
    correctAnswer: 1,
    topic: "Operators"
  },
  {
    question: "SELECT DISTINCT buyrug'ining asosiy vazifasi nima?",
    options: [
      "Faqat unikal (takrorlanmaydigan) qatorlarni yuklash",
      "Ma'lumotlarni tartiblash",
      "Barcha ustunlarni yashirish",
      "Bo'sh qiymatlarni o'chirib yuborish"
    ],
    correctAnswer: 0,
    topic: "SELECT DISTINCT"
  },
  {
    question: "LIMIT 5 so'rovi nima qiladi?",
    options: [
      "Faqat 5-ustundagi ma'lumotlarni oladi",
      "Natijalar sonini dastlabki 5 ta qator bilan cheklaydi",
      "5 soniyadan keyin so'rovni tugatadi",
      "Faqat yoshi 5 ga teng bo'lganlarni saralaydi"
    ],
    correctAnswer: 1,
    topic: "LIMIT"
  },
  {
    question: "Ustundagi o'rtacha arifmetik qiymatni hisoblaydigan SQL funksiyasi qaysi?",
    options: [
      "SUM()",
      "AVG()",
      "COUNT()",
      "MEDIAN()"
    ],
    correctAnswer: 1,
    topic: "AVG"
  },
  {
    question: "Ismi 'A' harfi bilan boshlanadigan mijozlarni topish uchun LIKE operatorida shablon qanday yoziladi?",
    options: [
      "LIKE '%A'",
      "LIKE 'A_'",
      "LIKE 'A%'",
      "LIKE '_A%'"
    ],
    correctAnswer: 2,
    topic: "LIKE"
  },
  {
    question: "Qiymat ma'lum bir oraliqda yotishini tekshirish uchun qaysi SQL operatori eng qulay?",
    options: [
      "IN",
      "LIKE",
      "BETWEEN",
      "UNDER"
    ],
    correctAnswer: 2,
    topic: "BETWEEN"
  },
  {
    question: "SQL so'rovida ustunlarga vaqtinchalik oson nom (taxallus) beruvchi kalit so'z qaysi?",
    options: [
      "LIKE",
      "AS",
      "IN",
      "IS"
    ],
    correctAnswer: 1,
    topic: "AS"
  }
];

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [currentTopicId, setCurrentTopicId] = useState(() => localStorage.getItem('currentTopicId') || 'home');
  const [currentTab, setCurrentTab] = useState('theory'); // 'theory', 'quiz', 'practice'
  
  // Database State
  const [dbState, setDbState] = useState({});

  // User Progress: { [topicId]: { mc: false, open: false, practice: false } }
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('pgProgress');
    return saved ? JSON.parse(saved) : {};
  });

  // Final Exam state
  const [userName, setUserName] = useState('');
  const [examStarted, setExamStarted] = useState(false);
  const [examAnswers, setExamAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examScore, setExamScore] = useState(0);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Save current topic and progress
  useEffect(() => {
    localStorage.setItem('currentTopicId', currentTopicId);
  }, [currentTopicId]);

  useEffect(() => {
    localStorage.setItem('pgProgress', JSON.stringify(progress));
  }, [progress]);

  // Seed default database state
  useEffect(() => {
    const seedQuery = `
      CREATE TABLE customers (
        customer_id INT PRIMARY KEY,
        name VARCHAR(50),
        country VARCHAR(50),
        city VARCHAR(50),
        age INT
      );
      CREATE TABLE orders (
        order_id INT PRIMARY KEY,
        customer_id INT,
        product VARCHAR(50),
        amount DECIMAL,
        order_date DATE
      );
      INSERT INTO customers VALUES 
        (1, 'Alijon', 'O''zbekiston', 'Toshkent', 25),
        (2, 'John', 'USA', 'New York', 32),
        (3, 'Ahmad', 'O''zbekiston', 'Samarqand', 19),
        (4, 'Emma', 'UK', 'London', 28),
        (5, 'Zuhra', 'O''zbekiston', 'Farg''ona', 40);
      INSERT INTO orders VALUES 
        (101, 1, 'Telefon', 800, '2026-05-10'),
        (102, 2, 'Noutbuk', 1200, '2026-05-12'),
        (103, 1, 'Quloqchin', 50, '2026-05-14'),
        (104, 4, 'Telefon', 900, '2026-05-15'),
        (105, 3, 'Klaviatura', 70, '2026-05-16');
    `;
    const res = executeSql({}, seedQuery);
    if (!res.error) {
      setDbState(res.dbState);
    }
  }, []);

  const handleResetDemo = () => {
    const seedQuery = `
      CREATE TABLE customers (
        customer_id INT PRIMARY KEY,
        name VARCHAR(50),
        country VARCHAR(50),
        city VARCHAR(50),
        age INT
      );
      CREATE TABLE orders (
        order_id INT PRIMARY KEY,
        customer_id INT,
        product VARCHAR(50),
        amount DECIMAL,
        order_date DATE
      );
      INSERT INTO customers VALUES 
        (1, 'Alijon', 'O''zbekiston', 'Toshkent', 25),
        (2, 'John', 'USA', 'New York', 32),
        (3, 'Ahmad', 'O''zbekiston', 'Samarqand', 19),
        (4, 'Emma', 'UK', 'London', 28),
        (5, 'Zuhra', 'O''zbekiston', 'Farg''ona', 40);
      INSERT INTO orders VALUES 
        (101, 1, 'Telefon', 800, '2026-05-10'),
        (102, 2, 'Noutbuk', 1200, '2026-05-12'),
        (103, 1, 'Quloqchin', 50, '2026-05-14'),
        (104, 4, 'Telefon', 900, '2026-05-15'),
        (105, 3, 'Klaviatura', 70, '2026-05-16');
    `;
    const res = executeSql({}, seedQuery);
    if (!res.error) {
      setDbState(res.dbState);
      alert("Ma'lumotlar bazasi boshlang'ich holatiga qaytarildi!");
    }
  };

  const currentTopicIndex = topicsData.findIndex(t => t.id === currentTopicId);
  const currentTopic = currentTopicId === 'exam' ? null : topicsData[currentTopicIndex];

  // Helper to mark subtasks completed
  const handleQuizCompleted = (type, isCorrect) => {
    if (!isCorrect) return;
    setProgress(prev => {
      const topicProg = prev[currentTopicId] || { mc: false, open: false, practice: false };
      return {
        ...prev,
        [currentTopicId]: {
          ...topicProg,
          [type === 'mc' ? 'mc' : 'open']: true
        }
      };
    });
  };

  const handlePracticeCompleted = (isCorrect) => {
    if (!isCorrect) return;
    setProgress(prev => {
      const topicProg = prev[currentTopicId] || { mc: false, open: false, practice: false };
      return {
        ...prev,
        [currentTopicId]: {
          ...topicProg,
          practice: true
        }
      };
    });
  };

  // Determine if a topic is fully completed
  const isTopicCompleted = (topicId) => {
    const prog = progress[topicId];
    if (!prog) return false;
    
    // Some intro topics might not have practice, so check if what exists is done
    const topic = topicsData.find(t => t.id === topicId);
    if (!topic) return false;

    const needsMc = !!topic.quiz;
    const needsOpen = !!topic.openQuiz;
    const needsPractice = !!topic.practice;

    const mcDone = needsMc ? prog.mc : true;
    const openDone = needsOpen ? prog.open : true;
    const practiceDone = needsPractice ? prog.practice : true;

    return mcDone && openDone && practiceDone;
  };

  // Calculate overall progress percentage
  const getOverallPercentage = () => {
    if (topicsData.length === 0) return 0;
    const completedCount = topicsData.filter(t => isTopicCompleted(t.id)).length;
    return Math.round((completedCount / topicsData.length) * 100);
  };

  // Final Exam methods
  const handleStartExam = (e) => {
    e.preventDefault();
    if (!userName.trim()) return;
    setExamStarted(true);
    setExamAnswers({});
    setExamSubmitted(false);
  };

  const handleSelectExamAnswer = (questionIdx, optionIdx) => {
    setExamAnswers(prev => ({
      ...prev,
      [questionIdx]: optionIdx
    }));
  };

  const handleSubmitExam = () => {
    let score = 0;
    finalExamQuestions.forEach((q, idx) => {
      if (examAnswers[idx] === q.correctAnswer) {
        score++;
      }
    });
    setExamScore(score);
    setExamSubmitted(true);
  };

  const handleResetExam = () => {
    setExamStarted(false);
    setExamSubmitted(false);
    setExamAnswers({});
  };

  // Group topics by category
  const categories = {};
  topicsData.forEach(t => {
    if (!categories[t.category]) {
      categories[t.category] = [];
    }
    categories[t.category].push(t);
  });

  return (
    <div className="app-container">
      
      {/* 1. SIDEBAR */}
      <nav className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">PostgreSQL Learn</div>
          <button className="theme-toggle-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? (
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5"></circle>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
              </svg>
            ) : (
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Progress indicator */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)' }}>
          <div className="flex-between" style={{ fontSize: '0.85rem', marginBottom: '6px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Kurs Progressi</span>
            <strong style={{ color: 'var(--primary)' }}>{getOverallPercentage()}%</strong>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${getOverallPercentage()}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', transition: 'width 0.4s ease' }}></div>
          </div>
        </div>

        <div className="sidebar-menu">
          {Object.keys(categories).map(catName => (
            <div key={catName} className="menu-section">
              <div className="menu-section-title">{catName}</div>
              <ul className="menu-list">
                {categories[catName].map(topic => {
                  const active = currentTopicId === topic.id;
                  const completed = isTopicCompleted(topic.id);
                  return (
                    <li key={topic.id} className="menu-item">
                      <a 
                        className={`menu-link ${active ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTopicId(topic.id);
                          setCurrentTab('theory');
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span className={`status-badge ${completed ? 'completed' : 'pending'}`}>
                            {completed ? '✓' : '•'}
                          </span>
                          {topic.title}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Special Final Exam navigation link */}
          <div className="menu-section" style={{ marginTop: 'auto', paddingTop: '20px' }}>
            <ul className="menu-list">
              <li className="menu-item">
                <a 
                  className={`menu-link ${currentTopicId === 'exam' ? 'active' : ''}`}
                  onClick={() => setCurrentTopicId('exam')}
                  style={{
                    border: '1px dashed var(--primary-glow)',
                    background: currentTopicId === 'exam' ? 'rgba(0, 240, 255, 0.08)' : 'rgba(0, 240, 255, 0.02)',
                    borderRadius: '10px'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
                    🏆 <strong>Yakuniy Imtihon</strong>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 2. MAIN AREA */}
      <main className="main-content">
        
        {/* WORKSPACE */}
        <div className="workspace-area">
          {currentTopic ? (
            // A. STANDARD TOPIC VIEW
            <div className="animate-slide-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="top-bar">
                <div>
                  <span className="badge badge-blue" style={{ marginBottom: '6px' }}>{currentTopic.category}</span>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>{currentTopic.title}</h2>
                </div>
              </div>

              {/* Phase Tabs */}
              <div className="tabs-container">
                <button 
                  className={`tab-btn ${currentTab === 'theory' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('theory')}
                >
                  Nazariya 📚
                </button>
                <button 
                  className={`tab-btn ${currentTab === 'quiz' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('quiz')}
                >
                  Testlar 📝 {(progress[currentTopic.id]?.mc && progress[currentTopic.id]?.open) ? '✅' : ''}
                </button>
                {currentTopic.practice && (
                  <button 
                    className={`tab-btn ${currentTab === 'practice' ? 'active' : ''}`}
                    onClick={() => setCurrentTab('practice')}
                  >
                    Amaliyot 💻 {progress[currentTopic.id]?.practice ? '✅' : ''}
                  </button>
                )}
              </div>

              {/* Tab Content Panels */}
              <div className="tab-panels">
                {currentTab === 'theory' && (
                  <div className="theory-card glass-panel animate-fade-in">
                    <MarkdownRenderer text={currentTopic.explanation} />
                    
                    <button 
                      className="glowing-btn" 
                      onClick={() => setCurrentTab('quiz')}
                      style={{ marginTop: '20px' }}
                    >
                      Bilimni tekshirish (Test)
                      <span>→</span>
                    </button>
                  </div>
                )}

                {currentTab === 'quiz' && (
                  <Quiz 
                    quiz={currentTopic.quiz} 
                    openQuiz={currentTopic.openQuiz}
                    onCompleted={handleQuizCompleted}
                  />
                )}

                {currentTab === 'practice' && currentTopic.practice && (
                  <SQLPractice 
                    practice={currentTopic.practice}
                    dbState={dbState}
                    updateDbState={setDbState}
                    onCompleted={handlePracticeCompleted}
                  />
                )}
              </div>

              {/* Next/Prev Navigation controls at bottom */}
              <div className="flex-between" style={{ marginTop: '30px', padding: '16px 0', borderTop: '1px solid var(--border-color)' }}>
                <button 
                  className="btn-secondary" 
                  disabled={currentTopicIndex === 0}
                  onClick={() => {
                    setCurrentTopicId(topicsData[currentTopicIndex - 1].id);
                    setCurrentTab('theory');
                  }}
                >
                  ← Oldingi dars
                </button>
                
                <button 
                  className="glowing-btn"
                  onClick={() => {
                    if (currentTopicIndex < topicsData.length - 1) {
                      setCurrentTopicId(topicsData[currentTopicIndex + 1].id);
                      setCurrentTab('theory');
                    } else {
                      setCurrentTopicId('exam');
                    }
                  }}
                >
                  {currentTopicIndex === topicsData.length - 1 ? "Imtihonga o'tish 🏆" : "Keyingi dars →"}
                </button>
              </div>

            </div>
          ) : (
            // B. FINAL EXAM VIEW
            <div className="final-exam-container animate-slide-in">
              <div className="top-bar">
                <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>🏆 PostgreSQL Yakuniy Imtihoni</h2>
              </div>

              {!examStarted ? (
                // 1. Start Screen
                <div className="exam-card glass-panel animate-fade-in" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <h3>Kursni tamomlash imtihoniga xush kelibsiz!</h3>
                  <p style={{ color: 'var(--text-muted)' }}>
                    Ushbu imtihon 15 ta test savolidan iborat bo'lib, PostgreSQL o'quv dasturidagi barcha mavzularni qamrab oladi.
                    Imtihondan o'tish balli: **70%** (kamida 11 ta to'g'ri javob). Muvaffaqiyatli topshirsangiz, sizga nominal **Sertifikat** taqdim etiladi!
                  </p>
                  
                  <form onSubmit={handleStartExam} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Ism va Familiyangizni kiriting (Sertifikat uchun):</label>
                    <input 
                      type="text" 
                      className="text-input-field" 
                      value={userName} 
                      onChange={(e) => setUserName(e.target.value)} 
                      placeholder="Masalan: Alisher Navoiy"
                      required
                    />
                    <button type="submit" className="glowing-btn" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                      Imtihonni Boshlash 🚀
                    </button>
                  </form>
                </div>
              ) : examSubmitted ? (
                // 3. Results Screen and Certificate
                <div className="exam-card glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '30px' }}>
                  <h3 style={{ textAlign: 'center' }}>Imtihon Yakunlandi!</h3>
                  
                  <div className="exam-result-score">
                    {examScore} / 15
                  </div>
                  
                  <p style={{ textAlign: 'center', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                    To'g'ri javob koeffitsiyenti: <strong>{Math.round((examScore / 15) * 100)}%</strong>
                  </p>

                  {examScore >= 11 ? (
                    // Certificate display
                    <div className="animate-slide-in" style={{ marginTop: '20px' }}>
                      <div className="feedback-msg success" style={{ marginBottom: '20px' }}>
                        🎉 Tabriklaymiz! Siz PostgreSQL bo'yicha yakuniy testdan muvaffaqiyatli o'tdingiz! Sertifikatingiz tayyor.
                      </div>
                      
                      {/* Certificate Graphic Card */}
                      <div style={{
                        background: 'radial-gradient(circle, #1a2238 0%, #0c1020 100%)',
                        border: '8px double #d4af37', // golden border
                        borderRadius: '16px',
                        padding: '40px',
                        textAlign: 'center',
                        position: 'relative',
                        boxShadow: '0 0 35px rgba(212, 175, 55, 0.25)',
                        color: '#f8fafc',
                        fontFamily: 'Georgia, serif'
                      }}>
                        <div style={{ fontSize: '1.2rem', color: '#d4af37', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>
                          Muvaffaqiyat Sertifikati
                        </div>
                        <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontStyle: 'italic', marginBottom: '30px' }}>
                          Ushbu hujjat loyihani tugatganlikni tasdiqlaydi
                        </div>
                        
                        <div style={{ fontSize: '0.95rem', color: '#e2e8f0', marginBottom: '10px' }}>
                          Ushbu sertifikat egasi:
                        </div>
                        <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#ffffff', borderBottom: '2px solid rgba(212, 175, 55, 0.4)', display: 'inline-block', paddingBottom: '8px', marginBottom: '24px', fontFamily: 'var(--font-sans)' }}>
                          {userName}
                        </div>
                        
                        <div style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: '1.6', maxWidth: '600px', margin: '0 auto 40px auto' }}>
                          PostgreSQL darslari, ma'lumotlar bazalarini boshqarish, so'rovlarni filtrlash va saralash, aggregat funksiyalar va amaliy dasturiy mashqlarni <strong>100%</strong> natija bilan o'zlashtirganligi uchun berildi.
                        </div>

                        <div className="flex-between" style={{ maxWidth: '550px', margin: '0 auto', fontSize: '0.8rem', color: '#64748b' }}>
                          <div>
                            <div>Sana: {new Date().toLocaleDateString()}</div>
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4px', paddingTop: '4px' }}>Avtomatik tekshiruv</div>
                          </div>
                          <div>
                            <span style={{ fontFamily: 'Brush Script MT, cursive', fontSize: '1.5rem', color: '#d4af37' }}>Antigravity Engine</span>
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4px', paddingTop: '4px' }}>Tizim imzosi</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="feedback-msg error" style={{ textAlign: 'center', justifyContent: 'center' }}>
                      😞 Afsuski, siz o'tish ballini to'play olmadingiz (kamida 11 ta to'g'ri javob kerak). Iltimos, nazariyalarni takrorlab, yana bir bor urinib ko'ring.
                    </div>
                  )}

                  <button className="glowing-btn" onClick={handleResetExam} style={{ alignSelf: 'center', marginTop: '20px' }}>
                    Qayta Topshirish 🔄
                  </button>
                </div>
              ) : (
                // 2. Exam ongoing
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {finalExamQuestions.map((q, idx) => (
                    <div key={idx} className="quiz-container glass-panel animate-fade-in">
                      <div className="flex-between">
                        <strong style={{ color: 'var(--primary)' }}>Savol {idx + 1} / 15</strong>
                        <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>Mavzu: {q.topic}</span>
                      </div>
                      <p className="quiz-question">{q.question}</p>
                      
                      <div className="options-list">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = examAnswers[idx] === optIdx;
                          return (
                            <button
                              key={optIdx}
                              className={`option-btn ${isSelected ? 'correct' : ''}`}
                              onClick={() => handleSelectExamAnswer(idx, optIdx)}
                              style={{
                                border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                                background: isSelected ? 'var(--primary-glow)' : 'rgba(255,255,255,0.01)'
                              }}
                            >
                              <span style={{ fontWeight: '700', marginRight: '8px' }}>
                                {String.fromCharCode(65 + optIdx)})
                              </span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  
                  <button 
                    className="glowing-btn" 
                    onClick={handleSubmitExam}
                    disabled={Object.keys(examAnswers).length < 15}
                    style={{ alignSelf: 'center', padding: '14px 40px', fontSize: '1.1rem', marginTop: '20px' }}
                  >
                    Imtihonni Yakunlash 🏁
                  </button>
                  {Object.keys(examAnswers).length < 15 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Hamma savollarga javob berishingiz kerak (Qolgan: {15 - Object.keys(examAnswers).length} ta)
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* LIVE DATABASE VISUALIZER PANELS (RIGHT SIDEBAR) */}
        <LiveDatabase dbState={dbState} onResetDemo={handleResetDemo} />
        
      </main>
    </div>
  );
}
