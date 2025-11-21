import { useState } from 'react';
import './OutputDisplay.css';

interface OutputDisplayProps {
  content: string;
}

export default function OutputDisplay({ content }: OutputDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AGENTS.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!content) {
    return null;
  }

  return (
    <div className="output-display">
      <div className="output-header">
        <h2 className="output-title">Generated AGENTS.md</h2>
        <div className="output-actions">
          <button className="btn btn-small" onClick={handleCopy}>
            {copied ? '✓ Copied!' : '📋 Copy to Clipboard'}
          </button>
          <button className="btn btn-small" onClick={handleDownload}>
            ⬇️ Download
          </button>
        </div>
      </div>
      <pre className="output-content">{content}</pre>
    </div>
  );
}
