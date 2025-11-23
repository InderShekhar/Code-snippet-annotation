import { syntaxHighlight } from '../utils/syntaxHighlight';

export default function SnippetCard({ snippet, onEdit, onDelete, onLineClick }) {
  return (
    <div
      className="snippet-card bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in mb-4"
      data-id={snippet.id}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">
            {snippet.title}
          </h3>
          <span className="text-xs text-gray-500">{snippet.updated}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full">
            {snippet.language}
          </span>
          <div className="action-btn-container">
            <div className="action-btn">
              <div className="action-btn-inner">
                <button
                  className="snippet-edit-btn"
                  onClick={() => onEdit(snippet.id)}
                >
                  <i className="fas fa-pen"></i>
                </button>
                <button
                  className="snippet-delete-btn"
                  onClick={() => onDelete(snippet.id)}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="code-block bg-gray-50 dark:bg-gray-900 rounded-lg m-1">
        <div
          className="font-mono text-sm code-block-container"
          style={{ overflowX: 'auto', paddingLeft: 0 }}
        >
          <div className="code-block-wrapper">
            {snippet.code.map((line, idx) => {
              const highlightedCode = syntaxHighlight(line.text, snippet.language);
              
              return (
                <div
                  key={idx}
                  className="code-line"
                  data-line={idx}
                  data-snippet={snippet.id}
                >
                  <div
                    className="code-line-container"
                    onClick={() => onLineClick(snippet.id, idx)}
                  >
                    <div
                      className="code-content code-snippet"
                      dangerouslySetInnerHTML={{
                        __html: highlightedCode || '&nbsp;'
                      }}
                    />
                    {line.comment && (
                      <div className="comment-badge">{line.comment}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
