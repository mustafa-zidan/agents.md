import { TEMPLATES } from '../data/templates';
import './TagList.css';

interface TagListProps {
  selectedKeys: Set<string>;
  onRemove: (key: string) => void;
}

export default function TagList({ selectedKeys, onRemove }: TagListProps) {
  if (selectedKeys.size === 0) {
    return (
      <div className="tag-list-container">
        <h2 className="tag-list-title">Selected Technologies</h2>
        <p className="empty-state">No technologies selected yet. Start typing to search...</p>
      </div>
    );
  }

  return (
    <div className="tag-list-container">
      <h2 className="tag-list-title">
        Selected Technologies <span className="count">({selectedKeys.size})</span>
      </h2>
      <div className="tags">
        {Array.from(selectedKeys).map(key => {
          const template = TEMPLATES[key];
          if (!template) return null;
          
          return (
            <div key={key} className="tag">
              <span className="tag-name">{template.name}</span>
              <button
                className="tag-remove"
                onClick={() => onRemove(key)}
                aria-label={`Remove ${template.name}`}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
