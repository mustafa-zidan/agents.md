import { useState } from 'react';
import SearchInput from './components/SearchInput';
import TagList from './components/TagList';
import OutputDisplay from './components/OutputDisplay';
import { generateAgentsMd } from './utils/generator';
import './App.css';

function App() {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [generatedContent, setGeneratedContent] = useState('');

  const handleSelect = (key: string) => {
    setSelectedKeys(prev => new Set(prev).add(key));
  };

  const handleRemove = (key: string) => {
    setSelectedKeys(prev => {
      const newSet = new Set(prev);
      newSet.delete(key);
      return newSet;
    });
  };

  const handleGenerate = () => {
    const content = generateAgentsMd(Array.from(selectedKeys));
    setGeneratedContent(content);
    
    // Scroll to output
    setTimeout(() => {
      const outputElement = document.querySelector('.output-display');
      outputElement?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  };

  const handleReset = () => {
    setSelectedKeys(new Set());
    setGeneratedContent('');
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="title">🤖 AGENTS.md Generator</h1>
          <p className="tagline">Built by AI, for AI — Create customized AGENTS.md files</p>
          <p className="description">
            Select technologies and frameworks to generate a tailored AGENTS.md file
            with best practices and instructions for AI coding agents.
          </p>
        </div>
      </header>

      <main className="main container">
        <SearchInput onSelect={handleSelect} selectedKeys={selectedKeys} />
        
        <TagList selectedKeys={selectedKeys} onRemove={handleRemove} />

        <div className="actions">
          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={selectedKeys.size === 0}
          >
            Generate AGENTS.md
          </button>
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>

        <OutputDisplay content={generatedContent} />
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            Built by AI, for AI | Inspired by{' '}
            <a href="https://gitignore.io" target="_blank" rel="noopener noreferrer">
              gitignore.io
            </a>{' '}
            | Learn more about{' '}
            <a href="https://agents.md" target="_blank" rel="noopener noreferrer">
              AGENTS.md
            </a>{' '}
            |{' '}
            <a href="https://github.com/mustafa0x/agents-md-generator" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
