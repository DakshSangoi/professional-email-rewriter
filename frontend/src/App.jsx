import React, { useState } from "react";
import { Mail, Sparkles, Copy, Download, RefreshCw } from "lucide-react";
import "./APP.css";

function App() {
  const [email, setEmail] = useState("");
  const [context, setContext] = useState("");
  const [tone, setTone] = useState("");
  const [creativity, setCreativity] = useState("");
  const [result, setResult] = useState("");

  const handleRewrite = () => {
    if (!email.trim()) {
      alert("Please enter your email first!");
      return;
    }
    alert("Email rewriting will be connected to AI in the next step!");
  };
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <Mail size={26} />
          <span>EmailCraft</span>
        </div>

        <span className="nav-tag">AI Email Assistant</span>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-icon">
            <Sparkles size={25} />
          </div>

          <h1>Professional Email Tone Rewriter</h1>

          <p>
            Transform your everyday emails into clear, professional and
            impactful communication.
          </p>
        </section>

        <section className="workspace">
          <div className="input-section">
            <h2>Original Email</h2>

            <textarea
              placeholder="Write or paste your email here..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <h3>Additional Context (Optional)</h3>

            <textarea
              className="context-input"
              placeholder="Who is the recipient? What is the purpose?"
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />

            <h3>Select Email Tone</h3>

            <select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Professional</option>
              <option>Formal</option>
              <option>Friendly</option>
              <option>Diplomatic</option>
              <option>Concise</option>
            </select>

            <div className="creativity">
              <div className="creativity-heading">
                <h3>Creativity Level</h3>
                <span>{Math.round(creativity * 100)}%</span>
              </div>

              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={creativity}
                onChange={(e) => setCreativity(Number(e.target.value))}
              />

              <p>Adjust how creatively your email is rewritten.</p>
            </div>

            <button className="rewrite-btn" onClick={handleRewrite}>
              <Sparkles size={18} />
              Rewrite Email
            </button>
          </div>

          <div className="result-section">
            <div className="result-heading">
              <h2>Rewritten Email</h2>

              <span className="ai-label">
                <Sparkles size={14} />
                AI Result
              </span>
            </div>

            <div className="result-box">
              {result ? (
                <pre>{result}</pre>
              ) : (
                <div className="empty-result">
                  <Mail size={40} />
                  <h3>Your rewritten email will appear here</h3>
                  <p>
                    Enter your email and click Rewrite Email to get started.
                  </p>
                </div>
              )}
            </div>

            <div className="result-actions">
              <button disabled>
                <Copy size={16} /> Copy
              </button>

              <button disabled>
                <Download size={16} /> Download
              </button>

              <button disabled>
                <RefreshCw size={16} /> Rewrite Again
              </button>
            </div>
          </div>
        </section>

        <footer>Built with React, Node.js and AI.</footer>
      </main>
    </div>
  );
}

export default App;
