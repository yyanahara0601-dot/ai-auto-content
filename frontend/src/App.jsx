import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Sparkles, TrendingUp, Twitter, FileText, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:3001/api/trending');
      setTools(res.data);
    } catch (error) {
      console.error("Error fetching tools", error);
    } finally {
      setLoading(false);
    }
  };

  const generateContent = async (tool) => {
    setGenerating(tool.name);
    try {
      const res = await axios.post('http://localhost:3001/api/generate', { tool });
      setResult({ tool, ...res.data });
    } catch (error) {
      console.error("Error generating content", error);
    } finally {
      setGenerating(null);
    }
  };

  return (
    <div className="dashboard-container">
      <header>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1>Content AI Auto-Flow</h1>
          <p style={{ color: '#94a3b8' }}>月収10万円に向けた自動コンテンツ生成ダッシュボード</p>
        </motion.div>

        <button onClick={fetchTrending} style={{ width: 'auto' }} disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <TrendingUp size={20} />}
          <span style={{ marginLeft: '8px' }}>トレンドを更新</span>
        </button>
      </header>

      <main>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '100px' }}>
            <Loader2 className="animate-spin" size={48} color="#6366f1" />
            <p>最新のトレンドを分析中...</p>
          </div>
        ) : (
          <div className="tool-grid">
            {tools.map((tool, idx) => (
              <motion.div
                key={idx}
                className="tool-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div className="tool-name">{tool.name}</div>
                  <span className="badge">New Trend</span>
                </div>
                <p className="tool-desc">{tool.description}</p>
                <button
                  onClick={() => generateContent(tool)}
                  disabled={generating === tool.name}
                >
                  {generating === tool.name ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Sparkles size={18} style={{ marginRight: '8px' }} />
                  )}
                  {generating === tool.name ? '生成中...' : 'コンテンツを生成'}
                </button>
              </motion.div>
            ))}
          </div>
        )}

        <AnimatePresence>
          {result && (
            <motion.div
              className="generation-result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ margin: 0 }}>生成結果: {result.tool.name}</h2>
                <button onClick={() => setResult(null)} style={{ width: 'auto', background: 'transparent', color: '#94a3b8' }}>閉じる</button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: '#818cf8' }}>
                    <FileText size={20} />
                    <strong>ブログ記事構成</strong>
                  </div>
                  <h3>{result.blogTitle}</h3>
                  <pre style={{ whiteSpace: 'pre-wrap' }}>{result.blogContent}</pre>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: '#ec4899' }}>
                    <Twitter size={20} />
                    <strong>SNS投稿内容 (X)</strong>
                  </div>
                  {result.snsPosts.map((post, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                      {post}
                    </div>
                  ))}
                  <button style={{ background: '#ec4899' }}>
                    <Send size={18} style={{ marginRight: '8px' }} />
                    一括で配信予約 (Demo)
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
