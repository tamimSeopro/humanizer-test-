import { useState, useCallback } from "react";
import Head from "next/head";

const MAX_CHARS = 8000;

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleHumanize = useCallback(async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setOutput(data.result);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [input]);

  const handleCopy = useCallback(() => {
    if (!output) return;
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [output]);

  const handleClear = useCallback(() => {
    setInput("");
    setOutput("");
    setError("");
  }, []);

  const charCount = input.length;
  const isOverLimit = charCount > MAX_CHARS;
  const inputWords = countWords(input);
  const outputWords = countWords(output);

  return (
    <>
      <Head>
        <title>Humanizer — AI Text to Human Writing</title>
        <meta name="description" content="Transform AI-generated text into natural, human-sounding writing." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✍️</text></svg>" />
      </Head>

      <div className="container">
        <header className="header">
          <div className="header-inner">
            <h1 className="logo">Hum<span>an</span>izer</h1>
            <p className="tagline">AI prose, rendered human — one edit at a time</p>
          </div>
        </header>

        <main>
          <div className="editor-layout">
            {/* Input Pane */}
            <div className="editor-pane">
              <div className="pane-header">
                <span className="pane-title">AI-Generated Text</span>
                <span className={`char-count ${isOverLimit ? "warning" : ""}`}>
                  {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
                </span>
              </div>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste your AI-generated text here…&#10;&#10;(Supports up to 8,000 characters)"
                spellCheck={false}
              />
            </div>

            {/* Output Pane */}
            <div className="editor-pane">
              <div className="pane-header">
                <span className="pane-title">Human-Sounding Output</span>
                {output && (
                  <button
                    className={`btn-copy ${copied ? "copied" : ""}`}
                    onClick={handleCopy}
                  >
                    {copied ? "✓ Copied!" : "Copy"}
                  </button>
                )}
              </div>
              <div className="output-pane">
                {loading ? (
                  <div className="output-loading">
                    <div className="spinner" />
                    <span>Rewriting with care…</span>
                  </div>
                ) : output ? (
                  <p className="output-text">{output}</p>
                ) : (
                  <p className="output-placeholder">
                    Your humanized text will appear here after processing…
                  </p>
                )}
              </div>
            </div>
          </div>

          {error && <div className="error-banner">⚠ {error}</div>}

          <div className="controls">
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                className="btn btn-primary"
                onClick={handleHumanize}
                disabled={loading || !input.trim() || isOverLimit}
              >
                {loading ? "Processing…" : "✦ Humanize"}
              </button>
              <button className="btn btn-secondary" onClick={handleClear} disabled={loading}>
                Clear
              </button>
            </div>

            <div className="stats-bar">
              {inputWords > 0 && (
                <span className="stat-item">
                  Input: <strong>{inputWords} words</strong>
                </span>
              )}
              {outputWords > 0 && (
                <span className="stat-item">
                  Output: <strong>{outputWords} words</strong>
                </span>
              )}
              {inputWords > 0 && outputWords > 0 && (
                <span className="stat-item">
                  Ratio:{" "}
                  <strong>{Math.round((outputWords / inputWords) * 100)}%</strong>
                </span>
              )}
            </div>
          </div>

          <section className="rules-section">
            <h2 className="rules-title">What this tool fixes</h2>
            <div className="rules-grid">
              <p className="rule-chip">Removes buzzwords like "delve," "robust," "innovative" — replaces with specific reasoning</p>
              <p className="rule-chip">Breaks monotonous rhythm — varies sentence length and structure</p>
              <p className="rule-chip">Adds academic hedging — "may suggest" instead of "proves"</p>
              <p className="rule-chip">Avoids the rule-of-three pattern — no more sets of exactly three adjectives</p>
              <p className="rule-chip">Injects author voice — subtle stance, intellectual tangents</p>
              <p className="rule-chip">Eliminates robotic connectors — no more "Moreover," "Furthermore"</p>
            </div>
          </section>
        </main>

        <footer className="footer">
          <p>Personal tool — powered by Claude API &nbsp;·&nbsp; Not intended for academic dishonesty</p>
        </footer>
      </div>
    </>
  );
}
