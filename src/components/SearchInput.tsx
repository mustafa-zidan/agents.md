import { useState } from 'react';
import { searchTemplates, Template } from '../data/templates';
import './SearchInput.css';

interface SearchInputProps {
  onSelect: (key: string) => void;
  selectedKeys: Set<string>;
}

export default function SearchInput({ onSelect, selectedKeys }: SearchInputProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Template[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim().length === 0) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const searchResults = searchTemplates(value);
    setResults(searchResults);
    setIsOpen(true);
  };

  const handleSelect = (key: string) => {
    if (!selectedKeys.has(key)) {
      onSelect(key);
    }
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  const handleBlur = () => {
    // Delay to allow click on result
    setTimeout(() => setIsOpen(false), 200);
  };

  return (
    <div className="search-input-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search technologies (e.g., React, Python, Docker)..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        onFocus={() => query && setIsOpen(true)}
        onBlur={handleBlur}
        autoComplete="off"
      />
      {isOpen && results.length > 0 && (
        <div className="search-results">
          {results.map((template) => (
            <div
              key={template.key}
              className={`search-result-item ${selectedKeys.has(template.key) ? 'selected' : ''}`}
              onClick={() => handleSelect(template.key)}
            >
              <div className="result-name">{template.name}</div>
              <div className="result-description">
                {template.description} • {template.category}
              </div>
            </div>
          ))}
        </div>
      )}
      {isOpen && results.length === 0 && query && (
        <div className="search-results">
          <div className="search-result-item no-results">
            <div className="result-name">No results found</div>
          </div>
        </div>
      )}
    </div>
  );
}
