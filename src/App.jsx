import React, { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { Code2, Sparkles, Languages, Lightbulb, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [code, setCode] = useState('');
  const [mode, setMode] = useState('detailed'); // 'simple' or 'detailed'
  const [language, setLanguage] = useState('english'); // 'english' or 'hindi'
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const analyzeCode = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setResponse('');
    try {
      const res = await axios.post('http://localhost:5000/api/analyze', {
        code,
        mode,
        language
      });
      setResponse(res.data.explanation);
    } catch (error) {
      setResponse('### ❌ Error\nFailed to connect to the AI buddy. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>AI Code Buddy</h1>
          <p className="subtitle">Your friendly programming coach for line-by-line guidance</p>
        </motion.div>
      </header>

      <main className="main-grid">
        <motion.section 
          className="glass-card input-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="controls">
            <div className="toggle-group">
              <button 
                className={`toggle-btn ${language === 'english' ? 'active' : ''}`}
                onClick={() => setLanguage('english')}
              >
                English
              </button>
              <button 
                className={`toggle-btn ${language === 'hindi' ? 'active' : ''}`}
                onClick={() => setLanguage('hindi')}
              >
                हिन्दी + Eng
              </button>
            </div>

            <div className="toggle-group">
              <button 
                className={`toggle-btn ${mode === 'simple' ? 'active' : ''}`}
                onClick={() => setMode('simple')}
              >
                Simple
              </button>
              <button 
                className={`toggle-btn ${mode === 'detailed' ? 'active' : ''}`}
                onClick={() => setMode('detailed')}
              >
                Detailed
              </button>
            </div>
          </div>

          <textarea
            placeholder="Paste your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          <button 
            className="analyze-btn" 
            onClick={analyzeCode}
            disabled={loading || !code.trim()}
          >
            {loading ? (
              <>
                <Loader2 className="spinner" size={20} />
                Analyzing...
              </>
            ) : (
              <>
                <Send size={20} />
                Get Explanation
              </>
            )}
          </button>
        </motion.section>

        <motion.section 
          className="glass-card response-section"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            {!response && !loading && (
              <motion.div 
                key="empty"
                className="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Code2 size={48} strokeWidth={1.5} />
                <p>Paste some code and click analyze to start learning!</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                className="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="spinner"></div>
                <p>Buddy is reading your code carefully...</p>
              </motion.div>
            )}

            {response && (
              <motion.div 
                key="response"
                className="markdown-body"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <ReactMarkdown>{response}</ReactMarkdown>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </main>

      <footer style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <p>Built with ❤️ to help you master coding</p>
      </footer>
    </div>
  );
}

export default App;
